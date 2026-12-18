import type { Task, TaskEvent, WorkOrder, AgentInfo } from "./api";
import { dispatchView } from "./dispatch";

export const statusLabel: Record<string, string> = {
  queued: "等待派发",
  planning: "制定计划",
  running: "执行中",
  awaiting_human: "等待你确认",
  pause_requested: "已请求暂停",
  paused: "已暂停",
  cancel_requested: "已请求取消",
  cancelled: "已取消",
  needs_attention: "需要核对",
  completed: "已完成",
  failed: "未完成",
  pending: "待执行",
  succeeded: "已回报",
  delivery_unknown: "投递待核对",
  blocked: "受阻",
  created: "已登记",
};
const kinds: Record<string, string> = {
  "task.submitted": "工作台收到任务",
  "task.claimed": "TRAE 已签收",
  "task.completed": "TRAE 完成验收",
  "task.failed": "任务未完成",
  "task.lease_expired": "执行状态需要核对",
  "task.control_requested": "收到控制请求",
  "task.control_acknowledged": "协调者已确认",
  "dispatch.requested": "请求派发给 TRAE",
  "dispatch.acknowledged": "工作台确认签收",
  "order.created": "登记工作单",
  "order.started": "启动工作单",
  "order.result": "收到工作单回报",
  "human.requested": "TRAE 请求确认",
  "human.answered": "你已答复",
  "artifact.registered": "登记交付物",
};
export function eventName(e: TaskEvent) {
  return e.kind === "dispatch.updated"
    ? dispatchView({ state: String(e.data.state) } as Task["dispatch"]).label
    : (kinds[e.kind] ?? e.kind);
}
export const byTime = (s: string) =>
  new Date(s).toLocaleTimeString("zh-CN", { hour12: false, timeZone: "Asia/Shanghai" });
export function duration(t: number) {
  const n = Math.max(0, Math.round(t / 1000));
  return [Math.floor(n / 60), n % 60].map((i) => String(i).padStart(2, "0")).join(":");
}
export const terminal = (task: Task) => ["completed", "failed", "cancelled"].includes(task.status);
export function orderId(e: TaskEvent) {
  return String(e.data.order_id ?? e.data.id ?? "");
}
export function eventOrder(e: TaskEvent, t: Task) {
  return t.work_orders.find((o) => o.id === orderId(e));
}
export const roleName = (id: string, agents: AgentInfo[]) => agents.find((a) => a.id === id)?.name ?? id;
export function origin(order: WorkOrder, task: Task) {
  const parent = task.work_orders.find((o) => o.id === order.parent_id);
  return parent?.agent_id ?? "trae";
}
export const evidenceFor = (e: TaskEvent, t: Task) => {
  const order = eventOrder(e, t);
  if (order) return order.title;
  const o = e.data;
  if (typeof o.answer === "string") return o.answer;
  return String(o.question ?? o.title ?? "");
};

// Display one task's journal in sequence order. Adjacent writes can share a timestamp.
export function historyModel(t: Task, events: TaskEvent[]) {
  const start = Date.parse(t.created_at);
  const elapsed = events.map((e) => Math.max(0, Date.parse(e.created_at) - start));
  const length = Math.max(1, elapsed.at(-1) ?? 0, Date.parse(t.updated_at) - start);
  const delays = events.map((e, i) => {
    const ms = (elapsed[i + 1] ?? length) - elapsed[i]!;
    if (e.kind.startsWith("dispatch.") && ms < 60) return 180;
    if (e.kind === "artifact.registered") return 3650;
    if (e.kind === "task.completed") return 2500;
    if (e.kind === "human.requested") return 4800;
    if (e.kind === "human.answered") return 3100;
    if (e.kind === "order.result") return 2600;
    if (e.kind === "order.created") return 1550;
    if (e.kind === "order.started" && ms < 80) return 350;
    return Math.max(1150, Math.min(4300, ms * 0.24));
  });
  return { elapsed, length, delays };
}

// Replay only projects past state. No event is ever resubmitted to the API.
export function projection(t: Task, events: TaskEvent[], index: number | null) {
  if (index === null) return t;
  const slice = events.slice(0, index + 1);
  const orders: WorkOrder[] = [];
  const questions: Task["questions"] = [];
  const artifacts: Task["artifacts"] = [];
  let status: Task["status"] = "queued",
    dispatch: Task["dispatch"] = null;
  for (const e of slice) {
    const d = e.data;
    if (e.kind.startsWith("dispatch.") && t.dispatch)
      dispatch = {
        ...t.dispatch,
        state: e.kind === "dispatch.acknowledged" ? "acknowledged" : String(d.state ?? "requested"),
      };
    if (e.kind === "task.claimed") status = "planning";
    if (e.kind === "order.created") {
      const o = eventOrder(e, t);
      if (o) orders.push({ ...o, status: "pending", result: null });
    }
    if (e.kind === "order.started" || e.kind === "order.result") {
      const o = orders.find((x) => x.id === orderId(e));
      if (o) {
        if (e.kind === "order.started") o.status = "running";
        else {
          o.status = String(d.status);
          o.result = eventOrder(e, t)?.result ?? null;
        }
      }
      status = "running";
    }
    if (e.kind === "human.requested") {
      const q = t.questions.find((x) => x.id === d.question_id);
      if (q) questions.push({ ...q, answer: null, answered_at: null });
      status = "awaiting_human";
    }
    if (e.kind === "human.answered") {
      const q = questions.find((x) => x.id === d.question_id);
      if (q) {
        q.answer = String(d.answer);
        q.answered_at = e.created_at;
      }
      status = questions.some((q) => q.answer === null) ? "awaiting_human" : "running";
    }
    if (e.kind === "artifact.registered") {
      const a = t.artifacts.find((x) => x.id === d.artifact_id);
      if (a) artifacts.push(a);
    }
    if (e.kind.startsWith("task.control_") && d.status) status = d.status as Task["status"];
    if (e.kind === "task.lease_expired") status = "needs_attention";
    if (e.kind === "task.completed" || e.kind === "task.failed") return t;
  }
  return { ...t, status, work_orders: orders, questions, artifacts, dispatch, summary: null, checks: null };
}

export function agentsInScene(task: Task, roster: AgentInfo[]) {
  const active = [...new Set(task.work_orders.map((o) => o.agent_id))].filter((k) => k !== "trae");
  return ["trae", ...active].map((id) => {
    const all = task.work_orders.filter((o) => o.agent_id === id);
    const job = all.find((o) => o.status === "running") ?? all.find((o) => !o.result) ?? all.at(-1);
    const parent = job ? origin(job, task) : "";
    const label =
      id === "trae"
        ? task.status === "queued"
          ? task.dispatch
            ? dispatchView(task.dispatch).label
            : "待签收"
          : statusLabel[task.status]
        : job
          ? (statusLabel[job.status] ?? job.status)
          : "";
    return {
      id,
      title: roleName(id, roster),
      parent: parent === id ? "trae" : parent,
      job,
      count: all.length,
      label,
    };
  });
}
export type NodeInfo = ReturnType<typeof agentsInScene>[number];
