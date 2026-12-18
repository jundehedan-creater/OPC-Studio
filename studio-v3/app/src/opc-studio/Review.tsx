import { useEffect, useState, useMemo } from "react";
import { IconArrowUpRight, IconPlayerPlay, IconArrowLeft } from "@/components/icons";
import data from "./cases.json";
import { TaskSurface } from "./TaskSurface";
import type { AgentInfo, Task, TaskEvent, StudioApi } from "./api";
import { byTime, duration, orderId } from "./spaceModel";

type Example = { task: Task; events: TaskEvent[]; report: string; sourceHash: string };
const examples = data as unknown as Example[];
const agents = ["TRAE", "Hermes", "Codex"].map((name) => ({ id: name.toLowerCase(), name })) as AgentInfo[];
const roles: Record<string, string> = { trae: "TRAE", hermes: "Hermes", codex: "Codex" };
export function Trace({
  task,
  events,
  text,
  hash,
  jump,
}: {
  task: Task;
  events: TaskEvent[];
  text: string;
  hash: string;
  jump?: (e: TaskEvent) => void;
}) {
  const example = examples.find((x) => [x.sourceHash, x.task.artifacts[0]?.sha256].includes(hash));
  const plain = text.replaceAll("**", "");
  if (!plain) return null;
  const links = task.questions.flatMap((q) => {
    const answer = q.answer;
    if (typeof answer !== "string" || !answer.trim()) return [];
    const matched = example?.task.questions[0]?.answer === answer;
    // These two curated cases are bound to verified source and excerpt digests.
    // Never generalize the paraphrase to an unrelated delivery.
    const phrase = matched && answer === "仅列附录" ? "仅列入附录" : answer;
    const line = plain.split(/\r?\n/).find((l) => l.includes(phrase) && (matched || l.includes(q.id)));
    if (!line) return [];
    const evidence = events.find(
      (e) => e.kind === "human.answered" && e.data.question_id === q.id && e.data.answer === answer,
    );
    const request = events.find((e) => e.kind === "human.requested" && e.data.question_id === q.id);
    if (!evidence || !request) return [];
    const related = events
      .filter((e) => e.kind === "order.result" && e.seq < request.seq)
      .reverse()
      .filter((e) => matched || (orderId(e).length > 0 && line.includes(orderId(e))));
    const registration = events.find(
      (e) =>
        e.kind === "artifact.registered" &&
        task.artifacts.some((a) => a.id === e.data.artifact_id && a.sha256 === hash),
    );
    if (!registration || registration.seq <= evidence.seq) return [];
    return [
      <section className="v-trace" key={q.id}>
        <small>决定已写入报告　/　{task.id.startsWith("sample-") ? "公开节选" : hash.slice(0, 8)}</small>
        <h3>
          {matched ? (answer === "仅列附录" ? "为什么主表只有三款？" : "为什么测试版也在主表？") : q.question}
        </h3>
        <p>{line.replace(/^#+\s*/, "")}</p>
        {[registration, evidence, request, ...related].map((e) => {
          const o = task.work_orders.find((x) => x.id === orderId(e));
          const heading =
            e === registration
              ? "报告登记"
              : e === evidence
                ? "你的决定"
                : e === request
                  ? "TRAE 提问"
                  : (roles[o?.agent_id ?? ""] ?? o?.agent_id) + " 回报";
          return (
            <button key={e.seq} disabled={!jump} onClick={() => jump?.(e)}>
              <time>{byTime(e.created_at)}</time>
              <span>
                <b>{heading}</b>
                {e === registration
                  ? task.id.startsWith("sample-")
                    ? "原件摘要 · " + example?.sourceHash.slice(0, 8)
                    : "交付版本 · " + hash.slice(0, 8)
                  : e === evidence
                    ? answer
                    : e === request
                      ? q.question
                      : o?.result?.summary}
              </span>
              <IconArrowUpRight />
            </button>
          );
        })}
      </section>,
    ];
  });
  return <>{links.length ? links : <p>同任务材料 · 暂无可直接对应这份文件的答复记录。</p>}</>;
}
export function Review({ offline = false, onTeam }: { offline?: boolean; onTeam?: () => void }) {
  const [which, setWhich] = useState(1),
    [at, setAt] = useState<number | null>(null),
    [reader, read] = useState(false);
  const example = examples[which]!,
    { task, events, report } = example;
  const q = task.questions[0]!,
    end = events.at(-1)!;
  const api = useMemo(
    () =>
      ({
        artifact: async () => ({ blob: new Blob([report]), sha256: task.artifacts[0]!.sha256 }),
      }) as unknown as StudioApi,
    [example],
  );
  const switchCase = (idx: number) => {
    setWhich(idx);
    setAt(null);
    read(false);
  };
  const launch = () => {
    location.href = "reveal.html";
  };
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        document.querySelector("dialog[open]") ||
        /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement)?.tagName)
      )
        return;
      if (e.key.toLowerCase() === "g") launch();
      if (e.key === "Escape") {
        if (reader) read(false);
        else setAt(null);
      }
      if (e.key === "1" || e.key === "2") switchCase(Number(e.key) - 1);
      if (e.key.toLowerCase() === "f")
        void (
          document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen()
        ).catch(() => {});
    };
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  }, [reader]);
  const jump = (e: TaskEvent) => {
    read(false);
    setAt(events.indexOf(e));
  };
  const back = () => {
    if (reader) read(false);
    else setAt(null);
  };
  const cells = report
    .split("\n")
    .filter((l) => /^\| [A-D] \|/.test(l))
    .map((l) =>
      l
        .split("|")
        .slice(1, 5)
        .map((s) => s.trim()),
    );
  const rows = (appendix: boolean) =>
    cells
      .filter((r) => Boolean(which && r[0] === "D") === appendix)
      .map((c) => (
        <div key={c[0]} className={"review-row " + (c[0] === "D" ? "move-d" : "")}>
          <strong>{c[0]}</strong>
          <span>{c[1]}</span>
          <b>¥ {c[2]}</b>
        </div>
      ));
  return (
    <>
      <div className="review review-nav">
        <nav>
          {reader || at !== null ? (
            <button onClick={back}>
              <IconArrowLeft /> {reader ? "返回" : "对照报告"}
            </button>
          ) : (
            <small>{offline ? "OPC / Studio　　" : " "}真实任务 · 脱敏回看</small>
          )}
          <div className="review-tabs">
            {examples.map((x, i) => (
              <button key={i} aria-pressed={which === i} onClick={() => switchCase(i)}>
                {i === 0 ? "纳入主表" : "仅列附录"}
              </button>
            ))}
          </div>
          {onTeam && <button onClick={onTeam}>组建团队</button>}
          <button onClick={launch} title="G · 进入云端预演">
            下一幕 <IconArrowUpRight />
          </button>
        </nav>
      </div>
      {reader ? (
        <article className="review v-read">
          <small>只读节选 · 虚构选型资料</small>
          <h1>{task.title}</h1>
          <p>{task.summary}</p>
          <p>你的决定　{String(q.answer)}</p>
          {rows(false)}
          {which === 1 && (
            <>
              <h3>附录</h3>
              {rows(true)}
            </>
          )}
          <a
            className="v-button"
            href={"data:text/markdown;charset=utf-8," + encodeURIComponent(report)}
            download={task.artifacts[0]!.relative_path}
          >
            下载公开节选 ↓
          </a>
        </article>
      ) : at !== null ? (
        <TaskSurface
          key={which + ":" + at}
          task={task}
          events={events}
          agents={agents}
          api={api}
          spatial
          startReplay
          startIndex={at}
          publicSnapshot
          entry={null}
          connection="live"
          dispatchIssue={null}
          onDetails={() => setAt(null)}
          onOpenArtifacts={() => read(true)}
        />
      ) : (
        <article className="review review-main">
          <header>
            {offline && <div className="release-kicker">OPC / Studio　3.0　　·　　由 TRAE 统筹的多智能体工作台</div>}
            <h1>同一份资料，两次决定。</h1>
            <p>新生编程体验课要选四款虚构工具中的一款。TRAE 提出一个问题，测试版 D 该不该进入主表？</p>
            {offline && (
              <div className="release-links">
                {document.querySelector('meta[name="opc-film"]') && <a href="film.html">观看发布短片　↗</a>}
                <a href="https://github.com/jundehedan-creater/OPC-Studio" target="_blank" rel="noopener noreferrer">GitHub　↗</a>
                <a href="phone.html">手机任务助手　↗</a>
              </div>
            )}
          </header>
          <div className="review-grid">
            <section>
              <div className="paper-stack" key={which}>
                <div className="review-page">
                  <div className="folio">
                    <b>OPC / Studio</b>
                    <span>0{which + 1}　/　02</span>
                  </div>
                  <h2>工具选型简报</h2>
                  <div className="review-row col-head">
                    <span>工具</span>
                    <span>版本</span>
                    <span>元 / 人月</span>
                  </div>
                  {rows(false)}
                  {which === 1 ? (
                    <>
                      <h4>附录</h4>
                      {rows(true)}
                    </>
                  ) : (
                    <p className="review-note">D 为测试版，仅作探索性对照。</p>
                  )}
                  <div className="paper-foot">
                    <span>主表 {4 - which} 款</span>
                    <button onClick={() => read(true)}>
                      阅读节选 <IconArrowUpRight />
                    </button>
                  </div>
                </div>
              </div>
              <div className="review-actions">
                <button className="solid" onClick={() => setAt(0)}>
                  <IconPlayerPlay /> 回看这次协作
                </button>
                <small>
                  {duration(Date.parse(end.created_at) - Date.parse(task.created_at))}　/　{events.length}{" "}
                  条事件
                </small>
              </div>
            </section>
            <div>
              <Trace task={task} events={events} text={report} hash={task.artifacts[0]!.sha256} jump={jump} />
              <small>点击记录，回到当时的三维空间。原任务保持只读。</small>
            </div>
          </div>
        </article>
      )}
    </>
  );
}
