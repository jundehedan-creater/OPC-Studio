import { useState } from "react";
import type { StudioApi, TaskItem } from "./api";
import { IconArrowUpRight } from "@/components/icons";
const code = () => "OPC3-" + crypto.randomUUID().replaceAll("-", "").slice(0, 24);
const states: Record<string, string> = {
  accepted: "已接收，等待工作结果",
  completed: "已回报，请核实成果",
  failed: "执行失败",
  submitting: "提交中",
  needs_approval: "等待你在原会话确认",
  delivery_unknown: "送达待核对",
  not_found: "暂未找到回执",
  rejected: "已拒绝",
  manual: "已生成手动交接单",
  pending: "等待回执",
  unknown: "送达待核对",
};
const key = "opc-v30:handoffs";
type RecordLine = { id: string; status: string; local: string };
function history(): RecordLine[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
function download(name: string, body: string) {
  const a = document.createElement("a"),
    url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 6000);
}
export function Relay({
  tasks = [],
  api,
  phone = false,
}: {
  tasks?: TaskItem[];
  api?: StudioApi;
  phone?: boolean;
}) {
  const [mode, choose] = useState(phone ? "new" : "resume"),
    [id, reset] = useState(code),
    [local, select] = useState("");
  const [goal, write] = useState(""),
    [progress, record] = useState(""),
    [next, ask] = useState(""),
    [result, receive] = useState("");
  const [busy, wait] = useState(false),
    [frozen, freeze] = useState(false),
    [approve, agree] = useState(false),
    [notice, say] = useState("");
  const [recent, list] = useState(history);
  const resume = mode === "resume";
  const text = [
    "OPC / Studio　" + (resume ? "继续任务" : "新任务") + "　" + id,
    local ? "原单 " + local : "",
    goal.trim(),
    resume ? "现有进度\n" + progress.trim() : "",
    "请交付\n" + next.trim(),
    "仅处理本条文字，未附文件。请在本会话回传编号和结果。",
  ]
    .filter(Boolean)
    .join("\n\n");
  const valid = !!goal.trim() && !!next.trim() && (!resume || !!progress.trim()) && text.length <= 9000;
  const status = recent.find((x) => x.id === id)?.status;
  function fresh(m: string) {
    choose(m);
    select("");
    write("");
    record("");
    ask("");
    receive("");
    say("");
    reset(code());
    freeze(false);
    agree(false);
  }
  function remember(k: string, status: string, source: string) {
    const updated = [{ id: k, status, local: source }, ...history().filter((x) => x.id !== k)].slice(0, 14);
    localStorage.setItem(key, JSON.stringify(updated));
    list(updated);
  }
  async function fromTask(value: string) {
    select(value);
    agree(false);
    say("");
    record("");
    write("");
    if (!value || !api) return;
    wait(true);
    try {
      const t = await api.task(value);
      write(t.title);
      const data = [
        ...t.work_orders.map((o) => o.agent_id + " · " + (o.result?.summary ?? o.status)),
        ...t.questions.filter((q) => typeof q.answer === "string").map((q) => q.question + " " + q.answer),
        t.summary,
      ]
        .filter(Boolean)
        .join("\n");
      record(data.slice(0, 3200));
      say("仅带入可编辑摘要。请先删除不希望分享的信息。原任务不会被暂停。");
    } catch {
      say("暂时无法读取，请手动填写进度。");
    } finally {
      wait(false);
    }
  }
  async function exchange(action: "status" | "submit", ref = id, source = local) {
    if (busy || phone || (action === "submit" && (!approve || !valid || frozen))) return;
    if (action === "submit" && !confirm("将上方预览中的全部文字发送至「OPC 云端调度」？可能消耗额度。"))
      return;
    wait(true);
    say("");
    receive("");
    try {
      if (action === "submit") {
        remember(ref, "unknown", source);
        freeze(true);
      }
      const r = await fetch("/local/v30/relay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          action === "submit" ? { id: ref, action, text, confirm: ref } : { id: ref, action },
        ),
      });
      const body = await r.json();
      if (!r.ok || body.id !== ref) throw Error(body.error?.message || "请核对原编号");
      remember(ref, body.status, source);
      say(ref + " · " + (states[body.status] || body.status));
      receive(body.summary || "");
    } catch (e) {
      say(e instanceof Error ? e.message : "连接中断，请按原编号核对。");
    } finally {
      wait(false);
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      say("已复制，请在同账号 Grok Bot 会话手动发送。");
    } catch {
      say("浏览器未允许复制，请长按预览文字复制。");
      return;
    }
    try {
      remember(id, "manual", local);
      freeze(true);
    } catch {}
  }
  return (
    <section className="v-relay">
      <nav>
        <small>OPC / Studio　　{phone ? "手机助手" : "Grok Bot · 任务接力"}</small>
        {!phone && (
          <a className="v-button" href="phone.html" target="_blank" rel="noopener">
            手机助手 <IconArrowUpRight />
          </a>
        )}
      </nav>
      <h1>{resume ? "从这里，继续。" : "发起一项新任务。"}</h1>
      <p>只发送你确认的文字。云端接收后请在同账号客户端查看进展，离线续做尚待实机验证。</p>
      <div className="review-tabs">
        {["resume", "new"].map((m, i) => (
          <button
            key={m}
            disabled={busy}
            aria-pressed={mode === m}
            onClick={() => {
              if (mode !== m && (!goal || frozen || confirm("清空本次未发送的内容？"))) fresh(m);
            }}
          >
            {i ? "独立新建" : "继续已有任务"}
          </button>
        ))}
      </div>
      <div className="relay-body">
        <fieldset disabled={busy || frozen} onChange={() => agree(false)}>
          {resume && !phone && (
            <label>
              本机任务
              <select value={local} onChange={(e) => void fromTask(e.target.value)}>
                <option value="">自行填写</option>
                {tasks.map((t) => (
                  <option value={t.id} key={t.id}>
                    {t.title.slice(0, 42)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            任务目标
            <textarea
              maxLength={1600}
              value={goal}
              onChange={(e) => write(e.target.value)}
              placeholder="例如，为新生编程课整理选型建议"
            />
          </label>
          {resume && (
            <label>
              已完成的工作与必要资料
              <textarea
                rows={5}
                maxLength={3800}
                value={progress}
                onChange={(e) => record(e.target.value)}
                placeholder="已核实什么，哪些内容已经确认？"
              />
            </label>
          )}
          <label>
            下一步与交付要求
            <textarea
              rows={4}
              maxLength={2300}
              value={next}
              onChange={(e) => ask(e.target.value)}
              placeholder="指定范围、交付形式和验收标准"
            />
          </label>
        </fieldset>
        <div>
          <small>{status ? (states[status] ?? status) : "外发预览 · 仅保留在本页"}</small>
          <pre>{text}</pre>
          {!phone && !frozen && (
            <label className="optin">
              <input
                type="checkbox"
                disabled={!valid}
                checked={approve}
                onChange={(e) => agree(e.target.checked)}
              />
              确认发送给 Grok Bot，内容已核对
            </label>
          )}
          <div className="relay-buttons">
            {!phone && !frozen && (
              <button
                className="solid"
                disabled={!valid || busy || !approve}
                onClick={() => void exchange("submit")}
              >
                发送交接单 <IconArrowUpRight />
              </button>
            )}
            {!frozen && (
              <button className={phone ? "solid" : ""} disabled={!valid || busy} onClick={() => void copy()}>
                复制到聊天
              </button>
            )}
            <button disabled={!valid || busy} onClick={() => download(id + ".txt", text)}>
              保存文本
            </button>
            {frozen && (
              <button disabled={busy} onClick={() => fresh(mode)}>
                另起一单
              </button>
            )}
          </div>
          <p role="status">{busy ? "处理中…" : notice}</p>
          {result && (
            <>
              <pre>{result}</pre>
              <button onClick={() => download("OPC-result.txt", result)}>保存回执</button>
            </>
          )}
        </div>
      </div>
      {recent.length > 0 && (
        <section className="relay-history">
          <h3>本机交接记录</h3>
          {recent.map((x) => (
            <div key={x.id}>
              <small>
                {x.id}
                <br />
                {x.local && "原单 " + x.local}
              </small>
              <span>{states[x.status] ?? x.status}</span>
              {!phone && x.status !== "manual" && (
                <button disabled={busy} onClick={() => void exchange("status", x.id, x.local)}>
                  核对回执
                </button>
              )}
            </div>
          ))}
        </section>
      )}
      <p>
        {phone
          ? "此助手仅在浏览器组装信息。请复制至官方客户端手动收发，不依赖电脑代理。"
          : "请将 Bot 的 JSON 回执保存到 work/grok-bridge-state/inbox/交接编号.json 后查询。手动交接请在原会话核对。"}
      </p>
    </section>
  );
}
