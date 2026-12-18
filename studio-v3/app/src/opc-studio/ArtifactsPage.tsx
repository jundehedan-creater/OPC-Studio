import { useEffect, useState } from "react";
import {
  IconCopy,
  IconDownload,
  IconFile,
  IconFileText,
} from "@/components/icons";
import type { Artifact, StudioApi, Task } from "./api";
import "./ArtifactsPage.css";

export interface ArtifactsPageProps {
  task: Task | null;
  api: StudioApi;
  onDownload: (artifact: Artifact) => Promise<void> | void;
  disabled?: boolean;
  previewUnavailableReason?: string;
}

type Filter = "all" | "text" | "document";
type Preview =
  | { status: "pending" }
  | { status: "ready"; text: string }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string };

const PREVIEW_LIMIT = 1024 * 1024;
const TEXT_EXTENSIONS = new Set([
  "txt",
  "log",
  "json",
  "jsonl",
  "csv",
  "tsv",
  "yaml",
  "yml",
  "toml",
  "ini",
  "xml",
  "html",
  "htm",
  "css",
  "scss",
  "js",
  "jsx",
  "ts",
  "tsx",
  "py",
  "sql",
  "sh",
  "ps1",
  "rs",
  "go",
  "java",
  "c",
  "h",
  "cpp",
]);
const DOCUMENT_EXTENSIONS = new Set([
  "md",
  "markdown",
  "pdf",
  "doc",
  "docx",
  "rtf",
  "odt",
  "ppt",
  "pptx",
  "xls",
  "xlsx",
]);

function extension(artifact: Artifact) {
  return (
    artifact.relative_path
      .split(/[\\/]/)
      .pop()
      ?.split(".")
      .pop()
      ?.toLowerCase() ?? ""
  );
}

function kind(artifact: Artifact) {
  const ext = extension(artifact);
  return DOCUMENT_EXTENSIONS.has(ext)
    ? "document"
    : TEXT_EXTENSIONS.has(ext)
      ? "text"
      : "other";
}

function isMarkdown(artifact: Artifact) {
  return ["md", "markdown"].includes(extension(artifact));
}

function isReadable(artifact: Artifact) {
  return isMarkdown(artifact) || TEXT_EXTENSIONS.has(extension(artifact));
}

function sizeLabel(bytes: number) {
  return `${bytes.toLocaleString("zh-CN")} bytes`;
}

function failure(error: unknown) {
  return error instanceof Error ? error.message : "文件读取失败，请重试。";
}

function containsBinaryControls(text: string) {
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code <= 8 || (code >= 14 && code <= 31)) return true;
  }
  return false;
}

function LocalDraft({
  taskId,
  artifact,
}: {
  taskId: string;
  artifact: Artifact;
}) {
  const storageKey = `opc-studio:artifact-note:${encodeURIComponent(taskId)}:${encodeURIComponent(artifact.id)}:${artifact.sha256}`;
  const [draft, setDraft] = useState(() => {
    try {
      return localStorage.getItem(storageKey)?.slice(0, 4000) ?? "";
    } catch {
      return "";
    }
  });
  const [notice, setNotice] = useState("");
  return (
    <form
      className="oa-feedback"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          if (draft) localStorage.setItem(storageKey, draft);
          else localStorage.removeItem(storageKey);
          setNotice("草稿已保存在本机浏览器。");
        } catch {
          setNotice("本机存储不可用，草稿尚未保存，请先复制保留。");
        }
      }}
    >
      <label>
        <span className="oa-feedback-label">审阅草稿</span>
        <span className="oa-caption">
          仅保存在本机浏览器，不回传 Agent，也不代表用户验收。
        </span>
        <textarea
          value={draft}
          rows={3}
          maxLength={4000}
          placeholder="记录需要修改的内容、原因或补充要求…"
          onChange={(event) => {
            setDraft(event.target.value);
            setNotice("");
          }}
        />
      </label>
      <button type="submit" className="oa-save">
        保存本机草稿
      </button>
      <p className="oa-status" role="status">
        {notice}
      </p>
    </form>
  );
}

