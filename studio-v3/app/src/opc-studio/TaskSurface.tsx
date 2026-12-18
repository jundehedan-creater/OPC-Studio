import { Trace } from "./Review";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconArrowRight,
  IconCube,
  IconFiles,
  IconCheck,
  IconChecks,
  IconX,
  IconPlayerPlay,
  IconPlayerPause,
  IconHistory,
  IconDownload,
  IconSitemap,
  IconListDetails,
  IconRefresh,
} from "@/components/icons";
import type { Task, TaskEvent, StudioApi, ConnectionState, AgentInfo, Artifact } from "./api";
import { ExecutionPage, type ExecutionPageProps } from "./ExecutionPage";
import {
  agentsInScene,
  duration,
  byTime,
  eventName,
  terminal,
  projection,
  historyModel,
  evidenceFor,
  roleName,
  statusLabel,
  origin,
  orderId,
} from "./spaceModel";
import { attachStage, glyph, captureEntry } from "./stage.js";
import { dispatchView } from "./dispatch";

type Props = ExecutionPageProps & {
  api: StudioApi;
  spatial: boolean;
  entry: ReturnType<typeof captureEntry>;
  startReplay: boolean;
  startIndex?: number;
  connection: ConnectionState;
  onDetails: () => void;
  dispatchIssue: string | null;
};
type Sheet = "ledger" | "evidence" | "control" | "question" | "orders" | `node:${string}`;

export function SpaceSwitch({ spatial, onChange }: { spatial: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="space-switch" role="group" aria-label="执行页视图">
      <button aria-pressed={spatial} onClick={() => onChange(true)}>
        <IconCube />
        三维空间
      </button>
      <button aria-pressed={!spatial} onClick={() => onChange(false)}>
        <IconListDetails />
        执行详情
      </button>
    </div>
  );
}
export function TaskSurface(props: Props) {
  if (!props.spatial) return <ExecutionPage {...props} />;
  return <LiveSpace {...props} />;
}

