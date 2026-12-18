import hermes from "./marks/hermesagent-text.svg?raw";
import codex from "./marks/codex.svg?raw";
import claude from "./marks/claudecode.svg?raw";
import opencode from "./marks/opencode.svg?raw";
import grokbot from "./marks/grokbot.svg?raw";
import grok from "./marks/grok.svg?raw";

// Width fractions are optically adjusted for the different brand shapes.
// Rasterise each SVG once into a transparent mask; WebGL and software share it.
const sources = {
  h: [hermes, 0.78],
  c: [codex, 0.52],
  a: [claude, 0.58],
  o: [opencode, 0.59],
  g: [grokbot, 0.55],
  b: [grok, 0.53],
};
const masks = new Map();

export function markMask(id) {
  if (!Object.hasOwn(sources, id)) return null;
  if (masks.has(id)) return masks.get(id);
  const [source, fraction] = sources[id];
  const xml = new DOMParser().parseFromString(source, "image/svg+xml");
  const [x, y, w, h] = xml.documentElement.getAttribute("viewBox").split(/\s+/).map(Number);
  if (!(w > 0 && h > 0)) throw Error("Invalid logo bounds");
  const mask = document.createElement("canvas");
  mask.width = mask.height = 512;
  const ctx = mask.getContext("2d");
  const s = (mask.width * fraction) / w;
  ctx.translate(mask.width / 2, mask.height / 2);
  ctx.scale(s, s);
  ctx.translate(-x - w / 2, -y - h / 2);
  ctx.fillStyle = "#fff";
  for (const path of xml.querySelectorAll("path")) ctx.fill(new Path2D(path.getAttribute("d")), "evenodd");
  masks.set(id, mask);
  return mask;
}