function ArtifactReader({
  task,
  artifact,
  api,
  onDownload,
  disabled,
  previewUnavailableReason,
}: {
  task: Task;
  artifact: Artifact;
  api: StudioApi;
  onDownload: ArtifactsPageProps["onDownload"];
  disabled: boolean;
  previewUnavailableReason?: string;
}) {
  const [preview, setPreview] = useState<Preview>({ status: "pending" });
  const [retry, setRetry] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [actionNotice, setActionNotice] = useState("");
  const { id, sha256: expectedHash, size } = artifact;
  const readable = isReadable(artifact);

  // biome-ignore lint/correctness/useExhaustiveDependencies: An explicit retry must reissue the same registration read.
  useEffect(() => {
    // This reader is keyed by task + artifact registration. Cleanup also ignores a late
    // response on retries or an API replacement, without changing the existing API contract.
    let current = true;
    setPreview({ status: "pending" });
    if (previewUnavailableReason) {
      setPreview({ status: "unavailable", message: previewUnavailableReason });
      return;
    }
    if (!readable) {
      setPreview({
        status: "unavailable",
        message: "此文件类型暂不支持原文预览，请下载后查看。",
      });
      return;
    }
    if (size > PREVIEW_LIMIT) {
      setPreview({
        status: "unavailable",
        message: "此文件超过 1 MiB 的预览上限，请下载后阅读全文。",
      });
      return;
    }
    const read = async () => {
      try {
        const { blob, sha256 } = await api.artifact(id);
        if (!current) return;
        if (
          !/^[a-f\d]{64}$/i.test(expectedHash) ||
          sha256?.toLowerCase() !== expectedHash.toLowerCase()
        ) {
          throw new Error(
            "文件摘要与登记记录不一致，无法预览。请重试或核对产物。",
          );
        }
        if (blob.size !== size)
          throw new Error(
            "文件大小与登记记录不一致，无法预览。请重试或核对产物。",
          );
        if (blob.size > PREVIEW_LIMIT) {
          setPreview({
            status: "unavailable",
            message: "此文件超过 1 MiB 的预览上限，请下载后阅读全文。",
          });
          return;
        }
        if (
          /^(image\/|audio\/|video\/|application\/(pdf|zip|x-))/i.test(
            blob.type,
          )
        ) {
          setPreview({
            status: "unavailable",
            message: "此文件不是可预览的文本，请下载后查看。",
          });
          return;
        }
        let text: string;
        try {
          text = new TextDecoder("utf-8", { fatal: true }).decode(
            await blob.arrayBuffer(),
          );
        } catch {
          throw new Error(
            "此文件无法按 UTF-8 文本读取，请下载后选择合适的程序打开。",
          );
        }
        if (!current) return;
        if (containsBinaryControls(text)) {
          setPreview({
            status: "unavailable",
            message: "此文件包含非文本内容，请下载后查看。",
          });
          return;
        }
        setPreview({ status: "ready", text });
      } catch (error) {
        if (current) setPreview({ status: "error", message: failure(error) });
      }
    };
    void read();
    return () => {
      current = false;
    };
    // Only registration fields change what is read; task polling may replace the object.
  }, [api, id, expectedHash, size, retry, readable, previewUnavailableReason]);

  return (
    <div className="oa-body">
      <div className="oa-toolbar">
        <span>
          {previewUnavailableReason
            ? "文本 / 登记摘要"
            : isMarkdown(artifact)
              ? "文档 / Markdown 原文"
              : isReadable(artifact)
                ? "文本 / 原始内容"
                : "文件 / 信息"}
        </span>
        <div className="oa-actions">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(artifact.sha256);
                setActionNotice("SHA-256 摘要已复制。");
              } catch {
                setActionNotice("未能复制，请从文件信息中手动复制摘要。");
              }
            }}
          >
            <IconCopy aria-hidden="true" />
            复制摘要
          </button>
          <button
            type="button"
            disabled={
              disabled || downloading || Boolean(previewUnavailableReason)
            }
            onClick={async () => {
              setDownloading(true);
              setActionNotice("");
              try {
                await onDownload(artifact);
              } catch (error) {
                setActionNotice(failure(error));
              } finally {
                setDownloading(false);
              }
            }}
          >
            <IconDownload aria-hidden="true" />
            {downloading ? "准备下载…" : "下载文件"}
          </button>
        </div>
      </div>
      {actionNotice && (
        <p className="oa-action-notice" role="status">
          {actionNotice}
        </p>
      )}
      <div className="oa-preview">
        <article
          className="oa-reading"
          aria-busy={preview.status === "pending"}
          aria-label={`${artifact.title}原文预览`}
        >
          <h3>{artifact.title}</h3>
          <p className="oa-caption">
            {previewUnavailableReason ? "公开展示名 · " : ""}
            {artifact.relative_path}
          </p>
          {preview.status === "pending" ? (
            <p className="oa-reader-message" role="status">
              正在读取文件…
            </p>
          ) : preview.status === "error" ? (
            <div className="oa-reader-message" role="alert">
              <p>{preview.message}</p>
              <button
                type="button"
                disabled={disabled}
                onClick={() => setRetry((value) => value + 1)}
              >
                重新读取
              </button>
            </div>
          ) : preview.status === "unavailable" ? (
            <p className="oa-reader-message">{preview.message}</p>
          ) : preview.text.length ? (
            <pre
              className={isMarkdown(artifact) ? "oa-raw oa-markdown" : "oa-raw"}
            >
              {preview.text}
            </pre>
          ) : (
            <p className="oa-reader-message">此文件内容为空。</p>
          )}
        </article>
        <aside className="oa-meta" aria-label="文件说明">
          <details open>
            <summary>检查说明</summary>
            <p>协调者回报检查，非用户验收。</p>
            {task.checks?.length ? (
              <ul>
                {task.checks.map((check) => (
                  <li key={check.name}>
                    <span>{check.name}</span>
                    <span>{check.passed ? "已回报通过" : "已回报未通过"}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>协调者尚未回报检查项。</p>
            )}
          </details>
          <details>
            <summary>来源</summary>
            <p>任务：{task.title}</p>
            <p>{artifact.relative_path}</p>
          </details>
          <details>
            <summary>文件信息</summary>
            <p>
              {extension(artifact).toUpperCase() || "文件"} ·{" "}
              {sizeLabel(artifact.size)}
            </p>
            <p>SHA-256</p>
            <code>{artifact.sha256}</code>
          </details>
        </aside>
      </div>
      <LocalDraft taskId={task.id} artifact={artifact} />
    </div>
  );
}

// The approved OPC reader has a file rail beside prose; it intentionally uses the
// reviewed black/gray layout instead of the upstream settings-screen column.
export function ArtifactsPage({
  task,
  api,
  onDownload,
  disabled = false,
  previewUnavailableReason,
}: ArtifactsPageProps) {
  const [filterState, setFilterState] = useState<{
    taskId: string;
    value: Filter;
  } | null>(null);
  const [selection, setSelection] = useState<{
    taskId: string;
    artifactId: string;
  } | null>(null);
  const filter =
    filterState?.taskId === task?.id ? (filterState?.value ?? "all") : "all";
  const artifacts = task?.artifacts ?? [];
  const visible = artifacts.filter(
    (artifact) => filter === "all" || kind(artifact) === filter,
  );
  const selected =
    visible.find(
      (artifact) =>
        selection?.taskId === task?.id && selection?.artifactId === artifact.id,
    ) ?? visible[0];

  return (
    <section className="opc-artifacts" aria-labelledby="opc-artifacts-title">
      <header>
        <h2 id="opc-artifacts-title">交付产物</h2>
        <p className="oa-intro">
          {previewUnavailableReason
            ? "查看历史产物登记、来源与检查回报。"
            : "阅读文件原文，查看来源与检查回报。"}
        </p>
      </header>
      {!task ? (
        <div className="oa-empty">
          <IconFileText aria-hidden="true" />
          <h3>先选择一个任务</h3>
          <p>从任务记录中打开任务后，这里会显示它登记的交付文件。</p>
        </div>
      ) : artifacts.length === 0 ? (
        <div className="oa-empty">
          <IconFileText aria-hidden="true" />
          <h3>这个任务还没有交付文件</h3>
          <p>Agent 登记产物后，文件会出现在这里。</p>
        </div>
      ) : (
        <>
          <nav className="oa-filters" aria-label="产物类型">
            {(
              [
                ["all", "全部"],
                ["text", "文本"],
                ["document", "文档"],
              ] as const
            ).map(([value, label]) => (
              <button
                type="button"
                key={value}
                aria-pressed={filter === value}
                onClick={() => setFilterState({ taskId: task.id, value })}
              >
                {label}
              </button>
            ))}
            <span>{artifacts.length} 个文件</span>
          </nav>
          {visible.length === 0 ? (
            <div className="oa-empty">
              <h3>没有这类文件</h3>
              <p>当前任务没有登记{filter === "text" ? "文本" : "文档"}文件。</p>
              <button
                type="button"
                onClick={() =>
                  setFilterState({ taskId: task.id, value: "all" })
                }
              >
                查看全部文件
              </button>
            </div>
          ) : (
            <div className="oa-layout">
              <aside className="oa-list" aria-label="交付文件">
                {visible.map((artifact) => (
                  <button
                    type="button"
                    key={artifact.id}
                    aria-pressed={selected?.id === artifact.id}
                    onClick={() =>
                      setSelection({ taskId: task.id, artifactId: artifact.id })
                    }
                  >
                    {kind(artifact) === "text" ? (
                      <IconFileText aria-hidden="true" />
                    ) : (
                      <IconFile aria-hidden="true" />
                    )}
                    <span>
                      <strong>{artifact.title}</strong>
                      <small>
                        {extension(artifact).toUpperCase() || "文件"} ·{" "}
                        {sizeLabel(artifact.size)}
                      </small>
                      <small>
                        {artifact.relative_path.split(/[\\/]/).pop()}
                      </small>
                    </span>
                  </button>
                ))}
              </aside>
              {selected && (
                <ArtifactReader
                  key={JSON.stringify([
                    task.id,
                    selected.id,
                    selected.sha256,
                    selected.size,
                    selected.relative_path,
                  ])}
                  task={task}
                  artifact={selected}
                  api={api}
                  onDownload={onDownload}
                  disabled={disabled}
                  previewUnavailableReason={previewUnavailableReason}
                />
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ArtifactsPage;
