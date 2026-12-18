import type { NodeInfo } from "./spaceModel";
export type Entrance = { ghost: HTMLElement; r: DOMRect; top: number };
export type StageInput = { actors: NodeInfo[]; focus: boolean; suspended: boolean };
export function glyph(id: string): string | undefined;
export function captureEntry(): Entrance | null;
export function warmStage(): unknown;
export function attachStage(
  host: HTMLDivElement,
  entry: Entrance | null,
  source: { current: StageInput; redraw?: () => void },
): () => void;
