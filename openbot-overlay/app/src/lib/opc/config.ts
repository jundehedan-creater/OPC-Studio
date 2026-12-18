// Non-secret preset snapshot of opc_workbench/presets.py, verified 2026-12-04.
// Callers may inject an updated preset set without adding credentials to the browser.
export const PRESET_VERSION = "opc-presets-2026-12-04";
export const LEVELS = ["low", "medium", "high", "max", "ultra"] as const;
export type Level = (typeof LEVELS)[number];
export type TaskScale = "auto" | "small" | "medium" | "large";
export const AGENTS = [
  "trae",
  "hermes",
  "grok_bot",
  "codex",
  "claude_code",
  "opencode",
  "grok_build",
] as const;
export type Agent = (typeof AGENTS)[number];
export type HumanMode = "autonomous" | "on_request" | "key_checkpoints";
export type Config = {
  execution_arrangement: string;
  focus: string;
  human_checkpoints: string;
  allowed_agents: Agent[];
  max_parallel: string;
  max_work_orders: string;
  max_rework_rounds: string;
  human_mode: HumanMode;
};
export type ReviewState = {
  level: Level;
  scale: TaskScale;
  overrides: Partial<Config>;
};

const DEFAULT_AGENTS: Agent[] = ["trae", "hermes", "grok_bot", "codex"];
export const DEFAULTS: Record<Level, Config> = {
  low: {
    execution_arrangement:
      "TRAE 优先独立完成；仅在用户允许的范围内委派必要工作。",
    focus: "直接解决当前目标，完成必要检查；大型任务优先收缩首轮交付范围。",
    human_checkpoints: "仅在目标不清、发生阻塞或超出约定范围时请求用户判断。",
    allowed_agents: ["trae"],
    max_parallel: "1",
    max_work_orders: "4",
    max_rework_rounds: "0",
    human_mode: "on_request",
  },
  medium: {
    execution_arrangement: "TRAE 组织简短规划，按需委派专业工作并整合交付。",
    focus: "检查主要要求、来源与可用性，针对关键缺口作必要修订。",
    human_checkpoints: "目标不清、范围变化或存在关键分歧时请求用户判断。",
    allowed_agents: DEFAULT_AGENTS,
    max_parallel: "2",
    max_work_orders: "8",
    max_rework_rounds: "1",
    human_mode: "on_request",
  },
  high: {
    execution_arrangement: "TRAE 明确拆解任务，按需要安排独立复核。",
    focus: "验证关键事实与功能，将发现的问题带证据退回修改。",
    human_checkpoints: "关键方向发生变化时确认；其余步骤按已约定目标推进。",
    allowed_agents: DEFAULT_AGENTS,
    max_parallel: "3",
    max_work_orders: "16",
    max_rework_rounds: "2",
    human_mode: "on_request",
  },
  max: {
    execution_arrangement:
      "TRAE 组织方案比较与阶段验收，集中资源解决薄弱环节。",
    focus: "比较有意义的替代方案，检查分歧，保留决策和验证依据。",
    human_checkpoints: "关键方案选择与最终定稿前请用户确认。",
    allowed_agents: DEFAULT_AGENTS,
    max_parallel: "4",
    max_work_orders: "24",
    max_rework_rounds: "3",
    human_mode: "key_checkpoints",
  },
  ultra: {
    execution_arrangement:
      "TRAE 澄清定位、制定评价标准并整合终稿；按需安排专项 Agent 独立审阅。",
    focus: "深入检查关键主张，比较替代方案，核对事实依据并验证交付质量。",
    human_checkpoints:
      "确认目标受众和关键主张后再定稿；具体确认点可由用户修改。",
    allowed_agents: DEFAULT_AGENTS,
    max_parallel: "4",
    max_work_orders: "32",
    max_rework_rounds: "4",
    human_mode: "key_checkpoints",
  },
};

export const INITIAL_STATE: ReviewState = {
  level: "high",
  scale: "auto",
  overrides: {},
};
export type Presets = Readonly<Record<Level, Config>>;
export function effectiveConfig(
  state: ReviewState,
  presets: Presets = DEFAULTS,
): Config {
  const config = { ...presets[state.level], ...state.overrides };
  return { ...config, allowed_agents: [...config.allowed_agents] };
}
// Dirty fields stay explicit across levels, even when someone typed the old default back in.
export function editConfig<K extends keyof Config>(
  state: ReviewState,
  field: K,
  value: Config[K],
): ReviewState {
  return { ...state, overrides: { ...state.overrides, [field]: value } };
}
export function configErrors(config: Config): string[] {
  const errors: string[] = [];
  for (const [key, label, min, max] of [
    ["max_parallel", "并发上限", 1, 16],
    ["max_work_orders", "工作单上限", 1, 200],
    ["max_rework_rounds", "返工轮数上限", 0, 10],
  ] as const) {
    const value = config[key].trim();
    if (!/^\d+$/.test(value) || Number(value) < min || Number(value) > max)
      errors.push(`${label}须为 ${min}–${max} 的整数。`);
  }
  for (const [key, label] of [
    ["execution_arrangement", "执行安排"],
    ["focus", "投入重点"],
    ["human_checkpoints", "人工确认点"],
  ] as const) {
    if (config[key].length > 10_000) errors.push(`${label}最多 10,000 字符。`);
  }
  if (!config.allowed_agents.includes("trae"))
    errors.push("允许的 Agent 必须包含 TRAE。");
  return errors;
}

