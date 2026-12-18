import { useMemo, useState } from "react";
import {
  Composer,
  type ComposerProps,
} from "@/components/channels/composer/composer";
import {
  readSavedDraft,
  savedDraftKey,
} from "@/components/channels/composer/saved-draft";
import { IconChevronDown } from "@/components/icons";
import { PageCard } from "@/components/layout/page-parts";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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
  type Level,
  type OpcBot,
  type OpcRunConfig,
  type Presets,
  snapshotConfig,
  stateFromSnapshot,
  type TaskScale,
} from "@/lib/opc/config";

const SCALE_LABELS: Record<TaskScale, string> = {
  auto: "自动判断",
  small: "小型",
  medium: "中型",
  large: "大型",
};
const HUMAN_LABELS: Record<HumanMode, string> = {
  autonomous: "自主推进",
  on_request: "需要时确认",
  key_checkpoints: "关键节点确认",
};
const AGENT_LABELS: Record<Agent, string> = {
  trae: "TRAE · 幕僚长（必选）",
  hermes: "Hermes · 本地负责人",
  grok_bot: "Grok Bot · 云端负责人",
  codex: "Codex · 本地执行者",
  claude_code: "Claude Code · 尚未接入",
  opencode: "OpenCode · 尚未接入",
  grok_build: "Grok Build · 尚未接入",
};

