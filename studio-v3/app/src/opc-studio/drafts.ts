import type { Segment } from "prompt-area/helpers";
import { type OpcRunConfig, parseOpcConfig } from "@/lib/opc/config";
export type SavedDraft = {
  segments: Segment[];
  opc?: OpcRunConfig;
  opcInvalid?: true;
  savedAt: number;
};
export function savedDraftKey(key: string) {
  return `opc-studio:draft:${encodeURIComponent(key)}`;
}
export function readSavedDraft(key: string): SavedDraft | undefined {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "null");
    if (
      !value ||
      !Array.isArray(value.segments) ||
      !Number.isFinite(value.savedAt) ||
      Date.now() - value.savedAt > 30 * 86400000
    )
      return undefined;
    const opc = parseOpcConfig(value.opc);
    return {
      segments: value.segments.filter(
        (part: { type: string; text?: unknown }) =>
          part.type === "text" && typeof part.text === "string",
      ),
      savedAt: value.savedAt,
      ...(opc
        ? { opc }
        : value.opc !== undefined || value.opcInvalid
          ? { opcInvalid: true }
          : {}),
    };
  } catch {
    return undefined;
  }
}
export function writeSavedDraft(key: string, value: SavedDraft | undefined) {
  try {
    if (
      !value?.segments.some((part) => part.type === "text" && part.text.trim())
    )
      localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* The in-memory draft remains usable if storage is unavailable. */
  }
}
