import { PromptArea } from "prompt-area";
import type { Segment } from "prompt-area/helpers";
import { useEffect, useRef, useState } from "react";
import type { ComposerProps } from "@/components/channels/composer/composer";
import { toDraft } from "@/components/channels/composer/draft";
import { MESSAGE_BOX_FRAME } from "@/components/channels/composer/frame";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { readSavedDraft, savedDraftKey, writeSavedDraft } from "./drafts";

export type { ComposerProps } from "@/components/channels/composer/composer";
/** Text-only standalone transport for the approved Composer slot and message-box frame. */
export function Composer(props: ComposerProps) {
  const [key] = useState(() =>
    props.draftKey ? savedDraftKey(props.draftKey) : undefined,
  );
  const [value, setValue] = useState<Segment[]>(() =>
    props.initialValue
      ? [{ type: "text", text: props.initialValue }]
      : key
        ? (readSavedDraft(key)?.segments ?? [])
        : [],
  );
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  useEffect(() => {
    if (key)
      writeSavedDraft(key, {
        segments: value,
        savedAt: Date.now(),
        ...(props.opcConfig
          ? { opc: props.opcConfig }
          : props.opcInvalid
            ? { opcInvalid: true }
            : {}),
      });
  }, [key, value, props.opcConfig, props.opcInvalid]);
  const send = async () => {
    const draft = toDraft(value);
    if (draft.isEmpty || props.disabled || props.pending || lock.current)
      return;
    if (props.onSendHeld) {
      props.onSendHeld();
      return;
    }
    if (!props.onSubmit) return;
    lock.current = true;
    setSending(true);
    setError("");
    try {
      await props.onSubmit(draft);
      setValue([]);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "提交未完成，请重试。",
      );
    } finally {
      lock.current = false;
      setSending(false);
    }
  };
  return (
    <div className={props.className}>
      <form
        className={cn(MESSAGE_BOX_FRAME, "p-3")}
        data-slot="composer"
        data-typing={value.length ? "" : undefined}
        aria-busy={sending}
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        <PromptArea
          aria-label={props.label ?? "任务目标"}
          autoGrow
          className="min-h-12 text-sm outline-none"
          value={value}
          onChange={setValue}
          onSubmit={() => void send()}
          submitOnEnter
          triggers={[]}
          disabled={props.disabled || sending}
          placeholder={props.placeholder ?? "写下希望 TRAE 完成的目标"}
        />
        <div className="mt-2 flex items-center justify-between gap-2">
          {props.modelPicker}
          <Button
            type="submit"
            size="sm"
            className="ml-auto h-8 rounded-full"
            disabled={
              props.disabled ||
              props.pending ||
              sending ||
              toDraft(value).isEmpty
            }
            aria-label="提交并派发"
          >
            {sending ? "正在提交…" : "提交并派发"}
          </Button>
        </div>
      </form>
      {error ? (
        <p className="mt-2 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