/** Only this project's remote AG-UI Bot offers orchestration settings. */
export type OpcBot = {
  id: string;
  endpoint: string | null;
  runsOnOpenBotModel: boolean;
};
export function isOpcBot(bot: OpcBot | undefined): bot is OpcBot {
  if (!bot || bot.runsOnOpenBotModel || !bot.endpoint) return false;
  try {
    const url = new URL(bot.endpoint);
    return (
      url.protocol === "http:" &&
      url.hostname === "127.0.0.1" &&
      ["8787", "8788"].includes(url.port) &&
      ["/ag-ui", "/ag-ui/"].includes(url.pathname) &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

export type OpcRunConfig = Readonly<{
  thinking_level: Level;
  task_scale: TaskScale;
  overrides: Readonly<{
    execution_arrangement: string;
    focus: string;
    human_checkpoints: string;
    allowed_agents: readonly Agent[];
    human_mode: HumanMode;
    budget: Readonly<{
      max_parallel: number;
      max_work_orders: number;
      max_rework_rounds: number;
    }>;
  }>;
}>;

/** Detach every mutable collection before handing a draft to a queue or an async start. */
export function cloneOpc(config: OpcRunConfig): OpcRunConfig {
  return Object.freeze({
    ...config,
    overrides: Object.freeze({
      ...config.overrides,
      allowed_agents: Object.freeze([...config.overrides.allowed_agents]),
      budget: Object.freeze({ ...config.overrides.budget }),
    }),
  });
}

/** Include all displayed values, so the server runs the configuration the person read. */
export function snapshotConfig(
  state: ReviewState,
  presets: Presets = DEFAULTS,
): OpcRunConfig {
  const config = effectiveConfig(state, presets);
  const errors = configErrors(config);
  if (errors.length) throw new Error(errors.join(" "));
  return cloneOpc({
    thinking_level: state.level,
    task_scale: state.scale,
    overrides: {
      execution_arrangement: config.execution_arrangement,
      focus: config.focus,
      human_checkpoints: config.human_checkpoints,
      allowed_agents: config.allowed_agents,
      human_mode: config.human_mode,
      budget: {
        max_parallel: Number(config.max_parallel),
        max_work_orders: Number(config.max_work_orders),
        max_rework_rounds: Number(config.max_rework_rounds),
      },
    },
  });
}

/** Pass per-run properties to the SDK; it merges the provider's time zone and other properties. */
export function opcRunOptions(
  bot: OpcBot | undefined,
  opc: OpcRunConfig | undefined,
) {
  return isOpcBot(bot) && opc ? { forwardedProps: { opc: cloneOpc(opc) } } : {};
}

/** Read only the non-secret wire fields from local storage. Invalid data never becomes a run. */
export function parseOpcConfig(value: unknown): OpcRunConfig | undefined {
  if (!value || typeof value !== "object") return undefined;
  const data = value as Record<string, unknown>;
  if (
    !LEVELS.includes(data.thinking_level as Level) ||
    !["auto", "small", "medium", "large"].includes(data.task_scale as string) ||
    !data.overrides ||
    typeof data.overrides !== "object"
  )
    return undefined;
  const input = data.overrides as Record<string, unknown>;
  if (
    !["execution_arrangement", "focus", "human_checkpoints"].every(
      (key) =>
        typeof input[key] === "string" &&
        (input[key] as string).length <= 10_000,
    ) ||
    !["autonomous", "on_request", "key_checkpoints"].includes(
      input.human_mode as string,
    ) ||
    !Array.isArray(input.allowed_agents) ||
    !input.allowed_agents.includes("trae") ||
    !input.allowed_agents.every((id) => AGENTS.includes(id)) ||
    new Set(input.allowed_agents).size !== input.allowed_agents.length ||
    !input.budget ||
    typeof input.budget !== "object"
  )
    return undefined;
  const budget = input.budget as Record<string, unknown>;
  if (
    ![
      ["max_parallel", 1, 16],
      ["max_work_orders", 1, 200],
      ["max_rework_rounds", 0, 10],
    ].every(
      ([key, min, max]) =>
        typeof budget[key as string] === "number" &&
        Number.isInteger(budget[key as string]) &&
        Number(budget[key as string]) >= Number(min) &&
        Number(budget[key as string]) <= Number(max),
    )
  )
    return undefined;
  return cloneOpc({
    thinking_level: data.thinking_level as Level,
    task_scale: data.task_scale as TaskScale,
    overrides: {
      execution_arrangement: input.execution_arrangement as string,
      focus: input.focus as string,
      human_checkpoints: input.human_checkpoints as string,
      human_mode: input.human_mode as HumanMode,
      allowed_agents: input.allowed_agents as Agent[],
      budget: {
        max_parallel: budget.max_parallel as number,
        max_work_orders: budget.max_work_orders as number,
        max_rework_rounds: budget.max_rework_rounds as number,
      },
    },
  });
}

/** Restore exactly what was sent, retaining as overrides anything unlike today's defaults. */
export function stateFromSnapshot(
  snapshot: OpcRunConfig,
  presets: Presets = DEFAULTS,
): ReviewState {
  const values: Config = {
    ...snapshot.overrides,
    allowed_agents: [...snapshot.overrides.allowed_agents],
    max_parallel: String(snapshot.overrides.budget.max_parallel),
    max_work_orders: String(snapshot.overrides.budget.max_work_orders),
    max_rework_rounds: String(snapshot.overrides.budget.max_rework_rounds),
  };
  const overrides = Object.fromEntries(
    Object.entries(values).filter(
      ([key, value]) =>
        key !== "budget" &&
        JSON.stringify(value) !==
          JSON.stringify(presets[snapshot.thinking_level][key as keyof Config]),
    ),
  ) as Partial<Config>;
  return {
    level: snapshot.thinking_level,
    scale: snapshot.task_scale,
    overrides,
  };
}
