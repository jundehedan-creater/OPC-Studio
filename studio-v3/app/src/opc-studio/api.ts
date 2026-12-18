import {
  type Config,
  LEVELS,
  type Level,
  type OpcRunConfig,
  type Presets,
  parseOpcConfig,
} from "@/lib/opc/config";
export type TaskStatus =
  | "queued"
  | "planning"
  | "running"
  | "awaiting_human"
  | "pause_requested"
  | "paused"
  | "cancel_requested"
  | "cancelled"
  | "needs_attention"
  | "completed"
  | "failed";
export type AgentInfo = {
  id: string;
  name: string;
  role: string;
  parent: string | null;
  integration: string;
  availability: string;
};
export type TaskItem = {
  id: string;
  title: string;
  status: TaskStatus;
  thinking_level: Level;
  created_at: string;
  updated_at: string;
  revision: number;
};
export type WorkOrder = {
  id: string;
  agent_id: string;
  title: string;
  instructions: string;
  depends_on: string[];
  parent_id: string | null;
  rework_of: string | null;
  rework_reason: string;
  status: string;
  result: null | {
    status: string;
    summary: string;
    evidence: string[];
    external_ref: Record<string, string>;
  };
  created_at: string;
  updated_at: string;
};
export type HumanQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: string | { status: string } | null;
  created_at: string;
  answered_at: string | null;
};
export type Artifact = {
  id: string;
  title: string;
  relative_path: string;
  sha256: string;
  size: number;
};
export type TaskDispatch = {
  id: string;
  task_id: string;
  state:
    | "requested"
    | "reserved"
    | "sending"
    | "submitted"
    | "acknowledged"
    | "unknown"
    | "blocked"
    | (string & {});
  created_at: string;
  updated_at: string;
  session_id?: string | null;
  reason_code?: string | null;
  attempt_id?: string | null;
};
export type Task = TaskItem & {
  prompt: string;
  task_scale: string;
  overrides: Record<string, unknown>;
  config: OpcRunConfig["overrides"];
  coordinator: string | null;
  summary: string | null;
  checks: { name: string; passed: boolean }[] | null;
  work_orders: WorkOrder[];
  questions: HumanQuestion[];
  artifacts: Artifact[];
  event_cursor: number;
  dispatch?: TaskDispatch | null;
};
export type TaskEvent = {
  seq: number;
  task_id: string;
  kind: string;
  source: string;
  data: Record<string, unknown>;
  created_at: string;
};
export class StudioError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(status === 401 ? "请从本机启动入口打开" : message);
  }
}
export type CreateTask = { title: string; prompt: string } & OpcRunConfig;
export type ConnectionState = "connecting" | "live" | "reconnecting";
export type CoordinatorStatus = {
  source: "backend_observed";
  automatic_wakeup: false;
  last_queue_check_age_seconds: number | null;
  last_check_mode: null | "queue" | "targeted";
  last_check_age_seconds: number | null;
};
export type DispatchBridgeStatus = {
  source: "backend_observed";
  bridge: {
    connected: boolean;
    ready: boolean;
    reported_ready: boolean;
    reason_code: string | null;
    last_seen_age_seconds: number | null;
  };
  pending_count: number;
  unresolved_dispatch: TaskDispatch | null;
};
export type Transport = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>;
export function createApi(
  fetcher: Transport = (...args) => globalThis.fetch(...args),
  timeoutMs = 20000,
) {
  async function request(path: string, init: RequestInit = {}) {
    let response: Response;
    try {
      response = await fetcher(path, {
        ...init,
        credentials: "same-origin",
        signal: init.signal ?? AbortSignal.timeout(timeoutMs),
        headers: { Accept: "application/json", ...init.headers },
      });
    } catch (error) {
      if (init.signal?.aborted) throw error;
      throw new StudioError(0, "连接中断，请保留当前目标后重试。");
    }
    if (!response.ok) {
      let message = "请求未完成，请重试。";
      try {
        const data = await response.json();
        message = data.error?.message ?? message;
      } catch {}
      throw new StudioError(response.status, message);
    }
    return response;
  }
  const json = async <T>(path: string, init?: RequestInit): Promise<T> =>
    (await request(path, init)).json();
  const post = (body: unknown): RequestInit => ({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return {
    coordinatorStatus: () => json<CoordinatorStatus>("/v1/coordinator/status"),
    dispatchStatus: () => json<DispatchBridgeStatus>("/v1/dispatch/status"),
    presets: () =>
      json<{ presets: Record<Level, { defaults: OpcRunConfig["overrides"] }> }>(
        "/v1/presets",
      ),
    agents: () => json<{ agents: AgentInfo[]; note: string }>("/v1/agents"),
    tasks: () => json<{ tasks: TaskItem[] }>("/v1/tasks"),
    task: (id: string) => json<Task>(`/v1/tasks/${encodeURIComponent(id)}`),
    events: (after = 0, id?: string) =>
      json<{ events: TaskEvent[]; cursor: number }>(
        `/v1/events?after=${after}${id ? `&task_id=${encodeURIComponent(id)}` : ""}`,
      ),
    create: (input: CreateTask, key: string) =>
      json<Task>("/v1/tasks", {
        ...post(input),
        headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      }),
    dispatch: (id: string) =>
      json<{ dispatch: TaskDispatch; deduplicated: boolean }>(
        `/v1/tasks/${encodeURIComponent(id)}/dispatch`,
        post({}),
      ),
    answer: async (id: string, q: string, answer: string) => {
      await json(
        `/v1/tasks/${encodeURIComponent(id)}/human/${encodeURIComponent(q)}/answer`,
        post({ answer }),
      );
      return json<Task>(`/v1/tasks/${encodeURIComponent(id)}`);
    },
    control: (
      id: string,
      action: "pause" | "resume" | "cancel",
      acknowledge_inflight = false,
    ) =>
      json<Task>(
        `/v1/tasks/${encodeURIComponent(id)}/control`,
        post({ action, acknowledge_inflight }),
      ),
    artifact: async (id: string) => {
      const response = await request(
        `/v1/artifacts/${encodeURIComponent(id)}`,
        { headers: { Accept: "application/octet-stream" } },
      );
      return {
        blob: await response.blob(),
        sha256: response.headers.get("X-Artifact-SHA256"),
      };
    },
    async watch(options: {
      after?: number;
      signal: AbortSignal;
      onEvent: (event: TaskEvent) => void;
      onState: (state: ConnectionState) => void;
      retryMs?: number;
    }) {
      let after = options.after ?? 0;
      while (!options.signal.aborted) {
        options.onState(after ? "reconnecting" : "connecting");
        try {
          const response = await request(`/v1/events?after=${after}`, {
            signal: options.signal,
            headers: { Accept: "text/event-stream" },
          });
          if (
            !response.headers
              .get("Content-Type")
              ?.includes("text/event-stream") ||
            !response.body
          )
            throw new StudioError(502, "事件连接未就绪。");
          options.onState("live");
          for await (const event of readEvents(response.body)) {
            if (options.signal.aborted) return;
            if (event.seq <= after) continue;
            options.onEvent(event);
            after = event.seq;
          }
        } catch (error) {
          if (options.signal.aborted) return;
          if (error instanceof StudioError && error.status === 401) throw error;
        }
        options.onState("reconnecting");
        await new Promise<void>((resolve) => {
          const finish = () => {
            clearTimeout(timer);
            options.signal.removeEventListener("abort", finish);
            resolve();
          };
          const timer = setTimeout(finish, options.retryMs ?? 1200);
          options.signal.addEventListener("abort", finish, { once: true });
          if (options.signal.aborted) finish();
        });
      }
    },
  };
}
export type StudioApi = ReturnType<typeof createApi>;
export async function* readEvents(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<TaskEvent> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let boundary = buffer.search(/\r?\n\r?\n/);
      while (boundary >= 0) {
        const block = buffer.slice(0, boundary);
        const separator =
          buffer.slice(boundary).match(/^\r?\n\r?\n/)?.[0] ?? "\n\n";
        buffer = buffer.slice(boundary + separator.length);
        const data = block
          .split(/\r?\n/)
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).trimStart())
          .join("\n");
        boundary = buffer.search(/\r?\n\r?\n/);
        if (!data) continue;
        const event = JSON.parse(data) as TaskEvent;
        if (
          !Number.isSafeInteger(event.seq) ||
          event.seq < 1 ||
          typeof event.task_id !== "string" ||
          typeof event.kind !== "string"
        )
          throw new StudioError(502, "事件格式无法读取。");
        yield event;
      }
    }
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}
export function uiPresets(response: {
  presets: Record<Level, { defaults: OpcRunConfig["overrides"] }>;
}): Presets {
  return Object.fromEntries(
    LEVELS.map((level) => {
      const config = parseOpcConfig({
        thinking_level: level,
        task_scale: "auto",
        overrides: response.presets[level]?.defaults,
      });
      if (!config)
        throw new StudioError(502, "思考强度预设无法读取，请稍后重试。");
      const { budget, ...other } = config.overrides;
      const value: Config = {
        ...other,
        allowed_agents: [...other.allowed_agents],
        max_parallel: String(budget.max_parallel),
        max_work_orders: String(budget.max_work_orders),
        max_rework_rounds: String(budget.max_rework_rounds),
      };
      return [level, value];
    }),
  ) as Presets;
}
