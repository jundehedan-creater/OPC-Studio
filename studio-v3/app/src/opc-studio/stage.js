import * as T from "three";
import { createOrbs } from "./orbs.js";

const codes = {
  trae: "t",
  hermes: "h",
  codex: "c",
  claude_code: "a",
  opencode: "o",
  grok_bot: "g",
  grok_build: "b",
};
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, p) => a + (b - a) * p;
function smooth(t) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}
let cache;
// Compile the same graphite shaders once while the composer is idle.
export function warmStage() {
  if (cache) return cache;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  let seed = 23;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const nodes = Object.entries(codes).map(([key, id]) => ({
    key,
    id,
    world: new T.Vector3(),
    rr: 1,
    r: 1,
    x: 0,
    y: 0,
    off: rand(),
    a: 1,
    beat: 0,
  }));
  const orbs = createOrbs(canvas, nodes, rand);
  const tmp = document.createElement("canvas").getContext("2d");
  const rot = new T.Quaternion();
  orbs.resize(8, 8, 1);
  orbs.draw(tmp, {
    w: 8,
    h: 8,
    cx: 4,
    cy: 4,
    dist: 900,
    time: 0,
    day: 0,
    energy: 0.1,
    mix: 0,
    rotation: rot,
  });
  cache = { canvas, orbs, nodes, rot };
  return cache;
}

