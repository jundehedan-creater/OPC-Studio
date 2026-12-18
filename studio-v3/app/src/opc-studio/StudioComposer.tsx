import { Connected, workerGuide } from "./teams";
import { useContext } from "react";
import { chosen, assignment } from "./teams";
import "./StudioComposer.css";
import { PromptArea } from "prompt-area";
import type { Segment } from "prompt-area/helpers";
import { useEffect, useId, useRef, useState } from "react";
import type { ComposerProps } from "@/components/channels/composer/composer";
import { toDraft } from "@/components/channels/composer/draft";
import { IconArrowUp, IconBrain, IconChevronDown, IconPlus } from "@/components/icons";
import {
  AGENTS,
  type Agent,
  type Config,
  configErrors,
  DEFAULTS,
  editConfig,
  effectiveConfig,
  type HumanMode,
  INITIAL_STATE,
  isOpcBot,
  LEVELS,
  type OpcBot,
  type OpcRunConfig,
  type Presets,
  snapshotConfig,
  stateFromSnapshot,
  type TaskScale,
} from "@/lib/opc/config";
import { readSavedDraft, savedDraftKey, writeSavedDraft } from "./drafts";

const SCALE: Record<TaskScale, string> = {
  auto: "自动判断",
  small: "小型",
  medium: "中型",
  large: "大型",
};
const HUMAN: Record<HumanMode, string> = {
  autonomous: "自主推进",
  on_request: "需要时确认",
  key_checkpoints: "关键节点确认",
};
const AGENT: Record<Agent, string> = {
  trae: "TRAE · 幕僚长（必选）",
  hermes: "Hermes · 本地负责人",
  grok_bot: "Grok Bot · 云端负责人",
  codex: "Codex · 本地执行者",
  claude_code: "Claude Code · CLI 适配器",
  opencode: "OpenCode · CLI 适配器",
  grok_build: "Grok Build · 尚未接入",
};
export type StudioComposerProps = ComposerProps & {
  bot?: OpcBot;
  bots?: readonly OpcBot[];
  presets?: Presets;
  initialConfig?: OpcRunConfig;
  exportOnly?: boolean;
};