function summary(t: Task, e: TaskEvent | undefined, agents: AgentInfo[]) {
  if (e?.kind === "order.result" || e?.kind === "order.created" || e?.kind === "order.started") {
    const o = t.work_orders.find((o) => o.id === orderId(e));
    if (o) {
      const a = roleName(o.agent_id, agents),
        b = roleName(origin(o, t), agents);
      if (e.kind === "order.result")
        return [a + " → " + b + "　" + (o.status === "succeeded" ? "已回报" : "返回结果"), o.title];
      if (e.kind === "order.created") return [b + " → " + a + "　工作单交接", o.title];
      return [a + " 开始执行", o.title];
    }
  }
  if (e?.kind === "human.answered") return ["已收到你的决定", t.title];
  if (e?.kind === "artifact.registered") return ["交付物已登记", t.title];
  if (t.status === "awaiting_human") return ["TRAE 等待你确认", t.title];
  if (t.status === "queued") {
    const state = t.dispatch?.state;
    return [
      state === "blocked" || state === "unknown"
        ? dispatchView(t.dispatch).label
        : state === "submitted"
          ? "等待 TRAE 签收"
          : "任务已提交",
      t.title,
    ];
  }
  if (t.status === "planning") return ["TRAE 已签收", t.title];
  if (t.status === "completed")
    return [
      t.title,
      [
        t.work_orders.length + " 张工作单",
        t.questions.length + " 次确认",
        t.artifacts.length + " 份交付物",
      ].join("　·　"),
    ];
  return [t.title, statusLabel[t.status] ?? t.status];
}
function LiveSpace(props: Props) {
  const { task, events, agents, entry, connection, onDetails, api } = props;
  const done = terminal(task);
  const canPlay = done && events.length > 1;
  const [cursor, setCursor] = useState<number | null>(
    props.startReplay && canPlay ? (props.startIndex ?? 0) : null,
  );
  const [playing, setPlaying] = useState(props.startReplay && canPlay && !props.startIndex);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [restore, setRestore] = useState<Sheet | null>(null);
  const [failed, setFailed] = useState(false);
  const [intro, setIntro] = useState(!!entry);
  const dialog = useRef<HTMLDialogElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const timing = useMemo(() => historyModel(task, events), [task, events]);
  const active = canPlay ? cursor : null;
  const current = active === null ? undefined : events[active];
  const frame = useMemo(() => projection(task, events, active), [task, events, active]);
  const actors = useMemo(() => agentsInScene(frame, agents), [frame, agents]);
  const pending = !done && frame.status === "awaiting_human" && props.humanQuestions;
  const decision = current?.kind.startsWith("human.")
    ? frame.questions.find((q) => q.id === current.data.question_id)
    : undefined;
  const liveOrigin = useRef(!done);
  const [hideDelivery, setHideDelivery] = useState(false);
  const receive = current?.kind === "artifact.registered" || current?.kind === "task.completed";
  const receipt =
    !pending &&
    !decision &&
    frame.artifacts.length &&
    (receive || (active === null && liveOrigin.current && done && !hideDelivery))
      ? frame.artifacts.at(-1)
      : undefined;
  const focus = !!pending || !!decision || !!receipt;
  // Only announce a live event after its corresponding snapshot has arrived.
  const liveEvent =
    !done && ["planning", "running"].includes(task.status)
      ? events.find((e) => e.seq === task.event_cursor)
      : undefined;
  const [title, lead] = summary(frame, current ?? liveEvent, agents);
  const exactWait = decision && task.questions.find((q) => q.id === decision.id);
  const leadText =
    decision && exactWait?.answered_at && typeof exactWait.answer === "string"
      ? "实际等待 " +
        ((Date.parse(exactWait.answered_at) - Date.parse(exactWait.created_at)) / 1000).toFixed(2) +
        " 秒"
      : lead;
  const shown = active === null ? events.at(-1) : current;
  const inspect = sheet?.startsWith("node:") ? sheet.slice(5) : "";
  const input = useRef({ actors, focus, suspended: false, inspect }) as React.MutableRefObject<{
    actors: typeof actors;
    focus: boolean;
    suspended: boolean;
    inspect: string;
  }> & { redraw?: () => void };
  useLayoutEffect(() => {
    input.current = { actors, focus, suspended: !!sheet && !inspect, inspect };
    input.redraw?.();
  }, [actors, focus, sheet, inspect]);
  useLayoutEffect(() => {
    if (!root.current) return;
    try {
      return attachStage(root.current, entry, input);
    } catch {
      setFailed(true);
    }
  }, []);
  useEffect(() => {
    if (!intro) return;
    const timer = setTimeout(() => setIntro(false), 1770);
    return () => clearTimeout(timer);
  }, [intro]);
  useEffect(() => {
    if (!playing || active === null || intro || sheet) return;
    const id = setTimeout(() => {
      if (active >= events.length - 1) {
        setPlaying(false);
        setCursor(null);
        setRestore(null);
      } else setCursor(active + 1);
    }, timing.delays[active]);
    return () => clearTimeout(id);
  }, [timing, playing, active, intro, sheet, events.length]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    const popup = dialog.current!;
    if (!popup.open) popup.showModal();
    popup.scrollTop = 0;
    popup.querySelector<HTMLButtonElement>(".space-dismiss")?.focus({ preventScroll: true });
  }, [sheet]);
  useEffect(() => {
    if (pending) setSheet(null);
  }, [!!pending]);
  const show = (id: Sheet) => {
    setPlaying(false);
    setSheet(id);
  };
  const seek = (idx: number) => {
    if (!canPlay || idx < 0 || idx >= events.length) return;
    if (sheet) setRestore(sheet);
    setPlaying(false);
    setSheet(null);
    setCursor(idx);
  };
  const exit = () => {
    setHideDelivery(true);
    setRestore(null);
    setPlaying(false);
    setCursor(null);
  };
  const play = () => {
    if (active === null || active >= events.length - 1) setCursor(0);
    setPlaying(!playing);
  };
  const select = (event: TaskEvent) => seek(events.findIndex((e) => e.seq === event.seq));
  const jump = (kind: string, id?: string) =>
    seek(events.findIndex((e) => e.kind === kind && (!id || e.data.question_id === id)));

  const milestones = [
    ["task.submitted", "提交"],
    ["task.claimed", "签收"],
    ["order.created", "交接"],
    ["order.result", "回报"],
    ["human.requested", "确认"],
    ["human.answered", "决定"],
    ["artifact.registered", "交付"],
  ]
    .map(([kind, name]) => ({ name, idx: events.findIndex((e) => e.kind === kind) }))
    .filter((x) => x.idx >= 0)
    .sort((a, b) => a.idx - b.idx);
  const elapsed = active === null ? timing.length : (timing.elapsed[active] ?? 0);
  const history = active !== null;
  const status = history
    ? "历史回看"
    : done
      ? statusLabel[task.status]
      : connection === "live"
        ? "实时协作"
        : "正在重连";
  const agent = sheet?.startsWith("node:") ? sheet.slice(5) : "";
  const questionOnly = sheet === "question";
  const noActions = sheet === "evidence" || questionOnly;
  if (failed)
    return (
      <div className="space-fallback">
        三维空间暂时无法显示。<button onClick={onDetails}>打开执行详情</button>
      </div>
    );
  return (
    <section
      className={"space-page" + (entry ? " space-arrival" : "") + (focus ? " space-focus" : "")}
      aria-label="三维协作空间"
      data-task-status={task.status}
    >
      <div className={"space-caption" + (agent ? " v-zoom" : "")}>
        <div className="space-epoch">
          <i />
          {status}
          <span>/</span>
          <time>{byTime(shown?.created_at ?? task.created_at)}</time>
        </div>
        <h1 title={title}>
          {done && !history && task.artifacts.length === 1 ? task.artifacts[0]!.title : title}
        </h1>
        <p title={leadText}>
          {props.dispatchIssue && !done ? props.dispatchIssue : leadText}
          {!done && !history && shown && connection === "live" && <Waiting since={shown.created_at} />}
        </p>
      </div>
      <div className={"space-stage" + (actors.length > 3 ? " crowd" : "")} ref={root}>
        <canvas className="space-lines" aria-hidden="true" />
        {actors.map((a) => (
          <button
            type="button"
            key={a.id}
            aria-label={a.title + " 的工作记录"}
            className={"space-orb " + (a.id === "trae" ? "central" : "")}
            data-orb={glyph(a.id)}
            data-working={a.job?.status === "running" ? "true" : undefined}
            onClick={() => show(("node:" + a.id) as Sheet)}
          >
            {a.id === "trae" ? <strong>TRAE</strong> : null}
            <span className="space-meta">
              {a.id === "trae" ? null : (
                <b>
                  {a.title} <IconArrowUpRight />
                </b>
              )}
              <small>
                {a.label}
                {a.count > 1 ? " · " + a.count + " 单" : ""}
              </small>
            </span>
          </button>
        ))}
        {actors.slice(1).map((a) => {
          const job = a.job!;
          const parent = roleName(a.parent, agents);
          return (
            <button
              className="space-paper"
              key={job.id}
              data-paper={glyph(a.id)}
              onClick={() => show(("node:" + a.id) as Sheet)}
              aria-label={"工作单 " + job.title}
            >
              <span className="space-flip">
                <span className="space-face">
                  <small>
                    {parent} → {a.title}
                    <IconArrowUpRight />
                  </small>
                  <b>{job.title}</b>
                </span>
                <span className="space-face back">
                  <small>
                    {a.title} → {parent}
                    {job.status === "succeeded" ? <IconChecks /> : null}
                  </small>
                  <b>{job.title}</b>
                </span>
              </span>
            </button>
          );
        })}
        <button hidden className="space-center" aria-label="复位视角">
          <IconRefresh />
          复位视角
        </button>
        {pending ? (
          <aside className="space-decision live" aria-label="实时人工确认">
            {props.humanQuestions}
          </aside>
        ) : decision ? (
          <aside className="space-decision" key={decision.id}>
            <div className="space-between">
              <small>TRAE　→　你</small>
              <small>历史只读</small>
            </div>
            <h2>{decision.question}</h2>
            {decision.options?.map((option) => (
              <div key={option} className={"space-choice" + (option === decision.answer ? " chosen" : "")}>
                <i>{option === decision.answer ? <IconCheck /> : null}</i>
                {option}
              </div>
            ))}
            {typeof decision.answer === "string" && !decision.options.includes(decision.answer) ? (
              <p>{decision.answer}</p>
            ) : null}
            <div className="space-between">
              <small>{decision.answer === null ? "等待答复" : "已答复"}</small>
              {decision.answer === null &&
              events.some((e) => e.kind === "human.answered" && e.data.question_id === decision.id) ? (
                <button onClick={() => jump("human.answered", decision.id)}>
                  看当时的选择 <IconArrowRight />
                </button>
              ) : (
                <button onClick={() => show("evidence")}>
                  查看交付依据 <IconArrowRight />
                </button>
              )}
            </div>
          </aside>
        ) : receipt ? (
          <aside className="space-decision space-receipt" key={receipt.id}>
            <div className="v-pages" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="space-between">
              <strong>OPC / Studio</strong>
              <small>{frame.status === "completed" ? "已验收" : "已登记"}</small>
            </div>
            <h2>{receipt.title}</h2>
            <div className="space-filename">
              <IconFiles />
              <span>{receipt.relative_path}</span>
              <time>{(receipt.size / 1024).toFixed(1)} KB</time>
            </div>
            <p>
              {frame.work_orders.length} 张工作单　·　
              {frame.questions.filter((q) => typeof q.answer === "string").length} 次人工答复
            </p>
            <div className="space-between">
              <button onClick={() => show("evidence")}>
                交付依据 <IconArrowUpRight />
              </button>
              <button onClick={props.onOpenArtifacts}>
                {props.publicSnapshot ? "阅读节选" : "阅读原件"} <IconArrowRight />
              </button>
            </div>
            {!history ? (
              <button className="space-unfold" onClick={() => setHideDelivery(true)}>
                返回协作全景
              </button>
            ) : null}
          </aside>
        ) : null}
      </div>
      <footer className={"space-foot" + (agent ? " v-zoom" : "")}>
        {restore && history ? (
          <button
            className="space-return"
            onClick={() => {
              show(restore);
              setRestore(null);
            }}
          >
            <IconArrowLeft />
            返回{restore === "ledger" ? "记录" : "依据"}
          </button>
        ) : null}
        {history ? (
          <div className="space-replay">
            <nav>
              {milestones.map((m, i) => (
                <button
                  key={m.idx}
                  onClick={() => seek(m.idx)}
                  aria-pressed={active >= m.idx && active < (milestones[i + 1]?.idx ?? Infinity)}
                >
                  {m.name}
                </button>
              ))}
            </nav>
            <div className="space-run">
              <button className="space-play" onClick={play} aria-label={playing ? "暂停回看" : "继续回看"}>
                {playing ? <IconPlayerPause /> : <IconPlayerPlay />}
              </button>
              <time>{duration(elapsed)}</time>
              <input
                type="range"
                min="0"
                max={timing.length}
                value={elapsed}
                style={{ backgroundSize: (100 * elapsed) / timing.length + "% 100%" }}
                aria-label="按实际时间回看"
                onChange={(e) => {
                  const t = e.currentTarget.valueAsNumber;
                  const idx = timing.elapsed.findIndex((x) => x > t);
                  seek(idx < 0 ? events.length - 1 : Math.max(0, idx - 1));
                }}
              />
              <time>{duration(timing.length)}</time>
              <button onClick={() => show("ledger")} aria-label="全部事件">
                <IconHistory />
              </button>
              <button className="space-exit" onClick={exit}>
                退出回看
              </button>
            </div>
          </div>
        ) : (
          <div className="space-dock">
            {canPlay ? (
              <button onClick={play} className="space-rewind">
                <IconPlayerPlay />
                回看 <time>{duration(timing.length)}</time>
              </button>
            ) : null}
            <button onClick={() => show("orders")}>
              <IconSitemap />
              工作单 <small>{task.work_orders.length}</small>
            </button>
            {task.questions.length ? (
              <button onClick={() => show("question")}>
                <IconChecks />
                人工确认
              </button>
            ) : null}
            <button onClick={() => show("ledger")}>
              <IconHistory />
              事件 <small>{events.length}</small>
            </button>
            {!done ? <button onClick={() => show("control")}>任务控制</button> : null}
            {task.artifacts.length ? (
              <button className="space-primary" onClick={() => show("evidence")}>
                交付依据 <IconArrowUpRight />
              </button>
            ) : null}
          </div>
        )}
      </footer>
      {sheet ? (
        <dialog
          ref={dialog}
          className={"space-panel" + (agent ? " v-agent-panel" : "")}
          aria-label="任务信息"
          onCancel={() => setSheet(null)}
          onClick={(e) => {
            if (e.target === dialog.current && e.clientX < dialog.current!.getBoundingClientRect().left)
              setSheet(null);
          }}
        >
          <header>
            <span>OPC / Studio</span>
            <button className="space-dismiss" aria-label="关闭" onClick={() => setSheet(null)}>
              <IconX />
            </button>
          </header>
          <div className="space-body">
            <small>
              {task.id.startsWith("sample-")
                ? "案例 0" + task.id.slice(-1)
                : task.id.slice(5, 13).toUpperCase()}
              　/　{done ? "历史任务" : "当前任务"}
            </small>
            <h2>
              {sheet === "ledger"
                ? "事件记录"
                : sheet === "control"
                  ? "任务控制"
                  : questionOnly
                    ? "人工确认"
                    : sheet === "evidence"
                      ? "交付依据"
                      : agent
                        ? roleName(agent, agents)
                        : "全部工作单"}
            </h2>
            {sheet === "control" ? (
              <>
                {props.dispatch}
                {props.actions}
                <button onClick={props.onRefresh}>
                  <IconRefresh />
                  刷新任务
                </button>
              </>
            ) : null}
            {sheet === "ledger" ? (
              <>
                {events.map((e) => (
                  <button
                    key={e.seq}
                    data-seq={e.seq}
                    className={"space-event" + (e.seq === shown?.seq ? " now" : "")}
                    disabled={!canPlay}
                    onClick={() => select(e)}
                  >
                    <time>
                      {byTime(e.created_at)}
                      <small>#{e.seq}</small>
                    </time>
                    <span>
                      {eventName(e)}
                      <small>{evidenceFor(e, task)}</small>
                    </span>
                    {canPlay ? <IconArrowUpRight /> : null}
                  </button>
                ))}
              </>
            ) : null}
            {sheet === "orders" || agent ? (
              <div>
                {agent === "trae" ? (
                  <>
                    <p>{task.title}</p>
                    <p>{task.summary}</p>
                    <Checks task={task} />
                  </>
                ) : null}
                <OrderDetails
                  task={task}
                  events={events}
                  agents={agents}
                  agent={agent}
                  select={canPlay ? select : undefined}
                />
              </div>
            ) : null}
            {noActions ? (
              <Proof
                {...{ task, events, api, agents, questionOnly }}
                onDownload={props.onDownload}
                onArtifacts={props.onOpenArtifacts}
                onSelect={canPlay ? select : undefined}
              />
            ) : null}
            <div className="space-links">
              {sheet !== "ledger" ? (
                <button onClick={() => show("ledger")}>
                  <IconHistory />
                  全部事件
                </button>
              ) : null}
              {sheet !== "evidence" && task.artifacts.length ? (
                <button onClick={() => show("evidence")}>
                  交付依据 <IconArrowUpRight />
                </button>
              ) : null}
              <button onClick={onDetails}>
                {props.publicSnapshot ? "回到对照" : "执行详情"} <IconArrowRight />
              </button>
            </div>
          </div>
        </dialog>
      ) : null}
    </section>
  );
}
function Checks({ task }: { task: Task }) {
  if (!task.checks?.length) return null;
  return (
    <section className="space-checks">
      <h3>
        TRAE 验收　{task.checks.filter((c) => c.passed).length} / {task.checks.length}
      </h3>
      {task.checks.map((c, i) => (
        <p key={i}>
          {c.passed ? <IconCheck /> : <IconX />}
          {c.name}
        </p>
      ))}
    </section>
  );
}
type TraceProps = {
  task: Task;
  events: TaskEvent[];
  agents: AgentInfo[];
  select?: (event: TaskEvent) => void;
};
function OrderClock({ started, ended, running }: { started?: string; ended?: string; running: boolean }) {
  const [tick, set] = useState(Date.now);
  useEffect(() => {
    if (!running || !started || ended) return;
    const id = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(id);
  }, [started, ended, running]);
  if (!started || (!ended && !running)) return null;
  return (
    <div className="v-duration">
      <span>工单{ended ? "用时" : "已运行"}</span>
      <time>{duration((ended ? Date.parse(ended) : tick) - Date.parse(started))}</time>
    </div>
  );
}
function OrderDetails({ task, events, agents, agent, select }: TraceProps & { agent: string }) {
  const list = task.work_orders.filter((x) => !agent || agent === "trae" || x.agent_id === agent);
  if (!list.length) return <p>这项任务还没有登记下级工作单。</p>;
  return (
    <>
      {list.map((o) => {
        const name = roleName(o.agent_id, agents);
        const related = events.filter((e) => e.kind.startsWith("order.") && orderId(e) === o.id);
        const source = roleName(origin(o, task), agents);
        return (
          <article key={o.id} className="space-job">
            <small>
              {source} → {name}　·　{statusLabel[o.status] ?? o.status}
            </small>
            <h3>{o.title}</h3>
            <p>{o.result?.summary || o.instructions}</p>
            <OrderClock
              started={related.find((e) => e.kind === "order.started")?.created_at}
              ended={related.find((e) => e.kind === "order.result")?.created_at}
              running={o.status === "running" && !terminal(task)}
            />
            {o.result && (
              <details>
                <summary>分工原文</summary>
                <p>{o.instructions}</p>
              </details>
            )}
            {o.depends_on.length ? (
              <p>
                依赖工作单　
                {o.depends_on
                  .map((id) => task.work_orders.find((item) => item.id === id)?.title ?? id)
                  .join("、")}
              </p>
            ) : null}
            {o.result?.evidence?.length ? (
              <details>
                <summary>查看回报依据</summary>
                {o.result.evidence.map((item, i) => (
                  <p key={i}>{item}</p>
                ))}
              </details>
            ) : null}
            <div className="space-times">
              {related.map((e) => (
                <button key={e.seq} disabled={!select} onClick={() => select?.(e)}>
                  <time>{byTime(e.created_at)}</time>
                  {e.kind === "order.created" ? "登记" : e.kind === "order.started" ? "启动" : "回报"}
                </button>
              ))}
            </div>
          </article>
        );
      })}
    </>
  );
}