export function captureEntry() {
  const form = document.querySelector(".opc-home .sc-frame");
  if (!form || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const ghost = document.querySelector(".opc-home")?.cloneNode(true);
  if (!ghost) return null;
  ghost.inert = true;
  ghost.setAttribute("aria-hidden", "true");
  ghost.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id"));
  ghost.querySelectorAll(".sc-settings,.sc-error").forEach((x) => x.remove());
  const r = form.getBoundingClientRect();
  return { ghost, r, top: document.querySelector(".opc-home").offsetTop };
}
function curve(a, m, b, t) {
  const v = 1 - t;
  return { x: v * v * a.x + 2 * v * t * m.x + t * t * b.x, y: v * v * a.y + 2 * v * t * m.y + t * t * b.y };
}
export function attachStage(host, entry, source) {
  const { canvas, orbs, nodes, rot } = warmStage();
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const plane = host.querySelector(".space-lines");
  const ctx = plane.getContext("2d");
  host.insertBefore(canvas, plane.nextSibling);
  const origin = host.getBoundingClientRect();
  let aperture = null,
    ghost;
  if (entry && !quiet.matches) {
    const { r } = entry;
    aperture = {
      x: r.left + r.width / 2 - origin.left,
      y: r.top + r.height / 2 - origin.top,
      w: r.width / 2,
      h: Math.min(r.height / 2, 36),
    };
    ghost = entry.ghost;
    const shell = host.closest(".opc-main");
    ghost.classList.add("space-ghost");
    shell.append(ghost);
    ghost.style.top = entry.top + "px";
    ghost.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], {
      duration: 620,
      fill: "forwards",
      easing: "ease-out",
    });
    const input = ghost.querySelector(".sc-frame");
    input.animate([{ opacity: 1 }, { opacity: 0.5, offset: 0.36 }, { opacity: 0, filter: "blur(5px)" }], {
      duration: 470,
      fill: "forwards",
    });
  }
  const V = new T.Vector3(),
    angle = new T.Euler();
  let w,
    h,
    ratio,
    active = true,
    start = performance.now(),
    frame = 0,
    dirty = true,
    last = 0,
    day = 0;
  let drag = null,
    rx = 0,
    ry = 0,
    ax = 0,
    ay = 0,
    spread = 0,
    focus = 0,
    lens = 0,
    subject = "";
  const motion = new Map();
  let rootColor;
  function resize() {
    const bounds = host.getBoundingClientRect();
    w = Math.max(1, bounds.width);
    h = Math.max(1, bounds.height);
    ratio = Math.min(devicePixelRatio || 1, 1.75);
    plane.width = w * ratio;
    plane.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    orbs.resize(w, h, ratio);
    dirty = true;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  const theme = () => {
    day = document.documentElement.classList.contains("dark") ? 0 : 1;
    rootColor = getComputedStyle(host).color;
    dirty = true;
  };
  theme();
  const themeObserver = new MutationObserver(theme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  host.onpointerdown = (e) => {
    if (e.button || e.target.closest("button,article,form,aside") || source.current.focus) return;
    drag = { x: e.clientX, y: e.clientY, ax, ay };
    host.setPointerCapture(e.pointerId);
  };
  host.onpointermove = (e) => {
    if (!drag) return;
    ax = clamp(drag.ax + (1.6 * (e.clientX - drag.x)) / w, -0.56, 0.56);
    ay = clamp(drag.ay + (1.2 * (e.clientY - drag.y)) / h, -0.26, 0.26);
    host.querySelector(".space-center").hidden = Math.abs(ax) + Math.abs(ay) < 0.03;
    dirty = true;
  };
  host.onlostpointercapture = host.onpointerup = host.onpointercancel = () => (drag = null);
  function reset() {
    ax = 0;
    ay = 0;
    host.querySelector(".space-center").hidden = true;
    dirty = true;
  }
  host.querySelector(".space-center").onclick = reset;
  function draw(now) {
    if (!active) return;
    frame = requestAnimationFrame(draw);
    if (document.hidden || !host.isConnected) return;
    const model = source.current;
    const { actors } = model;
    if (!dirty && ((quiet.matches && last) || now - last < (model.suspended ? 120 : 14))) return;
    const dt = Math.min(65, now - last);
    last = now;
    dirty = false;
    const sec = quiet.matches ? 0 : now * 0.001;
    const elapsed = quiet.matches ? 10000 : now - start;
    const birth = aperture ? smooth((elapsed - 90) / 1620) : 1;
    const launch = aperture ? slow(elapsed, 710, 1740) : smooth(elapsed / 430);
    if (ghost && elapsed > 650) {
      ghost.remove();
      ghost = null;
    }
    const mini = w < 670,
      mid = w * 0.5,
      cy = h * 0.5,
      dist = Math.max(w * 1.4, h * 2, 900);
    const p = quiet.matches ? 1 : 1 - Math.exp(-dt / 195);
    if (model.focus && focus < 0.015) reset();
    if (model.inspect) subject = model.inspect;
    lens = lerp(lens, model.inspect && w > 730 ? 1 : 0, p);
    focus = lerp(focus, model.focus && !model.inspect ? 1 : 0, p);
    spread = lerp(spread, actors.length > 1 ? 1 : 0, p);
    rx = lerp(rx, ax, p);
    ry = lerp(ry, ay, p);
    rot.setFromEuler(angle.set(ry, rx, 0, "YXZ"));
    const space = Math.min(w * (mini ? 0.324 : 0.326), h * 0.83, 545);
    const size = Math.min(h * 0.228, w * (mini ? 0.157 : 0.113), 169);
    const open = spread * launch;
    const r0 = size * lerp(lerp(1.18, 1, open), mini ? 0.62 : 1.2, focus);
    const x0 = lerp(mid, mini ? mid : w * 0.273, focus);
    const y0 = lerp(h * lerp(0.464, mini ? 0.315 : 0.354, open), mini ? h * 0.134 : h * 0.459, focus);
    const targets = new Map(),
      crowd = actors.length > 3;
    const top = actors.filter((a, i) => i && a.parent === "trae");
    const ordered = [...top, ...actors.filter((a, i) => i && a.parent !== "trae")];
    const shown = new Set(actors.map((a) => a.id));

    for (const key of motion.keys()) if (!shown.has(key)) motion.delete(key);
    for (const n of nodes) n.a = 0;
    ctx.clearRect(0, 0, w, h);
    for (const [i, actor] of actors.entries()) {
      const slot = ordered.indexOf(actor);
      const node = nodes.find((n) => n.key === actor.id);
      if (!node) continue;
      let m = motion.get(actor.id);
      if (!m) {
        m = { at: now, returned: false, flip: 0, job: null };
        motion.set(actor.id, m);
      }
      if (m.job !== actor.job?.id) {
        m.job = actor.job?.id;
        m.at = now;
        m.flip = 0;
      }
      const arrived = !!actor.job?.result;
      if (m.returned !== arrived) {
        m.returned = arrived;
        m.reversed = now;
      }
      const pop = quiet.matches ? 1 : smooth((now - m.at - slot * 95) / 720);
      const reveal = i ? pop * launch * (1 - focus) : 1;
      const bar = i ? reveal : 1;
      let x = x0,
        y = y0,
        r = r0,
        z = 0;
      if (i) {
        if (crowd) {
          const theta = -Math.PI / 2 + slot * ((2 * Math.PI) / ordered.length);
          x = mid + Math.sin(theta) * Math.min(w * 0.37, h * 0.81);
          y = h * 0.47 - Math.cos(theta) * h * 0.336;
          r = Math.min(size * (actor.parent === "trae" ? 0.54 : 0.41), w * 0.075, h * 0.109);
        } else {
          x = mid + (slot === 0 ? -1 : 1) * space;
          y = h * (mini ? 0.57 : 0.548);
          r = size * (actor.parent === "trae" ? 0.7 : 0.53);
        }
        x = lerp(x0, x, bar);
        y = lerp(y0, y, bar);
        z = (slot % 2 ? 54 : -48) * bar;
        r *= 0.7 + 0.3 * bar;
      } else if (crowd) {
        y = lerp(y, h * 0.47, open * (1 - focus));
        r *= 1 - 0.25 * open * (1 - focus);
      }
      const featured = subject === actor.id;
      if (featured && lens > 0.001) {
        x = lerp(x, Math.max(135, (w - Math.min(510, innerWidth)) * 0.5), lens);
        y = lerp(y, h * 0.46, lens);
        r = lerp(r, Math.min(h * 0.285, (w - 510) * 0.28, 185), lens);
        z = lerp(z, 80, lens);
      }
      const drift = quiet.matches ? 0 : Math.sin(sec * 0.81 + node.off * 10) * 2.8;
      const adj = 1 - z / dist;
      V.set((x - mid) * adj, (cy - y) * adj + drift, z).applyQuaternion(rot);
      node.world.copy(V);
      const zoom = dist / (dist - V.z);
      node.x = mid + V.x * zoom;
      node.y = cy - V.y * zoom;
      node.rr = r * adj;
      node.r = node.rr * zoom;
      node.a = reveal * (featured ? 1 : 1 - lens);
      node.beat = actor.job?.status === "running" ? 0.53 * (1 + Math.sin(sec * 2.9)) : 0;
      targets.set(actor.id, node);
      const b = host.querySelector('[data-orb="' + node.id + '"]');
      if (b) {
        b.style.setProperty("--rad", node.r + "px");
        b.style.transform = "translate3d(" + node.x + "px," + node.y + "px,0) translate(-50%,-50%)";
        const fade = i ? reveal : aperture ? smooth((birth - 0.5) / 0.44) : 1;
        b.style.opacity = fade * (featured ? 1 : 1 - lens);
        b.inert = fade < 0.25;
      }
      m.pop = pop;
    }
    for (const actor of actors.slice(1)) {
      const a = targets.get(actor.parent) ?? targets.get("trae"),
        b = targets.get(actor.id);
      if (!a || !b) continue;
      const m = motion.get(actor.id),
        i = ordered.indexOf(actor);

      const along = actor.parent !== "trae";
      const middle = crowd
        ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
        : along
          ? { x: mid, y: h * (mini ? 1.09 : 1.113) }
          : { x: b.x + (a.x - b.x) * 0.34, y: h * (mini ? -0.25 : -0.065) };
      ctx.save();
      ctx.globalAlpha = b.a * 0.5 * (1 - lens);
      ctx.strokeStyle = rootColor;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(middle.x, middle.y, b.x, b.y);
      ctx.stroke();
      const moving = actor.job?.status === "running";
      if (moving || m.returned) {
        for (let j = 0; j < 2; j++) {
          let u = (sec * (moving ? 0.22 : 0.086) + j / 2 + 0.08) % 1;
          if (m.returned) u = 1 - u;
          const p = curve(a, middle, b, u);
          ctx.globalAlpha = b.a * (1 - lens);
          ctx.shadowColor = rootColor;
          ctx.shadowBlur = 10;
          ctx.fillStyle = rootColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.86, 0, 7);
          ctx.fill();
        }
      }
      ctx.restore();
      const card = host.querySelector('[data-paper="' + b.id + '"]');
      if (!card) continue;
      const go = quiet.matches ? 1 : smooth((now - m.at - 155 - i * 100) / 865);
      const returning = m.returned ? (quiet.matches ? 1 : smooth((now - m.reversed - 160) / 860)) : 0;
      const pos =
        lerp(0.11, crowd ? 0.54 : along ? 0.6 : mini ? 0.64 : 0.584, go) +
        Math.sin(Math.PI * go) * 0.095 -
        returning * 0.082 -
        Math.sin(Math.PI * returning) * 0.13;
      const q = curve(a, middle, b, pos);
      // The return page is tied to a recorded result. It docks at its actual parent.
      if (actor.job?.status === "succeeded" && !quiet.matches) {
        const f = (now - m.reversed - 360) / 1050;
        if (f > 0 && f < 1) {
          const pt = curve(a, middle, b, lerp(0.67, 0.05, smooth(f)));
          ctx.save();
          ctx.globalAlpha = (1 - lens) * b.a * Math.sin(f * Math.PI);
          ctx.translate(pt.x, pt.y);
          ctx.rotate((i % 2 ? 1 : -1) * 0.21 * (1 - f));
          ctx.scale(0.5 + Math.sin(f * Math.PI) * 0.5, Math.max(0.03, Math.abs(Math.cos(f * Math.PI))));
          ctx.fillStyle = rootColor;
          ctx.shadowBlur = 18;
          ctx.shadowColor = rootColor;
          ctx.beginPath();
          ctx.roundRect(-26, -17, 52, 34, 4);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = day ? "white" : "black";
          for (let k = 0; k < 3; k++) ctx.fillRect(-17, k * 6 - 7, 30 - k * 5, 1.3);
          ctx.restore();
        }
      }
      const mult = clamp(Math.min(w / (mini ? 540 : 1040), h / 410), 0.63, 1) * (crowd ? 0.77 : 1);
      card.style.transform =
        "translate3d(" +
        q.x +
        "px," +
        (q.y + Math.cos(sec * 0.9 + i) * 2) +
        "px,0) translate(-50%,-50%) rotate(" +
        (i % 2 ? 5 : -7) +
        "deg) scale(" +
        mult * (0.76 + 0.24 * go) +
        ")";
      card.style.opacity = b.a * clamp(go * 5) * (1 - lens);
      card.inert = b.a * go < 0.3;
      if (crowd && mini) card.inert = true;
      const face = card.firstElementChild;
      face.style.transform =
        "rotateY(" +
        ((i % 2 ? -1 : 1) * 10 + rx * 21) +
        "deg) rotateX(" +
        (returning * 180 - 5 + ry * 24) +
        "deg)";
    }
    const head = targets.get("trae");
    if (focus > 0.01 && !mini && head && !model.inspect) {
      ctx.save();
      ctx.strokeStyle = rootColor;
      ctx.globalAlpha = focus * 0.25;
      ctx.beginPath();
      ctx.moveTo(head.x, head.y);
      ctx.lineTo(w * 0.68, head.y);
      ctx.stroke();
      ctx.restore();
    }
    const arrivalFrame =
      aperture && birth < 1
        ? {
            seed: birth,
            body: smooth((birth - 0.21) / 0.69),
            aperture: [aperture.x - mid, cy - aperture.y, aperture.w, aperture.h],
            x: head.x,
            y: head.y,
          }
        : undefined;
    orbs.draw(ctx, {
      w,
      h,
      cx: mid,
      cy,
      dist,
      time: sec,
      day,
      energy: 0.18 + 0.06 * Math.sin(sec * 1.6),
      mix: 0,
      rotation: rot,
      arrivalFrame,
    });
  }
  function slow(ms, from, to) {
    return smooth((ms - from) / (to - from));
  }
  const redraw = () => {
    dirty = true;
  };
  source.redraw = redraw;
  quiet.addEventListener("change", redraw);
  draw(performance.now());
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    ghost?.remove();
    observer.disconnect();
    themeObserver.disconnect();
    quiet.removeEventListener("change", redraw);
    host.onpointerdown =
      host.onpointermove =
      host.onpointerup =
      host.onlostpointercapture =
      host.onpointercancel =
        null;
    canvas.remove();
    source.redraw = null;
  };
}
export const glyph = (id) => codes[id];
