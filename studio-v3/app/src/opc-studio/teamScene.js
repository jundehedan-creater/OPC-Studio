import { warmStage } from "./stage.js";
// World positions are projected into the same plane as the accessible DOM controls.
export function teamScene(host, source) {
  const { canvas, orbs, nodes, rot } = warmStage();
  const plane = host.querySelector("canvas"),
    ctx = plane.getContext("2d");
  const pose = new Map();
  let w,
    h,
    id,
    last = 0,
    mx = 0,
    my = 0,
    angle = 0,
    pitch = 0;
  host.prepend(canvas);
  canvas.className = "team-gl";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const resize = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    if (w && h) {
      const ratio = Math.min(devicePixelRatio, 2);
      plane.width = w * ratio;
      plane.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      orbs.resize(w, h, ratio);
    }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  const move = (e) => {
    const b = host.getBoundingClientRect();
    mx = (e.clientX - b.left) / w - 0.5;
    my = (e.clientY - b.top) / h - 0.5;
  };
  const leave = () => {
    mx = my = 0;
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  const draw = (now) => {
    id = requestAnimationFrame(draw);
    if (!w || !h || document.hidden || now - last < (source.current.drag ? 12 : 31)) return;
    const { people, drag, selected, over } = source.current;
    const step = reduce.matches ? 1 : 1 - Math.exp(-Math.min(65, now - last) / 125);
    last = now;
    const depth = (p) => {
      let k = 0;
      while (p?.parent && k <= people.length) {
        p = people.find((o) => o.id === p.parent);
        k++;
      }
      return k;
    };
    const levels = Array.from({ length: Math.max(...people.map(depth)) + 1 }, (_, i) =>
      people.filter((p) => depth(p) === i),
    );
    const day = !document.documentElement.classList.contains("dark"),
      time = reduce.matches ? 0 : now * 0.001;
    const d = Math.max(w, h) * 1.7,
      base = Math.min(w * 0.145, h * 0.162, 116);
    angle += ((reduce.matches ? 0 : mx * 0.29) - angle) * step;
    pitch += ((reduce.matches ? 0 : my * 0.23) - pitch) * step;
    rot.setFromAxisAngle(nodes[0].world.clone().set(0, 1, 0), angle);
    for (const n of nodes) n.a = 0;
    ctx.clearRect(0, 0, w, h);
    const live = new Set(people.map((a) => a.id));
    for (const k of pose.keys()) if (!live.has(k)) pose.delete(k);
    for (const [l, row] of levels.entries()) {
      for (const [i, a] of row.entries()) {
        const f = (i + 0.5) / row.length,
          shift = (f - 0.5) * 2,
          cap = Math.min(1, (w - 22) / (row.length * 122));
        const z = (l === 0 ? 64 : l === 1 ? 10 : -24) + Math.cos(shift * 3) * 28;
        let x = w * (0.5 + shift * 0.476) + angle * z;
        let y = h * (levels.length === 1 ? 0.43 : 0.203 + (0.6 * l) / (levels.length - 1)) + pitch * z;
        if (l === 1 && row.length === 1 && levels.length === 3) y -= h * 0.012;
        if (row.length > 1) y += h * 0.043 * Math.cos(shift * Math.PI);
        let r = base * (l === 0 ? 1 : l === 1 ? 0.66 : 0.485) * cap * Math.min(1, 3.25 / levels.length);
        if (levels.length > 4) r = Math.min(r, (h * 0.26) / levels.length);
        if (levels.length === 3 && l === 2 && row.length === 3) {
          x = w * (0.5 + shift * 0.475);
          y -= h * 0.03;
        }
        if (drag?.id === a.id) {
          x = drag.x;
          y = drag.y;
          r *= 0.94;
        } else if (over === a.id) r *= 1.12;
        const p = pose.get(a.id) || { x: w / 2, y: h * 0.31, r: 0 },
          speed = drag?.id === a.id ? 1 : step;
        p.x += (x - p.x) * speed;
        p.y += (y - p.y) * speed;
        p.r += (r - p.r) * speed;
        pose.set(a.id, p);
        const n = nodes.find((n) => n.key === a.id);
        if (n && !a.logo) {
          const k = 1 - z / d;
          n.world.set((p.x - w * 0.5) * k, (h * 0.5 - p.y) * k, z);
          n.rr = p.r * k;
          n.r = p.r;
          n.x = p.x;
          n.y = p.y;
          n.a = 1;
          n.beat = over === a.id ? 0.95 : selected === a.id ? 0.32 : 0;
        }
        const b = host.querySelector('[data-person="' + a.id + '"]');
        if (!b) continue;
        b.style.transform = "translate3d(" + p.x + "px," + p.y + "px,0) translate(-50%,-50%)";
        b.style.setProperty("--col", Math.floor(w / row.length - 4) + "px");
        b.style.setProperty("--ball", Math.max(23, 2 * p.r) + "px");
      }
    }
    const ink = day ? "28,28,28" : "230,234,240";
    for (const item of people) {
      const a = pose.get(item.parent),
        b = pose.get(item.id);
      if (!a || !b) continue;
      const active = item.id === selected || item.parent === selected;
      const u = (a.y + b.y) * 0.5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.bezierCurveTo(a.x, u, b.x, u, b.x, b.y);
      ctx.strokeStyle = "rgba(" + ink + "," + (active ? 0.57 : 0.235) + ")";
      ctx.lineWidth = active ? 1.2 : 0.9;
      ctx.setLineDash(drag?.id === item.id ? [3, 5] : []);
      ctx.stroke();
      if (active && !reduce.matches) {
        const t = 0.2 + 0.6 * ((time * 0.33) % 1),
          k = 1 - t;
        ctx.beginPath();
        ctx.arc(
          a.x * (k * k * k + 3 * t * k * k) + b.x * (t * t * t + 3 * k * t * t),
          a.y * k * k * k + u * 3 * t * k + b.y * t * t * t,
          2,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = "rgb(" + ink + ")";
        ctx.fill();
      }
    }
    orbs.draw(ctx, { w, h, cx: w / 2, cy: h / 2, dist: d, time, day, rotation: rot, energy: 0.2, mix: 0 });
  };
  id = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(id);
    ro.disconnect();
    canvas.remove();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
  };
}