/** Standalone task entry: the same immutable OPC contract, in the approved compact frame. */
export function StudioComposer({
  bot,
  bots,
  presets = DEFAULTS,
  initialConfig,
  exportOnly = false,
  ...props
}: StudioComposerProps) {
  const id = useId();
  const [key] = useState(() => (props.draftKey ? savedDraftKey(props.draftKey) : undefined));
  const [restored] = useState(() =>
    key && !props.initialValue && !props.initialFiles?.length ? readSavedDraft(key) : undefined,
  );
  const [segments, setSegments] = useState<Segment[]>(() =>
    props.initialValue ? [{ type: "text", text: props.initialValue }] : (restored?.segments ?? []),
  );
  const [state, setState] = useState(() => {
    const savedConfig = initialConfig ?? restored?.opc;
    return savedConfig ? stateFromSnapshot(savedConfig, presets) : INITIAL_STATE;
  });
  const [invalidRestored, setInvalidRestored] = useState(Boolean(!initialConfig && restored?.opcInvalid));
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(Boolean(restored?.opc || restored?.opcInvalid || initialConfig));
  const [advanced, setAdvanced] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [exportNotice, setExportNotice] = useState("");
  const lock = useRef(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const thinkRef = useRef<HTMLButtonElement>(null);
  const config = effectiveConfig(state, presets);
  const errors = configErrors(config);
  const target = bot ?? bots?.[0];
  const active = isOpcBot(target);
  const disabled = props.disabled || sending;
  const customized = Object.keys(state.overrides).length > 0;

  useEffect(() => {
    if (!key) return;
    const valid = configErrors(effectiveConfig(state, presets)).length === 0 && !invalidRestored;
    writeSavedDraft(key, {
      segments,
      savedAt: Date.now(),
      ...(active && valid ? { opc: snapshotConfig(state, presets) } : active ? { opcInvalid: true } : {}),
    });
  }, [key, segments, state, presets, invalidRestored, active]);

  useEffect(() => {
    if (!menu) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenu(false);
    };
    const menuKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        thinkRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", menuKeydown);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", menuKeydown);
    };
  }, [menu]);

  function edit<K extends keyof Config>(field: K, value: Config[K]) {
    setState((current) => editConfig(current, field, value));
    setAttempted(false);
  }
  const [team] = useState(chosen);
  const eligible = useContext(Connected);
  const [notice, report] = useState("");
  function applyTeam() {
    if (!team) return;
    const plan = assignment(team, config, eligible);
    setState((old) =>
      editConfig(
        editConfig(old, "execution_arrangement", plan.execution_arrangement),
        "allowed_agents",
        plan.allowed_agents,
      ),
    );
    setOpen(true);
    setAdvanced(true);
    setAttempted(false);
    report(
      "已应用 " +
        team.name +
        (plan.missing.length ? " · 仅保留在模板中：" + plan.missing.map((x) => x.name).join("、") : ""),
    );
  }
  useEffect(() => {
    if (team && sessionStorage.getItem("opc-v30:apply") === "yes") {
      sessionStorage.removeItem("opc-v30:apply");
      applyTeam();
    }
  }, []);
  async function send() {
    const draft = toDraft(segments);
    if (draft.isEmpty || props.disabled || lock.current || (props.pending && !props.onQueue)) return;
    if (active && (errors.length || invalidRestored)) {
      setAttempted(true);
      setOpen(true);
      return;
    }
    if (!exportOnly && config.allowed_agents.some((id) => !eligible.includes(id))) {
      setOpen(true);
      setAdvanced(true);
      setError("请先取消未接入成员，再提交任务。");
      return;
    }
    if (props.onSendHeld) {
      props.onSendHeld();
      return;
    }
    const textMembers = config.allowed_agents.some((id) => id === "claude_code" || id === "opencode");
    if (active && !exportOnly && textMembers && !config.allowed_agents.includes("hermes")) {
      setOpen(true);
      setAdvanced(true);
      setError("Claude Code 和 OpenCode 的文本工作单需要由 Hermes 派发，请同时选择 Hermes。");
      return;
    }
    const withGuide = active && textMembers && !config.execution_arrangement.includes(workerGuide)
      ? editConfig(state, "execution_arrangement", config.execution_arrangement + "\n" + workerGuide)
      : state;
    const configured = active ? { ...draft, agentId: target.id, opc: snapshotConfig(withGuide, presets) } : draft;
    if (exportOnly) {
      try {
        const blob = new Blob(
          [
            JSON.stringify(
              {
                format: "opc-execution-config",
                prompt: configured.text,
                ...configured.opc,
              },
              null,
              2,
            ),
          ],
          { type: "application/json;charset=utf-8" },
        );
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "opc-execution-config.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setExportNotice("已生成配置文件下载，目标与配置仅保存在当前浏览器，未启动 Agent。");
        setError("");
      } catch {
        setError("当前浏览器未能生成配置下载，请保留目标与安排后重试。");
      }
      return;
    }
    if (props.pending && props.onQueue) {
      props.onQueue(configured);
      setSegments([]);
      if (key) writeSavedDraft(key, undefined);
      return;
    }
    if (!props.onSubmit) return;
    lock.current = true;
    setSending(true);
    setError("");
    try {
      await props.onSubmit(configured);
      setSegments([]);
      if (key) writeSavedDraft(key, undefined);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "提交未完成，请保留目标后重试。");
    } finally {
      lock.current = false;
      setSending(false);
    }
  }
  return (
    <div className={`opc-studio-composer ${props.className ?? ""}`}>
      {team && (
        <div className="v-applied">
          <span>{notice || "已保存 · " + team.name}</span>
          <button type="button" onClick={applyTeam}>
            应用团队
          </button>
        </div>
      )}
      <form
        className="sc-frame"
        aria-busy={sending}
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        {active ? (
          <button
            type="button"
            className="sc-more"
            aria-label="更多设置"
            aria-expanded={open && advanced}
            aria-controls={`${id}-settings`}
            disabled={disabled}
            onClick={() => {
              setOpen(true);
              setAdvanced((value) => !value);
            }}
          >
            <IconPlus aria-hidden="true" />
          </button>
        ) : null}
        <PromptArea
          aria-label={props.label ?? "任务目标"}
          autoGrow
          minHeight={28}
          maxHeight={180}
          className={`sc-editor ${props.editorClassName ?? ""}`}
          value={segments}
          onChange={setSegments}
          onSubmit={() => void send()}
          submitOnEnter
          triggers={[]}
          disabled={disabled}
          placeholder={props.placeholder ?? "询问 OPC / Studio"}
        />
        <div className="sc-actions">
          {active ? (
            <div className="sc-think-wrap" ref={menuRef}>
              <button
                ref={thinkRef}
                type="button"
                className="sc-think"
                aria-label={`思考强度，当前 ${state.level}`}
                aria-expanded={menu}
                aria-controls={`${id}-levels`}
                disabled={disabled}
                onClick={() => setMenu((value) => !value)}
              >
                <IconBrain aria-hidden="true" />
                <span>思考</span>
                <IconChevronDown aria-hidden="true" />
              </button>
              {menu ? (
                <fieldset className="sc-levels" id={`${id}-levels`} aria-label="思考强度分类">
                  {LEVELS.map((level) => (
                    <button
                      type="button"
                      key={level}
                      aria-pressed={state.level === level}
                      onClick={() => {
                        setState((current) => ({ ...current, level }));
                        setMenu(false);
                        setOpen(true);
                        setAttempted(false);
                        thinkRef.current?.focus();
                      }}
                    >
                      <span>{level}</span>
                      {state.level === level ? <span aria-hidden="true">✓</span> : null}
                    </button>
                  ))}
                </fieldset>
              ) : null}
            </div>
          ) : (
            props.modelPicker
          )}
          <button
            type="submit"
            className="sc-send"
            aria-label={
              sending
                ? "正在提交…"
                : exportOnly
                  ? "导出执行配置"
                  : props.pending && props.onQueue
                    ? "加入队列"
                    : "提交并派发"
            }
            disabled={disabled || (props.pending && !props.onQueue) || toDraft(segments).isEmpty}
          >
            <IconArrowUp aria-hidden="true" />
          </button>
        </div>
      </form>
      {exportOnly ? (
        <p className="sc-demo-note">公开演示 · 点击箭头导出配置，不会启动 Agent 或发送任务。</p>
      ) : null}
      {exportNotice ? (
        <p className="sc-demo-note" role="status">
          {exportNotice}
        </p>
      ) : null}
      {active && open ? (
        <section className="sc-settings" id={`${id}-settings`} aria-label="可编辑的执行安排">
          <div className="sc-settings-head">
            <h2>执行安排</h2>
            <button type="button" disabled={disabled} onClick={() => setOpen(false)}>
              收起
            </button>
          </div>
          <div className="sc-scale">
            <label htmlFor={`${id}-scale`}>任务规模</label>
            <select
              id={`${id}-scale`}
              value={state.scale}
              disabled={disabled}
              onChange={(event) =>
                setState((current) => ({
                  ...current,
                  scale: event.target.value as TaskScale,
                }))
              }
            >
              {Object.entries(SCALE).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <span>思考强度 · {state.level}</span>
          </div>
          <p className="sc-hint">规模与思考强度独立，手改内容会在切档后保留。</p>
          {(
            [
              ["execution_arrangement", "分工"],
              ["focus", "投入重点"],
              ["human_checkpoints", "人工确认点"],
            ] as const
          ).map(([field, label]) => (
            <label key={field} className="sc-field">
              <span>{label}</span>
              <textarea
                value={config[field]}
                rows={2}
                maxLength={10000}
                disabled={disabled}
                onChange={(event) => edit(field, event.target.value)}
              />
            </label>
          ))}
          <div className="sc-settings-foot">
            <span>{customized ? "手动修改已保留" : "本档默认，可直接提交"}</span>
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                setState((current) => ({ ...current, overrides: {} }));
                setInvalidRestored(false);
                setAttempted(false);
              }}
            >
              恢复本档默认值
            </button>
            <button
              type="button"
              aria-expanded={advanced}
              aria-controls={`${id}-advanced`}
              disabled={disabled}
              onClick={() => setAdvanced((value) => !value)}
            >
              高级配置
              <IconChevronDown aria-hidden="true" />
            </button>
          </div>
          {advanced ? (
            <div className="sc-advanced" id={`${id}-advanced`}>
              <fieldset>
                <legend>允许的 Agent</legend>
                <div className="sc-agent-list">
                  {AGENTS.map((agent) => (
                    <label key={agent}>
                      <input
                        type="checkbox"
                        checked={config.allowed_agents.includes(agent)}
                        disabled={
                          agent === "trae" ||
                          disabled ||
                          (!exportOnly && !eligible.includes(agent) && !config.allowed_agents.includes(agent))
                        }
                        onChange={(event) =>
                          edit(
                            "allowed_agents",
                            event.target.checked
                              ? [...config.allowed_agents, agent]
                              : config.allowed_agents.filter((value) => value !== agent),
                          )
                        }
                      />
                      <span>
                        {AGENT[agent]}
                        {!exportOnly && !eligible.includes(agent) ? " · 未启用" : ""}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="sc-hint">允许参与不表示已连接或正在运行。</p>
              </fieldset>
              <div className="sc-budget">
                {(
                  [
                    ["max_parallel", "并发上限", 1, 16],
                    ["max_work_orders", "工作单上限", 1, 200],
                    ["max_rework_rounds", "返工轮数上限", 0, 10],
                  ] as const
                ).map(([field, label, min, max]) => (
                  <label key={field} className="sc-field">
                    <span>{label}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={min}
                      max={max}
                      step={1}
                      value={config[field]}
                      disabled={disabled}
                      onChange={(event) => edit(field, event.target.value)}
                    />
                    <span className="sc-hint">
                      {min}–{max}
                    </span>
                  </label>
                ))}
              </div>
              <label className="sc-field">
                <span>人工介入方式</span>
                <select
                  value={config.human_mode}
                  disabled={disabled}
                  onChange={(event) => edit("human_mode", event.target.value as HumanMode)}
                >
                  {Object.entries(HUMAN).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : null}
        </section>
      ) : null}
      {invalidRestored ? (
        <p className="sc-error" role="alert">
          草稿的思考配置无法恢复。请按“恢复本档默认值”后再发送。
        </p>
      ) : null}
      {attempted && errors.length ? (
        <div className="sc-error" role="alert">
          <p>请检查配置：</p>
          <ul>
            {errors.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {error ? (
        <p className="sc-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
