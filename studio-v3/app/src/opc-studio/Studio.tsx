import { Connected } from "./teams";
import { TeamSpace } from "./TeamSpace";
import { Review } from "./Review";
import { Relay } from "./Relay";
import "./v30.css";
import { claimPrompt, downloadFilename } from "./claim";
import { DispatchObservation } from "./DispatchObservation";
import { dispatchView } from "./dispatch";
import { savedDraftKey, writeSavedDraft } from "./drafts";

declare const __OPC_WORKSPACE__: string;

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ComposerDraft } from "@/components/channels/composer/draft";
import type { OpcThinkingComposer } from "@/components/channels/opc-thinking-composer";
import {
  IconFiles,
  IconFolder,
  IconHistory,
  IconLayoutSidebar,
  IconPencil,
  IconPlug,
  IconRefresh,
  IconSearch,
  IconSitemap,
  IconSunMoon,
  IconX,
} from "@/components/icons";
import { PageSection } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import type { Presets } from "@/lib/opc/config";
import { ArtifactsPage } from "./ArtifactsPage";
import {
  type AgentInfo,
  type Artifact,
  type ConnectionState,
  createApi,
  type HumanQuestion,
  type StudioApi,
  StudioError,
  type Task,
  type TaskEvent,
  type TaskItem,
  uiPresets,
} from "./api";
import { TaskSurface, SpaceSwitch } from "./TaskSurface";
import { captureEntry, warmStage } from "./stage.js";
import { IconPlayerPlay, IconArrowUpRight } from "@/components/icons";
import "./space.css";
import { StudioComposer } from "./StudioComposer";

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
type StudioView = "new" | "execution" | "records" | "artifacts" | "agents" | "review" | "relay";
function pendingSubmission(): { body: string; key: string } | undefined {
  try {
    const value = JSON.parse(localStorage.getItem("opc-studio:pending-submit") ?? "null");
    return value &&
      typeof value.body === "string" &&
      typeof value.key === "string" &&
      typeof value.savedAt === "number" &&
      Date.now() - value.savedAt < 30 * 86400000 &&
      /^[a-f0-9-]{36}$/i.test(value.key)
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}
function message(error: unknown) {
  return error instanceof Error ? error.message : "请求未完成，请重试。";
}
function mergeEvents(before: TaskEvent[], next: TaskEvent[]) {
  return [...new Map([...before, ...next].map((event) => [event.seq, event])).values()].sort(
    (a, b) => a.seq - b.seq,
  );
}
function time(value: string) {
  return new Date(value).toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function Question({
  question,
  onAnswer,
  disabled,
}: {
  question: HumanQuestion;
  onAnswer: (answer: string) => Promise<void>;
  disabled: boolean;
}) {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="flex flex-col gap-3 border-y border-border py-4"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!answer.trim() || busy) return;
        setBusy(true);
        setError("");
        try {
          await onAnswer(answer.trim());
        } catch (error) {
          setError(message(error));
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="text-sm font-medium">{question.question}</p>
      {question.options?.length ? (
        <div className="flex flex-wrap gap-2">
          {question.options.map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={answer === option ? "secondary" : "outline"}
              disabled={busy || disabled}
              onClick={() => setAnswer(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      ) : null}
      <Textarea
        aria-label="你的确认意见"
        placeholder="写下你的决定"
        value={answer}
        maxLength={10000}
        disabled={busy || disabled}
        onChange={(event) => setAnswer(event.target.value)}
      />
      <div>
        <Button type="submit" size="sm" disabled={!answer.trim() || busy || disabled}>
          {busy ? "正在提交…" : "提交确认"}
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </form>
  );
}
export function Studio({
  api: providedApi,
  ComposerComponent = StudioComposer,
  publicDemo = false,
}: {
  api?: StudioApi;
  ComposerComponent?: typeof OpcThinkingComposer;
  publicDemo?: boolean;
}) {
  const api = useMemo(() => providedApi ?? createApi(), [providedApi]);
  const [presets, setPresets] = useState<Presets>();
  const [agents, setAgents] = useState<AgentInfo[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [space, setSpace] = useState(!publicDemo);
  const [launch, setLaunch] = useState<{
    id: string;
    entry: ReturnType<typeof captureEntry>;
    review: boolean;
  } | null>(null);
  const [opening, setOpening] = useState(false);
  const recent = tasks.find((t) => t.status === "completed");
  const [view, setView] = useState<StudioView>("new");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [focusWork, setFocusWork] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [events, setEvents] = useState<TaskEvent[]>([]);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [connection, setConnection] = useState<ConnectionState>("connecting");
  const [mutating, setMutating] = useState(false);
  const [ack, setAck] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [taskLoading, setTaskLoading] = useState(false);
  const [dispatching, setDispatching] = useState<Set<string>>(new Set());
  const dispatchLocks = useRef(new Set<string>());
  const [dispatchError, setDispatchError] = useState<{
    taskId: string;
    text: string;
    unconfirmed: boolean;
  } | null>(null);
  const selectedRef = useRef<string | null>(null);
  const selection = useRef(0);
  const mounted = useRef(true);
  const [initialPending] = useState(pendingSubmission);
  const lastSubmit = useRef<{ body: string; key: string } | undefined>(initialPending);
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    if (publicDemo || !ready || view !== "new") return;
    const handle = window.setTimeout(() => {
      try {
        warmStage();
      } catch {
        /* Execution details remain accessible. */
      }
    }, 280);
    return () => window.clearTimeout(handle);
  }, [ready, view, publicDemo]);
  const getHistory = useCallback(
    async (id: string) => {
      let events: TaskEvent[] = [],
        cursor = 0;
      for (;;) {
        const batch = await api.events(cursor, id);
        events.push(...batch.events);
        if (batch.events.length < 200 || batch.cursor <= cursor) return events;
        cursor = batch.cursor;
      }
    },
    [api],
  );
  const loadTask = useCallback(
    async (id: string, nextView: StudioView = "execution") => {
      setOpening(false);
      setLaunch(null);
      setView(nextView);
      setSidebarOpen(false);
      selectedRef.current = id;
      setSelected(id);
      setTask(null);
      setEvents([]);
      setAck(false);
      setTaskLoading(true);
      setError("");
      const version = ++selection.current;
      try {
        const [value, history] = await Promise.all([api.task(id), getHistory(id)]);
        if (mounted.current && version === selection.current) {
          setTask((current) => (current?.id === id && current.revision > value.revision ? current : value));
          setDispatchError((current) => (current?.taskId === id ? null : current));
          setEvents((old) => mergeEvents(old, history));
        }
      } catch (error) {
        if (mounted.current && version === selection.current) setError(message(error));
      } finally {
        if (mounted.current && version === selection.current) setTaskLoading(false);
      }
    },
    [api, getHistory],
  );
  const openRecent = async () => {
    if (!recent || opening) return;
    const version = ++selection.current;
    setError("");
    setOpening(true);
    try {
      const [value, history] = await Promise.all([api.task(recent.id), getHistory(recent.id)]);
      if (!mounted.current || version !== selection.current) return;
      if (value.status !== "completed") throw new Error("任务状态已变化，请从任务记录重新打开。");
      setLaunch({ id: value.id, entry: captureEntry(), review: true });
      setSpace(true);
      setSidebarOpen(false);
      setTaskLoading(false);
      setTask(value);
      setEvents(history);
      setAck(false);
      selectedRef.current = value.id;
      setSelected(value.id);
      setView("execution");
    } catch (e) {
      if (mounted.current && version === selection.current) setError(message(e));
    } finally {
      if (mounted.current && version === selection.current) setOpening(false);
    }
  };
  const refresh = useCallback(async () => {
    const id = selectedRef.current;
    const [list, detail] = await Promise.all([api.tasks(), id ? api.task(id) : Promise.resolve(null)]);
    if (!mounted.current) return;
    setTasks(list.tasks);
    if (id === selectedRef.current && detail) {
      setTask((current) => (current?.id === id && current.revision > detail.revision ? current : detail));
      setDispatchError((current) => (current?.taskId === id ? null : current));
    }
  }, [api]);
  const boot = useCallback(async () => {
    setError("");
    try {
      const [preset, roster, list] = await Promise.all([api.presets(), api.agents(), api.tasks()]);
      if (!mounted.current) return;
      setPresets(uiPresets(preset));
      setAgents(roster.agents);
      setTasks(list.tasks);
      setReady(true);
    } catch (error) {
      if (mounted.current) {
        setError(message(error));
        setReady(false);
      }
    }
  }, [api]);
  useEffect(() => {
    mounted.current = true;
    void boot();
    return () => {
      mounted.current = false;
      clearTimeout(refreshTimer.current);
    };
  }, [boot]);
  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    void api
      .watch({
        signal: controller.signal,
        onState: (state) => {
          if (!controller.signal.aborted) setConnection(state);
        },
        onEvent: (event) => {
          if (event.task_id === selectedRef.current) setEvents((old) => mergeEvents(old, [event]));
          // Re-read the newest snapshot at a bounded rate even under a continuous stream.
          if (refreshTimer.current !== undefined) return;
          refreshTimer.current = setTimeout(() => {
            refreshTimer.current = undefined;
            void refresh().catch((error) => {
              if (!controller.signal.aborted) setError(message(error));
            });
          }, 200);
        },
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(message(error));
          if (error instanceof StudioError && error.status === 401) setReady(false);
        }
      });
    return () => {
      controller.abort();
      clearTimeout(refreshTimer.current);
      refreshTimer.current = undefined;
    };
  }, [api, ready, refresh]);
  const dispatchTask = async (id: string) => {
    if (publicDemo) throw new Error("公开演示不执行真实任务，请在本机工作台派发。");
    if (dispatchLocks.current.has(id)) return;
    dispatchLocks.current.add(id);
    setDispatching((current) => new Set(current).add(id));
    setDispatchError((current) => (current?.taskId === id ? null : current));
    try {
      await api.dispatch(id);
      const updated = await api.task(id);
      if (mounted.current && selectedRef.current === id)
        setTask((current) => (current?.id === id && current.revision > updated.revision ? current : updated));
    } catch (error) {
      let unconfirmed = true;
      try {
        const updated = await api.task(id);
        unconfirmed = false;
        if (mounted.current && selectedRef.current === id)
          setTask((current) =>
            current?.id === id && current.revision > updated.revision ? current : updated,
          );
      } catch {}
      if (mounted.current)
        setDispatchError({
          taskId: id,
          text: `任务已保留。${message(error)}${unconfirmed ? "请刷新任务核对派发状态，不要新建任务。" : "请核对下方派发状态。"}`,
          unconfirmed,
        });
    } finally {
      dispatchLocks.current.delete(id);
      if (mounted.current)
        setDispatching((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
    }
  };
  const submit = async (draft: ComposerDraft) => {
    if (publicDemo) throw new Error("公开演示仅支持导出配置，不执行真实任务。");
    if (!draft.opc) throw new Error("请先检查思考配置。");
    const input = {
      title: draft.text.trim().slice(0, 80),
      prompt: draft.text,
      ...draft.opc,
    };
    const body = JSON.stringify(input);
    if (lastSubmit.current?.body !== body) lastSubmit.current = { body, key: crypto.randomUUID() };
    try {
      localStorage.setItem(
        "opc-studio:pending-submit",
        JSON.stringify({ ...lastSubmit.current, savedAt: Date.now() }),
      );
    } catch {}
    const entry = captureEntry();
    const value = await api.create(input, lastSubmit.current.key);
    lastSubmit.current = undefined;
    try {
      localStorage.removeItem("opc-studio:pending-submit");
    } catch {}
    writeSavedDraft(savedDraftKey("new-task"), undefined);
    setLaunch({ id: value.id, entry, review: false });
    setSpace(true);
    setAck(false);
    setTaskLoading(false);
    setOpening(false);
    setTask(value);
    setView("execution");
    setSidebarOpen(false);
    selectedRef.current = value.id;
    setSelected(value.id);
    setEvents([]);
    const version = ++selection.current;
    // A fast local gateway can publish task.submitted before create() returns.
    void getHistory(value.id)
      .then((history) => {
        if (mounted.current && selection.current === version) setEvents((old) => mergeEvents(old, history));
      })
      .catch(() => {
        if (mounted.current && selection.current === version)
          setError("任务已创建，早期事件暂时未读到。请刷新任务核对。");
      });
    setTasks((old) => [{ ...value }, ...old.filter((one) => one.id !== value.id)].slice(0, 50));
    await dispatchTask(value.id);
  };
  const control = async (action: "pause" | "resume" | "cancel") => {
    if (!task || mutating) return;
    setMutating(true);
    setError("");
    try {
      const updated = await api.control(task.id, action, ack);
      if (selectedRef.current === task.id)
        setTask((current) =>
          current?.id === task.id && current.revision > updated.revision ? current : updated,
        );
      await refresh();
    } catch (error) {
      setError(message(error));
    } finally {
      setMutating(false);
    }
  };
  const download = async (artifact: Artifact) => {
    try {
      const { blob, sha256 } = await api.artifact(artifact.id);
      if (sha256 !== artifact.sha256) throw new Error("产物摘要已改变，请刷新任务后再下载。");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = downloadFilename(artifact.relative_path, artifact.title);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      setError(message(error));
    }
  };
  const pending = task?.questions.filter((question) => question.answer === null) ?? [];
  const handoff = dispatchView(task?.dispatch);
  const theme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(
        publicDemo ? "opc-public-demo:theme" : "opc-studio:theme",
        dark ? "dark" : "light",
      );
    } catch {}
  };
  useEffect(() => {
    if (!focusWork || view !== "execution" || taskLoading || !task) return;
    const section = document.getElementById("opc-collaboration");
    if (!section) return;
    section.scrollIntoView?.({ block: "start", behavior: "auto" });
    setFocusWork(false);
  }, [focusWork, view, taskLoading, task]);
  const newTask = () => {
    setLaunch(null);
    setOpening(false);
    setTaskLoading(false);
    setAck(false);
    ++selection.current;
    selectedRef.current = null;
    setSelected(null);
    setTask(null);
    setEvents([]);
    setError("");
    setView("new");
    setSidebarOpen(false);
  };
  useEffect(() => {
    const main = document.querySelector(".opc-main");
    if (main) main.scrollTop = 0;
    if (view !== "execution" || !space) setLaunch(null);
  }, [view, space, selected]);
  const navigate = (next: StudioView) => {
    if (opening) {
      ++selection.current;
      setOpening(false);
    }
    setSidebarOpen(false);
    if (next === "new") {
      newTask();
      return;
    }
    if ((next === "execution" || next === "artifacts") && !selected && tasks.length) {
      void loadTask(tasks[0].id, next);
    } else setView(next);
  };
  const visibleTasks = tasks.filter((one) =>
    `${one.title} ${one.id}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const refreshSelected = () => {
    if (selected) void loadTask(selected, view);
  };
  return (
    <div
      className={`opc-studio${sidebarCollapsed ? " sidebar-collapsed" : ""}${sidebarOpen ? " sidebar-open" : ""}`}
    >
      {sidebarOpen ? (
        <button
          type="button"
          className="opc-mobile-backdrop"
          aria-label="关闭导航"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}
      <aside className="opc-sidebar" aria-label="工作台导航">
        <div className="opc-sidebar-brand">
          <span>OPC / Studio</span>
          <button
            type="button"
            className="opc-icon-button"
            aria-label="搜索任务"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSidebarCollapsed(false);
            }}
          >
            <IconSearch />
          </button>
          <button
            type="button"
            className="opc-icon-button opc-desktop-toggle"
            aria-label="收起侧栏"
            onClick={() => setSidebarCollapsed(true)}
          >
            <IconLayoutSidebar />
          </button>
          <button
            type="button"
            className="opc-icon-button opc-mobile-toggle"
            aria-label="关闭侧栏"
            onClick={() => setSidebarOpen(false)}
          >
            <IconX />
          </button>
        </div>
        {searchOpen ? (
          <label className="opc-search">
            <span className="sr-only">搜索任务名称或编号</span>
            <input
              type="search"
              placeholder="搜索任务…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        ) : null}
        <nav className="opc-primary-nav" aria-label="工作台功能">
          <button type="button" aria-current={view === "new" ? "page" : undefined} onClick={newTask}>
            <IconPencil />
            新任务
          </button>
          <button
            type="button"
            aria-current={view === "records" || view === "execution" ? "page" : undefined}
            onClick={() => navigate(selected ? "execution" : "records")}
          >
            <IconHistory />
            任务记录
          </button>
          <button
            type="button"
            onClick={() => {
              setSpace(false);
              setFocusWork(true);
              navigate("execution");
            }}
          >
            <IconSitemap />
            协作分工
          </button>
          <button
            type="button"
            aria-current={view === "artifacts" ? "page" : undefined}
            onClick={() => navigate("artifacts")}
          >
            <IconFiles />
            交付产物
          </button>
          <button
            type="button"
            aria-current={view === "agents" ? "page" : undefined}
            onClick={() => navigate("agents")}
          >
            <IconPlug />
            Agent 连接
          </button>
          <button aria-current={view === "review" ? "page" : undefined} onClick={() => navigate("review")}>
            <IconPlayerPlay />
            决策回溯
          </button>
          <button aria-current={view === "relay" ? "page" : undefined} onClick={() => navigate("relay")}>
            <IconArrowUpRight />
            任务接力
          </button>
        </nav>
        <div className="opc-recent">
          <div className="opc-nav-caption">最近</div>
          {visibleTasks.map((one) => (
            <button
              type="button"
              key={one.id}
              aria-pressed={selected === one.id}
              title={one.title}
              onClick={() => void loadTask(one.id, view === "artifacts" ? "artifacts" : "execution")}
            >
              <span>{one.title}</span>
              <small>{STATUS[one.status] ?? one.status}</small>
            </button>
          ))}
          {ready && !visibleTasks.length ? (
            <p className="opc-nav-empty">{query ? "没有匹配的任务" : "你的任务会显示在这里。"}</p>
          ) : null}
        </div>
        <div className="opc-workspace">
          <div className="opc-nav-caption">工作室</div>
          <span>
            <IconFolder />
            OPC 研究工作室
          </span>
        </div>
        <footer className="opc-sidebar-footer">
          <div className="opc-profile">
            <span className="opc-avatar">OPC</span>
            <div>
              {publicDemo ? "OPC 研究工作室" : "你的工作室"}
              <small>{publicDemo ? "公开交互演示" : "本地工作台 · V3.0"}</small>
            </div>
          </div>
          <p className="opc-connection" role="status">
            {publicDemo
              ? "历史快照 · 非实时执行"
              : !ready
                ? "尚未连接"
                : connection === "live"
                  ? "工作台已连接"
                  : connection === "reconnecting"
                    ? "连接中断，正在重连…"
                    : "正在连接…"}
          </p>
          <div className="opc-footer-actions">
            <button type="button" onClick={theme}>
              <IconSunMoon />
              切换明暗
            </button>
            <button type="button" onClick={() => void boot()}>
              <IconRefresh />
              {publicDemo ? "重载演示" : "重新连接"}
            </button>
          </div>
        </footer>
      </aside>
      <main className="opc-main">
        <header className="opc-topbar">
          <button
            type="button"
            className="opc-icon-button opc-expand-sidebar"
            aria-label="展开侧栏"
            onClick={() => {
              setSidebarCollapsed(false);
              setSidebarOpen(true);
            }}
          >
            <IconLayoutSidebar />
          </button>
          {view !== "new" ? (
            <div className="opc-breadcrumb">
              <button type="button" onClick={() => navigate("records")}>
                任务记录
              </button>
              <span>/</span>
              <span>
                {view === "artifacts"
                  ? "交付产物"
                  : view === "review"
                    ? "决策回溯"
                    : view === "relay"
                      ? "任务接力"
                      : view === "agents"
                        ? "Agent 连接"
                        : view === "records"
                          ? "全部任务"
                          : "任务执行"}
              </span>
            </div>
          ) : null}
          {!publicDemo && view === "execution" && task ? (
            <SpaceSwitch spatial={space} onChange={setSpace} />
          ) : null}
          {!publicDemo && view === "new" ? <span className="space-version">V3.0　/　本机工作台</span> : null}
          {publicDemo ? <span className="opc-public-label">公开演示 · 历史记录</span> : null}
        </header>
        {error ? (
          <div className="opc-global-error" role="alert">
            {error}
          </div>
        ) : null}
        {!ready ? (
          <section className="opc-empty-state">
            <h1>{publicDemo ? "载入演示" : "连接工作台"}</h1>
            <p>
              {publicDemo ? "正在读取已公开的历史验收摘要。" : "请从本机启动入口打开，任务与草稿会继续保留。"}
            </p>
            <Button onClick={() => void boot()}>重试连接</Button>
          </section>
        ) : view === "new" ? (
          <section className="opc-home">
            <div className="opc-home-center">
              <h1>今天想完成点什么？</h1>
              {presets ? (
                <Connected.Provider
                  value={agents.filter((a) => a.integration !== "not_integrated").map((a) => a.id)}
                >
                  <ComposerComponent
                    key="new-task"
                    bot={{
                      id: "opc-trae",
                      endpoint: "http://127.0.0.1:8787/ag-ui",
                      runsOnOpenBotModel: false,
                    }}
                    presets={presets}
                    draftKey={publicDemo ? "public-demo-new-task" : "new-task"}
                    compact
                    dictates={false}
                    onSubmit={submit}
                  />
                </Connected.Provider>
              ) : null}
              <div className="v-links">
                {recent && !publicDemo ? (
                  <button
                    type="button"
                    disabled={opening}
                    className="space-try"
                    title={recent.title + " · 只读，不发起新任务"}
                    onClick={() => void openRecent()}
                  >
                    <IconPlayerPlay />
                    {opening ? "正在读取记录" : "回看上次协作"}
                    <IconArrowUpRight />
                  </button>
                ) : null}
                <button onClick={() => navigate("agents")}>
                  <IconSitemap />
                  组建团队
                </button>
                <button onClick={() => navigate("review")}>
                  对照两次决定 <IconArrowUpRight />
                </button>
              </div>
            </div>
          </section>
        ) : view === "review" ? (
          <Review />
        ) : view === "relay" ? (
          <Relay tasks={tasks} api={api} />
        ) : view === "agents" && !publicDemo ? (
          <TeamSpace
            onUse={newTask}
            connection={
              <details className="opc-bridge-details">
                <summary>TRAE 派发状态</summary>
                <DispatchObservation api={api} />
              </details>
            }
          />
        ) : view === "agents" ? (
          <section className="opc-roster opc-page">
            <h1>Agent 连接</h1>
            <p className="opc-description">
              {publicDemo
                ? "多级 Agent 的分工设计；角色展示不代表当前已接通或在线。"
                : "接入登记与实际在线状态分别展示。"}
            </p>
            <div className="opc-agent-list">
              {agents.map((agent) => (
                <article key={agent.id}>
                  <div>
                    <h2>{agent.name}</h2>
                    <p>
                      {agent.parent
                        ? `上级：${agents.find((one) => one.id === agent.parent)?.name ?? agent.parent}`
                        : "幕僚长 · 统筹任务"}
                    </p>
                  </div>
                  <dl>
                    <div>
                      <dt>{publicDemo ? "角色说明" : "接入记录"}</dt>
                      <dd>{agent.integration}</dd>
                    </div>
                    <div>
                      <dt>可用性</dt>
                      <dd>{agent.availability === "unknown" ? "未检测在线状态" : agent.availability}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <details className="opc-bridge-details">
              <summary>本机派发连接</summary>
              {publicDemo ? (
                <p className="opc-description">公开站不连接本机工作台，也不检测执行端在线状态。</p>
              ) : (
                <DispatchObservation api={api} />
              )}
            </details>
          </section>
        ) : view === "records" ? (
          <section className="opc-page opc-records">
            <h1>任务记录</h1>
            <label className="opc-record-search">
              <IconSearch />
              <span className="sr-only">筛选任务</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索任务名称或编号"
              />
            </label>
            <div>
              {visibleTasks.map((one) => (
                <button
                  type="button"
                  key={one.id}
                  className="opc-record-row"
                  onClick={() => void loadTask(one.id)}
                >
                  <span>
                    <strong>{one.title}</strong>
                    <small>
                      {time(one.updated_at)} ·{" "}
                      {publicDemo ? "真实历史验收" : `思考强度 ${one.thinking_level}`}
                    </small>
                  </span>
                  <span>{STATUS[one.status] ?? one.status}</span>
                </button>
              ))}
            </div>
            {!visibleTasks.length ? (
              <p className="opc-description">
                {query ? "没有匹配的任务。" : "还没有任务，从左侧新建一个目标。"}
              </p>
            ) : null}
          </section>
        ) : taskLoading ? (
          <section className="opc-empty-state" aria-busy="true">
            <h1>正在读取任务</h1>
            <p>任务列表与草稿会继续保留。</p>
          </section>
        ) : view === "artifacts" ? (
          <ArtifactsPage
            task={task}
            api={api}
            onDownload={download}
            previewUnavailableReason={
              publicDemo ? "公开演示仅展示产物登记摘要，原始文件与完整任务记录保留在本机工作台。" : undefined
            }
          />
        ) : task ? (
          <TaskSurface
            key={task.id}
            spatial={space && !publicDemo}
            entry={launch?.id === task.id ? launch.entry : null}
            startReplay={launch?.id === task.id && launch.review}
            connection={connection}
            api={api}
            onDetails={() => setSpace(false)}
            dispatchIssue={dispatchError?.taskId === task.id ? dispatchError.text : null}
            task={task}
            events={events}
            agents={agents}
            publicSnapshot={publicDemo}
            onRefresh={refreshSelected}
            onOpenArtifacts={() => setView("artifacts")}
            onDownload={publicDemo ? undefined : download}
            humanQuestions={
              !publicDemo && pending.length ? (
                <PageSection title="需要你确认" count={pending.length}>
                  {pending.map((question) => (
                    <Question
                      key={question.id}
                      question={question}
                      disabled={task.status !== "awaiting_human"}
                      onAnswer={async (answer) => {
                        const updated = await api.answer(task.id, question.id, answer);
                        if (selectedRef.current === task.id)
                          setTask((current) =>
                            current?.id === task.id && current.revision > updated.revision
                              ? current
                              : updated,
                          );
                        await refresh();
                      }}
                    />
                  ))}
                </PageSection>
              ) : null
            }
            dispatch={
              !publicDemo && (task.status === "queued" || task.dispatch) ? (
                <PageSection title="派发状态">
                  <p className="text-sm" role="status">
                    {dispatching.has(task.id) ? "正在登记派发…" : handoff.label}
                  </p>
                  {task.status !== "queued" ? (
                    <p className="mt-2 text-sm text-muted-foreground">{handoff.detail}</p>
                  ) : null}
                  {dispatchError?.taskId === task.id ? (
                    <p className="mt-2 text-sm text-destructive" role="alert">
                      {dispatchError.text}
                    </p>
                  ) : null}
                  {task.status === "queued" ? <DispatchObservation key={task.id} api={api} /> : null}
                </PageSection>
              ) : null
            }
            actions={
              publicDemo ? null : (
                <>
                  {" "}
                  <PageSection title="任务控制">
                    <div className="flex flex-wrap gap-2">
                      {task.status === "queued" ? (
                        <Button
                          size="sm"
                          disabled={
                            !handoff.canDispatch ||
                            dispatching.has(task.id) ||
                            (dispatchError?.taskId === task.id && dispatchError.unconfirmed)
                          }
                          onClick={() => void dispatchTask(task.id)}
                        >
                          {dispatching.has(task.id) ? "正在派发…" : "派发给 TRAE"}
                        </Button>
                      ) : null}
                      {task.status === "queued" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                claimPrompt(
                                  task.id,
                                  typeof __OPC_WORKSPACE__ === "string" ? __OPC_WORKSPACE__ : "当前 OPC 工程",
                                ),
                              );
                              setCopied(task.id);
                            } catch {
                              setError("未能复制领取指令，请确认浏览器允许复制后再试。");
                            }
                          }}
                        >
                          {copied === task.id ? "已复制领取指令" : "复制领取指令"}
                        </Button>
                      ) : null}
                      {[
                        "queued",
                        "planning",
                        "running",
                        "awaiting_human",
                        "pause_requested",
                        "paused",
                      ].includes(task.status) ? (
                        <>
                          {task.status !== "paused" && task.status !== "pause_requested" ? (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={mutating}
                              onClick={() => void control("pause")}
                            >
                              请求暂停
                            </Button>
                          ) : null}
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={mutating}
                            onClick={() => void control("cancel")}
                          >
                            请求取消
                          </Button>
                        </>
                      ) : null}
                      {["paused", "needs_attention"].includes(task.status) ? (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={mutating || (task.status === "needs_attention" && !ack)}
                          onClick={() => void control("resume")}
                        >
                          重新排队
                        </Button>
                      ) : null}
                      {["completed", "failed", "cancelled"].includes(task.status) ? (
                        <span className="text-sm text-muted-foreground">这项任务已结束。</span>
                      ) : null}
                    </div>
                    {task.status === "needs_attention" ? (
                      <label htmlFor="ack-inflight" className="mt-3 flex items-start gap-2 text-sm">
                        <Checkbox
                          id="ack-inflight"
                          checked={ack}
                          onCheckedChange={(value) => setAck(Boolean(value))}
                        />
                        我已核对在途工作，不会重复投递。
                      </label>
                    ) : null}
                    {["pause_requested", "cancel_requested"].includes(task.status) ? (
                      <p className="mt-3 text-xs text-muted-foreground">
                        请求已登记，等待协调者核对；这不表示外部进程已经停止。
                      </p>
                    ) : null}
                  </PageSection>
                </>
              )
            }
          />
        ) : (
          <section className="opc-empty-state">
            <h1>{selected ? "任务未能读取" : "选择一项任务"}</h1>
            <p>{selected ? "任务列表会保留，请重试读取。" : "从左侧选择任务，查看执行过程和分工。"}</p>
            {selected ? <Button onClick={refreshSelected}>重试读取</Button> : null}
          </section>
        )}
      </main>
    </div>
  );
}
