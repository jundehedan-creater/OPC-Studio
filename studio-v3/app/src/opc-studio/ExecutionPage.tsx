import { type ReactNode, useId } from "react";
import {
  IconArrowUpRight,
  IconCheck,
  IconChevronDown,
  IconFileText,
  IconRefresh,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import type { AgentInfo, Artifact, Task, TaskEvent } from "./api";
import { dispatchView } from "./dispatch";
import "./ExecutionPage.css";

const STATUS: Record<string, string> = {
  queued: "等待 TRAE 领取",
  planning: "规划中",
  running: "进行中",
  awaiting_human: "等待你确认",
  pause_requested: "已请求暂停",
  paused: "已暂停",
  cancel_requested: "已请求取消",
  cancelled: "已取消",
  needs_attention: "需要核对",
  completed: "已完成",
  failed: "未完成",
  pending: "等待执行",
  succeeded: "已回报完成",
  delivery_unknown: "投递情况待核对",
};
const SOURCE: Record<string, string> = {
  backend_observed: "工作台记录",
  coordinator_reported: "协调者回报",
  extension_reported: "扩展回报",
  user_submitted: "你的操作",
};
const EVENT: Record<string, string> = {
  "task.submitted": "任务已登记",
  "task.claimed": "TRAE 已领取",
  "task.completed": "TRAE 回报完成",
  "task.failed": "TRAE 回报未完成",
  "task.lease_expired": "领取已超时，需要核对",
  "order.created": "工作单已登记",
  "order.started": "已登记执行",
  "order.result": "工作单收到回报",
  "human.requested": "需要你确认",
  "human.answered": "确认已提交",
  "task.control_requested": "控制请求已登记",
  "task.control_acknowledged": "协调者已确认控制请求",
  "artifact.registered": "产物已登记",
  "dispatch.requested": "派发请求已登记",
  "dispatch.updated": "派发状态已更新",
  "dispatch.acknowledged": "TRAE 已签收派发",
};
const SCALE: Record<string, string> = {
  auto: "自动判断",
  small: "小型",
  medium: "中型",
  large: "大型",
};
const HUMAN_MODE: Record<string, string> = {
  autonomous: "自主执行",
  on_request: "按需确认",
  key_checkpoints: "关键节点确认",
};

function time(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("zh-CN", {
        timeZone: "Asia/Shanghai",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
}

export type ExecutionPageProps = {
  publicSnapshot?: boolean;
  task: Task;
  events: TaskEvent[];
  agents: AgentInfo[];
  actions?: ReactNode;
  dispatch?: ReactNode;
  humanQuestions?: ReactNode;
  children?: ReactNode;
  onRefresh?: () => void | Promise<void>;
  onOpenArtifacts?: () => void;
  onDownload?: (artifact: Artifact) => void | Promise<void>;
};

export function ExecutionPage({
  publicSnapshot = false,
  task,
  events,
  agents,
  actions,
  dispatch,
  humanQuestions,
  children,
  onRefresh,
  onOpenArtifacts,
  onDownload,
}: ExecutionPageProps) {
  const titleId = useId();
  const workerIds = [
    ...new Set(["trae", ...task.work_orders.map((order) => order.agent_id)]),
  ];
  const agentName = (id: string) =>
    agents.find((agent) => agent.id === id)?.name ?? id;
  const config = task.config;
  return (
    // The approved OPC view uses a progress column and a narrow work-order summary.
    <section className="opc-execution-page" aria-labelledby={titleId}>
      <header className="oep-header">
        <div>
          <p className="oep-muted">
            {publicSnapshot ? "任务执行 · 真实历史验收" : "任务执行"}
          </p>
          <h1 id={titleId}>{task.title}</h1>
          <p className="oep-muted">
            {STATUS[task.status] ?? task.status} ·{" "}
            {publicSnapshot
              ? "2026-12-06 历史记录 · 非实时执行"
              : `思考强度 ${task.thinking_level}`}{" "}
            · 更新于{" "}
            <time dateTime={task.updated_at}>{time(task.updated_at)}</time>
          </p>
        </div>
        {onRefresh ? (
          <Button size="sm" variant="ghost" onClick={() => void onRefresh()}>
            <IconRefresh aria-hidden="true" />
            刷新任务
          </Button>
        ) : null}
      </header>
      <div className="oep-layout">
        <div className="oep-progress">
          {humanQuestions ? (
            <section className="oep-human" aria-label="需要你确认">
              {humanQuestions}
            </section>
          ) : null}
          <section className="oep-report" aria-label="任务回报">
            <div className="oep-section-heading">
              <h2>{task.summary ? "TRAE 回报" : "当前进展"}</h2>
              <span className="oep-status" role="status">
                {task.status === "completed" ? (
                  <IconCheck aria-hidden="true" />
                ) : null}
                {STATUS[task.status] ?? task.status}
              </span>
            </div>
            <p className="oep-prose">
              {task.summary ??
                (task.status === "queued"
                  ? dispatchView(task.dispatch).detail
                  : "尚未收到终稿回报。")}
            </p>
            {task.summary ? (
              <p className="oep-source">以上为协调者回报。</p>
            ) : null}
            {task.checks?.length ? (
              <div className="oep-checks">
                <p className="oep-source">验收检查 · 协调者回报</p>
                <ul>
                  {task.checks.map((check) => (
                    <li key={check.name}>
                      {check.passed ? "通过" : "未通过"} · {check.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
          {dispatch ? (
            <section className="oep-dispatch" aria-label="派发状态">
              {dispatch}
            </section>
          ) : null}
          {actions ? (
            <section className="oep-controls" aria-label="任务控制">
              {actions}
            </section>
          ) : null}
          <section className="oep-history" aria-label="执行进展">
            <div className="oep-section-heading">
              <h2>执行进展</h2>
              <span className="oep-source">{events.length} 条记录</span>
            </div>
            <p className="oep-source">
              执行登记与实际外部运行分开记录；协调者回报保留其来源。
            </p>
            {events.length ? (
              <ol className="oep-timeline">
                {events.map((event) => (
                  <li key={event.seq}>
                    <details className="oep-event">
                      <summary>
                        <span className="oep-event-title">
                          {EVENT[event.kind] ?? event.kind}
                        </span>
                        <time dateTime={event.created_at}>
                          {time(event.created_at)}
                        </time>
                        <span className="oep-event-source">
                          {SOURCE[event.source] ?? event.source}
                        </span>
                        <IconChevronDown
                          className="oep-chevron"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="oep-evidence">
                        <p>
                          <code>{event.kind}</code> · 序号 {event.seq}
                        </p>
                        <p>
                          原始时间：
                          <time dateTime={event.created_at}>
                            {event.created_at}
                          </time>
                        </p>
                        {Object.keys(event.data).length ? (
                          <pre>{JSON.stringify(event.data, null, 2)}</pre>
                        ) : (
                          <p>此事件没有补充字段。</p>
                        )}
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="oep-empty">
                尚无任务事件，收到回报后会显示在这里。
              </p>
            )}
            <p className="oep-footnote">
              显示时间为上海时间（UTC+8），展开记录可核对原始时间与证据。
            </p>
          </section>
          {!publicSnapshot ? (
            <details className="oep-configuration">
              <summary>
                <h2>任务目标与配置</h2>
                <IconChevronDown className="oep-chevron" aria-hidden="true" />
              </summary>
              <div className="oep-config-body">
                <h3>任务目标</h3>
                <p className="oep-prose">{task.prompt}</p>
                <dl className="oep-config-list">
                  <div>
                    <dt>思考强度</dt>
                    <dd>{task.thinking_level}</dd>
                  </div>
                  <div>
                    <dt>任务规模</dt>
                    <dd>{SCALE[task.task_scale] ?? task.task_scale}</dd>
                  </div>
                  <div>
                    <dt>执行安排</dt>
                    <dd>{config?.execution_arrangement || "未记录"}</dd>
                  </div>
                  <div>
                    <dt>投入重点</dt>
                    <dd>{config?.focus || "未记录"}</dd>
                  </div>
                  <div>
                    <dt>人工确认点</dt>
                    <dd>{config?.human_checkpoints || "未记录"}</dd>
                  </div>
                  <div>
                    <dt>允许的 Agent</dt>
                    <dd>
                      {config?.allowed_agents?.map(agentName).join("、") ||
                        "未记录"}
                    </dd>
                  </div>
                  <div>
                    <dt>人工参与</dt>
                    <dd>
                      {HUMAN_MODE[config?.human_mode] ??
                        config?.human_mode ??
                        "未记录"}
                    </dd>
                  </div>
                  <div>
                    <dt>执行预算</dt>
                    <dd>
                      {config?.budget
                        ? `并发上限 ${config.budget.max_parallel} · 工作单上限 ${config.budget.max_work_orders} · 返工上限 ${config.budget.max_rework_rounds}`
                        : "未记录"}
                    </dd>
                  </div>
                </dl>
                {Object.keys(task.overrides ?? {}).length ? (
                  <details className="oep-raw">
                    <summary>查看提交时覆盖值</summary>
                    <pre>{JSON.stringify(task.overrides, null, 2)}</pre>
                  </details>
                ) : null}
              </div>
            </details>
          ) : null}
          {children}
        </div>
        <aside className="oep-aside" aria-label="工作单与交付摘要">
          <section className="oep-orders" id="opc-collaboration">
            <h2>工作单</h2>
            {workerIds.map((agentId) => {
              const agent = agents.find((one) => one.id === agentId);
              const orders = task.work_orders.filter(
                (order) => order.agent_id === agentId,
              );
              return (
                <div className="oep-worker" key={agentId}>
                  <h3>{agent?.name ?? agentId}</h3>
                  <p className="oep-source">
                    {agentId === "trae"
                      ? task.coordinator
                        ? "本任务已被 TRAE 领取。"
                        : "尚未记录领取。"
                      : agent?.parent
                        ? `上级：${agentName(agent.parent)}`
                        : "任务执行端"}
                  </p>
                  {orders.map((order) => (
                    <details className="oep-order" key={order.id}>
                      <summary>
                        <span>{order.title}</span>
                        <span className="oep-source">
                          {STATUS[order.status] ?? order.status}
                        </span>
                        <IconChevronDown
                          className="oep-chevron"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="oep-order-body">
                        <p className="oep-prose">{order.instructions}</p>
                        {order.depends_on.length ? (
                          <p className="oep-source">
                            依赖：
                            {order.depends_on
                              .map(
                                (id) =>
                                  task.work_orders.find((one) => one.id === id)
                                    ?.title ?? id,
                              )
                              .join("、")}
                          </p>
                        ) : null}
                        {order.rework_reason ? (
                          <p className="oep-source">
                            返工原因：{order.rework_reason}
                          </p>
                        ) : null}
                        {order.result ? (
                          <>
                            <p className="oep-prose">{order.result.summary}</p>
                            <ul>
                              {order.result.evidence.map((evidence) => (
                                <li key={evidence}>{evidence}</li>
                              ))}
                            </ul>
                            <p className="oep-source">以上为协调者回报。</p>
                          </>
                        ) : null}
                      </div>
                    </details>
                  ))}
                </div>
              );
            })}
            {task.work_orders.length === 0 ? (
              <p className="oep-empty">这项任务尚未登记下游工作单。</p>
            ) : null}
            {!publicSnapshot ? (
              <details className="oep-task-id">
                <summary>任务编号</summary>
                <code>{task.id}</code>
              </details>
            ) : null}
          </section>
          <section className="oep-delivery">
            <div className="oep-section-heading">
              <h2>交付摘要</h2>
              <span className="oep-source">{task.artifacts.length} 项</span>
            </div>
            {task.artifacts.length ? (
              task.artifacts.map((artifact) => (
                <div className="oep-artifact" key={artifact.id}>
                  <p className="oep-artifact-title">
                    <IconFileText aria-hidden="true" />
                    <span>{artifact.title}</span>
                  </p>
                  <p className="oep-source">
                    {artifact.size.toLocaleString()} 字节
                  </p>
                  <details className="oep-raw">
                    <summary>文件与摘要</summary>
                    <p>{artifact.relative_path}</p>
                    <code>SHA-256 {artifact.sha256}</code>
                  </details>
                  {onDownload ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => void onDownload(artifact)}
                    >
                      下载产物
                    </Button>
                  ) : null}
                </div>
              ))
            ) : (
              <p className="oep-empty">尚无登记产物。</p>
            )}
            {onOpenArtifacts ? (
              <Button size="sm" variant="ghost" onClick={onOpenArtifacts}>
                查看交付产物
                <IconArrowUpRight aria-hidden="true" />
              </Button>
            ) : null}
          </section>
        </aside>
      </div>
    </section>
  );
}