function FileProof({
  item,
  api,
  t,
  onDownload,
  onSelect,
  events,
}: {
  item: Artifact;
  api: StudioApi;
  t: Task;
  onDownload: Props["onDownload"];
  onSelect?: TraceProps["select"];
  events: TaskEvent[];
}) {
  const [text, setText] = useState("");
  const [issue, setIssue] = useState("");
  const [row, setRow] = useState<string[] | null>(null);
  const canRead = /\.(md|txt|markdown)$/i.test(item.relative_path) && item.size <= 350000;
  useEffect(() => {
    if (!canRead) return;
    let live = true;
    void api
      .artifact(item.id)
      .then(async ({ blob, sha256 }) => {
        if (sha256 !== item.sha256 || blob.size !== item.size) throw Error();
        const buf = await blob.arrayBuffer();
        const digest = await crypto.subtle.digest("SHA-256", buf);
        const hash = [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, "0")).join("");
        if (hash !== item.sha256) throw Error();
        if (live) setText(new TextDecoder().decode(buf));
      })
      .catch(() => {
        if (live) setIssue("未能读取并核对原件，请在交付产物中检查文件。");
      });
    return () => {
      live = false;
    };
  }, [api, item.id, item.sha256, item.size, canRead]);
  const lines = text.split(/\r?\n/);
  const rows = lines
    .filter((line) => /^\s*\|.+\|\s*$/.test(line) && !/^\s*\|[\- :|]+\|\s*$/.test(line))
    .map((line) =>
      line
        .trim()
        .slice(1, -1)
        .split("|")
        .map((v) => v.trim().replaceAll("**", "")),
    );
  const q =
    row &&
    row[0] &&
    t.questions.find(
      (q) =>
        q.question.includes(row[0]!) &&
        typeof q.answer === "string" &&
        text.replaceAll("**", "").includes(q.answer),
    );
  const qEvent = q && events.find((e) => e.kind === "human.answered" && e.data.question_id === q.id);
  const registration = events.find((e) => e.kind === "artifact.registered" && e.data.artifact_id === item.id);
  return (
    <article className="space-file">
      <div className="space-between">
        <IconFiles />
        {text ? (
          <span>{t.id.startsWith("sample-") ? "节选已校验" : "原件已校验"}</span>
        ) : (
          <span>{item.size} B</span>
        )}
      </div>
      <h3>{item.title}</h3>
      <Trace task={t} events={events} text={text} hash={item.sha256} jump={onSelect} />
      {issue ? <p>{issue}</p> : null}
      {rows.length > 1 ? (
        <div className="space-table">
          {rows.slice(0, 13).map((r, i) => (
            <button
              key={i}
              className={i === 0 || r[0] === "工具" ? "columns" : ""}
              disabled={!i || r[0] === "工具"}
              aria-label={i ? "查看 " + r[0] + " 的原文" : undefined}
              aria-pressed={!!row && r.join("|") === row.join("|")}
              onClick={() => setRow(r)}
            >
              {r.slice(0, 3).map((v, j) => (
                <span key={j}>{v}</span>
              ))}
              {i ? <IconArrowUpRight /> : null}
            </button>
          ))}
        </div>
      ) : text ? (
        <p>{text.slice(0, 240)}</p>
      ) : null}
      {row ? (
        <div className="space-quote">
          <p>{row.join("　·　")}</p>
          {q && qEvent ? (
            <button disabled={!onSelect} onClick={() => onSelect?.(qEvent)}>
              你的答复　{String(q.answer)} <IconArrowUpRight />
            </button>
          ) : null}
          {t.work_orders
            .filter((o) => o.result?.summary.includes(row[0]!))
            .map((o) => {
              const ev = events.find((e) => e.kind === "order.result" && orderId(e) === o.id);
              return (
                <details key={o.id}>
                  <summary>{o.title}</summary>
                  <p>{o.result?.summary}</p>
                  {ev && onSelect ? (
                    <button onClick={() => onSelect(ev)}>
                      回到回报时刻 <IconArrowRight />
                    </button>
                  ) : null}
                </details>
              );
            })}
        </div>
      ) : null}
      <div className="space-between">
        {registration ? (
          <button disabled={!onSelect} onClick={() => onSelect?.(registration)}>
            #{registration.seq}　{byTime(registration.created_at)} 登记
          </button>
        ) : null}
        <button onClick={() => onDownload?.(item)}>
          <IconDownload />
          下载原件
        </button>
      </div>
    </article>
  );
}
function Proof({
  task,
  events,
  api,
  agents,
  questionOnly,
  onDownload,
  onArtifacts,
  onSelect,
}: {
  task: Task;
  events: TaskEvent[];
  api: StudioApi;
  agents: AgentInfo[];
  questionOnly: boolean;
  onDownload: Props["onDownload"];
  onArtifacts: Props["onOpenArtifacts"];
  onSelect?: TraceProps["select"];
}) {
  return (
    <>
      {!questionOnly && task.artifacts.length ? (
        <>
          <button className="space-read" onClick={onArtifacts}>
            {task.id.startsWith("sample-") ? "阅读公开节选" : "阅读完整交付物"} <IconArrowUpRight />
          </button>
          {task.artifacts.map((a) => (
            <FileProof
              key={a.id + a.sha256}
              item={a}
              api={api}
              t={task}
              onDownload={onDownload}
              onSelect={onSelect}
              events={events}
            />
          ))}
        </>
      ) : null}
      {task.questions.map((q) => {
        const request = events.find((e) => e.kind === "human.requested" && e.data.question_id === q.id);
        const answer = events.find((e) => e.kind === "human.answered" && e.data.question_id === q.id);
        return (
          <article className="space-job" key={q.id}>
            <small>TRAE 请求确认　·　{byTime(q.created_at)}</small>
            <h3>{q.question}</h3>
            {q.options.map((option) => (
              <div key={option} className={"space-choice" + (option === q.answer ? " chosen" : "")}>
                <i>{option === q.answer ? <IconCheck /> : null}</i>
                {option}
              </div>
            ))}
            {q.answer === null ? (
              <p>等待答复</p>
            ) : typeof q.answer === "string" ? (
              <p>你的答复　{q.answer}</p>
            ) : (
              <p>问题已关闭</p>
            )}
            {request && answer ? (
              <p>
                等待 {((Date.parse(answer.created_at) - Date.parse(request.created_at)) / 1000).toFixed(2)} 秒
              </p>
            ) : null}
            {onSelect ? (
              <div className="space-links">
                {request ? (
                  <button onClick={() => onSelect(request)}>
                    回到提问 <IconArrowUpRight />
                  </button>
                ) : null}
                {answer ? (
                  <button onClick={() => onSelect(answer)}>
                    回到答复 <IconArrowUpRight />
                  </button>
                ) : null}
              </div>
            ) : null}
          </article>
        );
      })}
      {!questionOnly ? (
        <>
          <OrderDetails task={task} events={events} agents={agents} select={onSelect} agent="" />
          <Checks task={task} />
        </>
      ) : null}
    </>
  );
}

function Waiting({ since }: { since: string }) {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const ms = now - Date.parse(since);
  return ms >= 10000 ? <span className="v-wait">　距上次更新 {duration(ms)}</span> : null;
}