/** The approved configuration layout, shared by production and the isolated review scene. */
export function OpcThinkingComposer({
  bot,
  bots,
  presets = DEFAULTS,
  initialConfig,
  ...props
}: ComposerProps & {
  bot?: OpcBot;
  bots?: readonly OpcBot[];
  presets?: Presets;
  initialConfig?: OpcRunConfig;
}) {
  const [restored] = useState(() => {
    if (!props.draftKey || props.initialValue || props.initialFiles?.length)
      return undefined;
    const key = savedDraftKey(props.draftKey);
    return key ? readSavedDraft(key) : undefined;
  });
  const [state, setState] = useState(() => {
    const config = initialConfig ?? restored?.opc;
    return config ? stateFromSnapshot(config, presets) : INITIAL_STATE;
  });
  const [invalidRestored, setInvalidRestored] = useState(
    Boolean(restored?.opcInvalid),
  );
  const [open, setOpen] = useState(true);
  const [advanced, setAdvanced] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [recipient, setRecipient] = useState<string | null>(null);
  const target =
    bots && recipient ? bots.find((one) => one.id === recipient) : bot;
  const config = effectiveConfig(state, presets);
  const errors = configErrors(config);
  const customized = Object.keys(state.overrides).length > 0;
  const edit = <K extends keyof Config>(key: K, value: Config[K]) => {
    setState((current) => editConfig(current, key, value));
    setAttempted(false);
  };
  const configured = (draft: import("./composer/draft").ComposerDraft) => {
    const actual =
      bots && draft.agentId
        ? bots.find((one) => one.id === draft.agentId)
        : bot;
    return isOpcBot(actual)
      ? {
          ...draft,
          // Home must honour the visible TRAE recipient instead of routing the goal elsewhere.
          agentId: actual.id,
          opc: snapshotConfig(state, presets),
        }
      : draft;
  };
  const active = isOpcBot(target);
  const persistedConfig = useMemo(() => {
    return configErrors(effectiveConfig(state, presets)).length === 0 &&
      !invalidRestored
      ? snapshotConfig(state, presets)
      : restored?.opc;
  }, [state, presets, restored, invalidRestored]);
  return (
    <div className={`flex min-w-0 flex-col gap-3 ${props.className ?? ""}`}>
      <Collapsible
        open={active && open}
        onOpenChange={setOpen}
        className="flex flex-col gap-3"
      >
        <CollapsibleContent id="thinking-settings" className="min-w-0">
          <PageCard>
            <FieldGroup className="gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="thinking-level">思考强度</FieldLabel>
                  <Select
                    value={state.level}
                    onValueChange={(value) => {
                      if (!value) return;
                      setState((current) => ({
                        ...current,
                        level: value as Level,
                      }));
                      setAttempted(false);
                    }}
                  >
                    <SelectTrigger id="thinking-level" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="task-scale">任务规模</FieldLabel>
                  <Select
                    value={state.scale}
                    onValueChange={(value) => {
                      if (!value) return;
                      setState((current) => ({
                        ...current,
                        scale: value as TaskScale,
                      }));
                      setAttempted(false);
                    }}
                  >
                    <SelectTrigger id="task-scale" className="w-full">
                      <SelectValue>{SCALE_LABELS[state.scale]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(SCALE_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <p className="text-xs text-muted-foreground">
                规模与思考强度独立。可以直接使用默认安排；手改的字段会在切档后保留。
              </p>
              {(
                [
                  ["execution_arrangement", "执行安排"],
                  ["focus", "投入重点"],
                  ["human_checkpoints", "人工确认点"],
                ] as const
              ).map(([key, label]) => (
                <Field key={key}>
                  <FieldLabel htmlFor={key}>
                    {label}
                    {key in state.overrides ? (
                      <span className="text-xs font-normal text-muted-foreground">
                        已自定义
                      </span>
                    ) : null}
                  </FieldLabel>
                  <Textarea
                    id={key}
                    rows={2}
                    maxLength={10_000}
                    value={config[key]}
                    onChange={(event) => edit(key, event.target.value)}
                  />
                </Field>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs text-muted-foreground"
                  aria-live="polite"
                >
                  {customized
                    ? "已自定义 · 切档保留手改字段"
                    : "当前使用本档默认值"}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={!customized && !invalidRestored}
                  onClick={() => {
                    setInvalidRestored(false);
                    setState((current) => ({
                      ...current,
                      overrides: {},
                    }));
                    setAttempted(false);
                  }}
                >
                  恢复本档默认值
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                恢复会重置三项安排、允许的
                Agent、预算和人工介入方式；任务规模保持不变。
              </p>

              <Collapsible open={advanced} onOpenChange={setAdvanced}>
                <CollapsibleTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="justify-start"
                    />
                  }
                >
                  <IconChevronDown
                    className={advanced ? "size-4 rotate-180" : "size-4"}
                  />
                  高级配置
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-4">
                  <FieldGroup className="gap-4">
                    <FieldSet>
                      <FieldLegend variant="label">允许的 Agent</FieldLegend>
                      <FieldDescription>
                        可选范围不代表已经接入或正在运行；当前未检查可用性。
                      </FieldDescription>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {AGENTS.map((agent) => (
                          <Field key={agent} orientation="horizontal">
                            <Checkbox
                              id={`agent-${agent}`}
                              disabled={agent === "trae"}
                              checked={config.allowed_agents.includes(agent)}
                              onCheckedChange={(checked) =>
                                edit(
                                  "allowed_agents",
                                  checked
                                    ? [...config.allowed_agents, agent]
                                    : config.allowed_agents.filter(
                                        (id) => id !== agent,
                                      ),
                                )
                              }
                            />
                            <FieldLabel
                              htmlFor={`agent-${agent}`}
                              className="font-normal"
                            >
                              {AGENT_LABELS[agent]}
                            </FieldLabel>
                          </Field>
                        ))}
                      </div>
                    </FieldSet>
                    <div className="text-xs text-muted-foreground">
                      <p>TRAE 统筹两条分工线：</p>
                      <ul className="mt-1 list-disc space-y-1 pl-4">
                        <li>Hermes（本地）→ Codex / Claude Code / OpenCode</li>
                        <li>Grok Bot（云端）→ Grok Build</li>
                      </ul>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {(
                        [
                          ["max_parallel", "并发上限", 1, 16],
                          ["max_work_orders", "工作单上限", 1, 200],
                          ["max_rework_rounds", "返工轮数上限", 0, 10],
                        ] as const
                      ).map(([key, label, min, max]) => (
                        <Field key={key}>
                          <FieldLabel htmlFor={key}>{label}</FieldLabel>
                          <Input
                            id={key}
                            inputMode="numeric"
                            type="number"
                            min={min}
                            max={max}
                            step={1}
                            value={config[key]}
                            aria-describedby={`${key}-hint`}
                            aria-invalid={
                              !/^\d+$/.test(config[key]) ||
                              Number(config[key]) < min ||
                              Number(config[key]) > max
                            }
                            onChange={(event) => edit(key, event.target.value)}
                          />
                          <FieldDescription id={`${key}-hint`}>
                            {min}–{max}，
                            {key in state.overrides ? "已自定义" : "本档默认"}
                          </FieldDescription>
                        </Field>
                      ))}
                    </div>
                    <Field>
                      <FieldLabel htmlFor="human-mode">人工介入方式</FieldLabel>
                      <Select
                        value={config.human_mode}
                        onValueChange={(value) =>
                          value && edit("human_mode", value as HumanMode)
                        }
                      >
                        <SelectTrigger id="human-mode" className="w-full">
                          <SelectValue>
                            {HUMAN_LABELS[config.human_mode]}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(HUMAN_LABELS).map(
                            ([value, label]) => (
                              <SelectItem key={value} value={value}>
                                {label}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                      <FieldDescription>
                        具体确认事项由上面的“人工确认点”补充。
                      </FieldDescription>
                    </Field>
                  </FieldGroup>
                </CollapsibleContent>
              </Collapsible>
            </FieldGroup>
          </PageCard>
        </CollapsibleContent>
        {active ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>本次任务交给 TRAE</span>
            <span>任务规模 · {SCALE_LABELS[state.scale]}</span>
          </div>
        ) : null}
        <Composer
          {...props}
          opcConfig={active ? persistedConfig : undefined}
          opcInvalid={active && invalidRestored}
          onDraftAgentChange={setRecipient}
          onSendHeld={
            active && (errors.length || invalidRestored)
              ? () => setAttempted(true)
              : props.onSendHeld
          }
          onSubmit={
            props.onSubmit
              ? (draft) => props.onSubmit?.(configured(draft))
              : undefined
          }
          onQueue={
            props.onQueue
              ? (draft) => props.onQueue?.(configured(draft))
              : undefined
          }
          modelPicker={
            active ? (
              <CollapsibleTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="min-w-0"
                  />
                }
              >
                思考强度 · {state.level}
                {customized ? " · 已自定义" : ""}
                <IconChevronDown
                  className={open ? "size-4 rotate-180" : "size-4"}
                />
              </CollapsibleTrigger>
            ) : (
              props.modelPicker
            )
          }
        />
      </Collapsible>
      {active && invalidRestored ? (
        <p role="alert" className="text-sm">
          草稿的思考配置无法恢复。请按“恢复本档默认值”后再发送。
        </p>
      ) : active && restored?.opc ? (
        <p role="status" className="text-xs text-muted-foreground">
          已恢复草稿的思考配置。
        </p>
      ) : null}
      {active && attempted && errors.length > 0 ? (
        <div role="alert" className="text-sm">
          <p>请检查配置：</p>
          <ul className="mt-1 list-disc pl-4">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
