import { useLayoutEffect, useRef, useState, useEffect, type PointerEvent, type ReactNode } from "react";
import {
  builtins,
  catalog,
  library,
  active,
  chosen,
  readTeams,
  validate,
  known,
  type Person,
  type Team,
} from "./teams";
import { teamScene } from "./teamScene.js";
import { IconArrowUpRight, IconCheck } from "@/components/icons";
import { glyph } from "./stage.js";

type Verify = {
  installed: Record<string, boolean>;
  results?: Record<string, string>;
  bridge: boolean;
  dispatch: boolean;
  cloud: boolean;
};
function newPerson(parent: Person): Person {
  return {
    ...catalog[2]!,
    id: "local_" + crypto.randomUUID().slice(0, 8),
    name: "新成员",
    parent: parent.id,
    env: parent.env,
    protocol: "MCP",
    ability: "指定材料分析",
    tools: "MCP",
    endpoint: "custom",
  };
}
async function logo(file: File) {
  if (!["image/png", "image/webp", "image/jpeg"].includes(file.type) || file.size > 2_000_000)
    throw Error("请选择小于 2 MB 的 PNG、JPEG 或 WebP");
  const bitmap = await createImageBitmap(file);
  const cv = document.createElement("canvas");
  cv.width = cv.height = 160;
  const scale = Math.min(160 / bitmap.width, 160 / bitmap.height);
  const w = bitmap.width * scale,
    h = bitmap.height * scale;
  cv.getContext("2d")!.drawImage(bitmap, (160 - w) / 2, (160 - h) / 2, w, h);
  bitmap.close();
  return cv.toDataURL("image/png");
}
export function TeamSpace({
  onUse,
  connection,
  offline = false,
}: {
  onUse: () => void;
  connection: ReactNode;
  offline?: boolean;
}) {
  const [saved, setSaved] = useState<Team[]>(() => (offline ? [] : readTeams()));
  const [team, setTeam] = useState<Team>(() =>
    offline ? builtins[0]! : (chosen() ?? saved[0] ?? builtins[0]!),
  );
  const [sel, select] = useState("hermes"),
    [info, setInfo] = useState(""),
    [editing, setEditing] = useState(false);
  const [verify, setVerify] = useState<Verify>(),
    [adding, setAdding] = useState(false),
    [dirty, setDirty] = useState(false);
  const [past, setPast] = useState<Team[]>([]);
  const [base, setBase] = useState(team);
  const { people } = team,
    p = people.find((x) => x.id === sel) ?? people[0]!;
  const host = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    id: string;
    x: number;
    y: number;
    pid: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const scene = useRef({ people, selected: p.id, drag: null as typeof drag.current, over: "" });
  const [hover, over] = useState("");
  useLayoutEffect(() => {
    scene.current.people = people;
    scene.current.selected = p.id;
  }, [people, p.id]);
  useLayoutEffect(() => teamScene(host.current!, scene), []);
  const inspect = async () => {
    try {
      const r = await fetch("/local/v30/connections");
      if (!r.ok) throw Error();
      setVerify(await r.json());
    } catch {
      setInfo("设备状态暂不可用，请从本机入口重开。");
    }
  };
  useEffect(() => {
    if (!offline) void inspect();
  }, []);
  function change(t: Team, history = true) {
    if (history) setPast((a) => [...a.slice(-19), team]);
    setDirty(JSON.stringify(t) !== JSON.stringify(base));
    setTeam(t);
    setInfo("");
  }
  function patch(id: string, fields: Partial<Person>) {
    change({ ...team, people: people.map((x) => (x.id === id ? { ...x, ...fields } : x)) });
  }
  function route(id: string, parent: string) {
    const next = { ...team, people: people.map((x) => (x.id === id ? { ...x, parent } : x)) };
    const error = validate(next);
    if (error) {
      setInfo(error);
      return;
    }
    change(next);
    setInfo(people.find((x) => x.id === id)!.name + " → " + people.find((x) => x.id === parent)!.name);
  }
  function start(e: PointerEvent<HTMLButtonElement>, id: string) {
    if (e.button !== 0) return;
    select(id);
    setAdding(false);
    setEditing(false);
    if (id === "trae") return;
    const r = host.current!.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      id,
      pid: e.pointerId,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.pid !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 6) return;
    const r = host.current!.getBoundingClientRect();
    d.x = e.clientX - r.left;
    d.y = e.clientY - r.top;
    d.moved = true;
    let target = "",
      best = Infinity;
    for (const b of host.current!.querySelectorAll<HTMLElement>("[data-person]")) {
      if (b.dataset.person === d.id) continue;
      const rect = b.getBoundingClientRect(),
        dist = Math.hypot(e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - rect.height / 2);
      if (dist < Math.max(42, rect.width * 0.72) && dist < best) {
        target = b.dataset.person!;
        best = dist;
      }
    }
    scene.current.drag = d;
    scene.current.over = target;
    over(target);
  }
  function stop(cancel = false) {
    const d = drag.current;
    if (!cancel && d?.moved && scene.current.over) route(d.id, scene.current.over);
    scene.current.drag = drag.current = null;
    scene.current.over = "";
    over("");
  }
  function load(t: Team) {
    if (dirty && !confirm("放弃本次未保存的改动？")) return;
    setTeam(t);
    setBase(t);
    setDirty(false);
    setInfo("");
    select(t.people[1]?.id ?? "trae");
    setPast([]);
    setAdding(false);
    setEditing(false);
  }
  function save(use = false) {
    const error = validate(team);
    if (error) {
      setInfo(error);
      return;
    }
    const libraryNow = offline ? saved : readTeams();
    const other = libraryNow.find((t) => t.name === team.name);
    if (
      other &&
      JSON.stringify(other) !== JSON.stringify(team) &&
      !confirm("更新已保存的「" + team.name + "」？")
    )
      return;
    const next = [team, ...libraryNow.filter((t) => t.name !== team.name)];
    try {
      if (!offline) localStorage.setItem(library, JSON.stringify(next));
      setSaved(next);
      setBase(team);
      setDirty(false);
      setInfo(offline ? "已保留至离开画布，可导出文件" : "已保存到此浏览器");
      if (use && !offline) {
        localStorage.setItem(active, JSON.stringify(team));
        sessionStorage.setItem("opc-v30:apply", "yes");
        onUse();
      }
    } catch {
      setInfo("浏览器存储空间不足，请缩小 Logo 或导出模板。");
    }
  }
  function add(a: Person) {
    if (people.length >= 12) {
      setInfo("团队最多 12 人");
      return;
    }
    let parent = people.find((x) => x.id === a.parent && x.env === a.env)?.id ?? "trae";
    if (a.parent === "trae") parent = "trae";
    change({ ...team, people: [...people, { ...a, parent }] });
    select(a.id);
    setAdding(false);
    setEditing(!known(a.id));
  }
  function remove() {
    if (p.id === "trae") return;
    change({
      ...team,
      people: people
        .filter((x) => x.id !== p.id)
        .map((x) => (x.parent === p.id ? { ...x, parent: p.parent } : x)),
    });
    select(p.parent);
    setEditing(false);
  }
  const status = (id: string) =>
    !verify
      ? "尚未检测"
      : id === "trae"
        ? verify.dispatch
          ? "直派就绪"
          : "直派未就绪"
        : id === "hermes"
          ? verify.bridge
            ? "桥接已安装"
            : "未找到桥接"
          : id === "grok_bot"
            ? verify.cloud
              ? "桥接已配置"
              : "未检测到配置"
            : verify.results?.[id] === "failed"
              ? "已安装 · 上次执行失败"
              : verify.results?.[id] === "succeeded"
                ? "文本核验通过 · 有回执"
                : verify.installed[id]
                  ? id === "codex"
                    ? "已安装 · 有实测记录"
                    : "已安装 · 待实测"
                  : known(id)
                    ? "未检测到本机程序"
                    : "配置草稿";
  const exportTeam = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(team, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "OPC-" + team.name + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 7000);
  };
  const field = (label: string, k: keyof Person, numeric = false) => (
    <label>
      {label}
      <input
        type={numeric ? "number" : "text"}
        maxLength={k === "ability" ? 140 : 56}
        value={String(p[k] ?? "")}
        onChange={(e) => patch(p.id, { [k]: numeric ? Number(e.target.value) : e.target.value })}
      />
    </label>
  );
  return (
    <section className="team" aria-label="三维团队编辑器">
      <div className="team-top">
        <div>
          <small>OPC / Studio　·　{people.length} 位成员</small>
          <h1>
            {team.name}
            {dirty && <sup> •</sup>}
          </h1>
        </div>
        <div className="team-tools">
          <select
            aria-label="切换团队模板"
            value=""
            onChange={(e) => {
              if (e.target.value) load([...saved, ...builtins][Number(e.target.value)]!);
            }}
          >
            <option value="" disabled>
              切换模板
            </option>
            {saved.length > 0 && (
              <optgroup label="我的团队">
                {saved.map((t, i) => (
                  <option key={i} value={i}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
            )}
            <optgroup label="预设">
              {builtins.map((t, i) => (
                <option value={i + saved.length} key={i}>
                  {t.name}
                </option>
              ))}
            </optgroup>
          </select>
          <button onClick={() => setAdding(!adding)}>＋ 添加成员</button>
          <button className="solid" onClick={() => (offline ? onUse() : save(true))}>
            {offline ? "回到报告" : "用于新任务"} <IconArrowUpRight />
          </button>
        </div>
      </div>
      <div className="team-body">
        <div className="team-left">
          <div
            className="team-world"
            style={{
              minHeight: Math.max(
                390,
                people.reduce((m, x) => {
                  let n = 0,
                    at: Person | undefined = x;
                  while (at?.parent && n <= people.length) {
                    const pid: string = at.parent;
                    at = people.find((xx) => xx.id === pid);
                    n++;
                  }
                  return Math.max(m, n);
                }, 0) * 107,
              ),
            }}
            ref={host}
          >
            <canvas aria-hidden="true" />
            {people.map((a) => (
              <button
                key={a.id}
                data-person={a.id}
                className={"team-dot " + (hover === a.id ? "drop " : "") + (a.id === p.id ? "picked" : "")}
                aria-pressed={a.id === p.id}
                aria-label={a.name + " · " + a.role}
                onPointerDown={(e) => start(e, a.id)}
                onPointerMove={move}
                onPointerUp={() => stop()}
                onPointerCancel={() => stop(true)}
                onLostPointerCapture={() => stop(true)}
                onClick={() => {
                  select(a.id);
                  setAdding(false);
                }}
              >
                {(a.logo || !glyph(a.id)) && (
                  <i>{a.logo ? <img src={a.logo} alt="" /> : a.name.slice(0, 2)}</i>
                )}
                <span title={a.name}>{a.name}</span>
              </button>
            ))}
          </div>
          <div className="team-hint">
            <button
              disabled={!past.length}
              onClick={() => {
                change(past.at(-1)!, false);
                setPast(past.slice(0, -1));
              }}
            >
              ↶ 撤销
            </button>
            <span>
              {hover
                ? "松开交给 " + people.find((x) => x.id === hover)?.name
                : "拖动成员到新上级，点击球体编辑"}
            </span>
            <button onClick={exportTeam}>导出</button>
          </div>
        </div>
        <aside className="team-aside">
          {adding ? (
            <>
              <h2>添加成员</h2>
              <p>添加到团队后，可拖动成员调整汇报关系。</p>
              {catalog
                .filter((a) => !people.some((x) => x.id === a.id))
                .map((a) => (
                  <button key={a.id} className="pick-line" onClick={() => add(a)}>
                    {a.name}
                    <small>{status(a.id)}</small>
                  </button>
                ))}
              <button className="pick-line" onClick={() => add(newPerson(p))}>
                自定义 Agent <span>＋</span>
              </button>
              <button onClick={() => setAdding(false)}>返回</button>
            </>
          ) : (
            <>
              <div className="team-hero">
                <span>
                  {p.role}　/　{p.env}
                </span>
                <button onClick={() => setEditing(!editing)}>{editing ? "收起" : "编辑"}</button>
              </div>
              <h2>{p.name || "新成员"}</h2>
              <p>{p.ability}</p>
              <div className="team-info">
                <span>{p.protocol}</span>
                {offline ? (
                  <span>离线体验</span>
                ) : (
                  <button onClick={() => void inspect()}>{status(p.id)}　↻</button>
                )}
              </div>
              {p.parent && (
                <label>
                  汇报给
                  <select value={p.parent} onChange={(e) => route(p.id, e.target.value)}>
                    {people
                      .filter((x) => x.id !== p.id)
                      .map((x) => (
                        <option value={x.id} key={x.id}>
                          {x.name}
                        </option>
                      ))}
                  </select>
                </label>
              )}
              {editing && (
                <div className="team-edit" key={p.id}>
                  {field("名称", "name")}
                  {field("角色", "role")}
                  {field("分工", "ability")}
                  <label>
                    Logo
                    <input
                      type="file"
                      accept="image/png,image/webp,image/jpeg"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f)
                          try {
                            patch(p.id, { logo: await logo(f) });
                          } catch {
                            setInfo("请使用 2 MB 内的 PNG、JPEG 或 WebP 图片");
                          }
                      }}
                    />
                  </label>
                  {p.logo && <button onClick={() => patch(p.id, { logo: undefined })}>恢复默认图标</button>}
                  <label>
                    环境
                    <select
                      value={p.env}
                      disabled={p.id === "trae"}
                      onChange={(e) => patch(p.id, { env: e.target.value as Person["env"] })}
                    >
                      <option>本机</option>
                      <option>云端</option>
                    </select>
                  </label>
                  <label>
                    接口
                    <select
                      value={p.protocol}
                      onChange={(e) => patch(p.id, { protocol: e.target.value as Person["protocol"] })}
                    >
                      {["MCP", "CLI", "HTTP"].map((k) => (
                        <option key={k}>{k}</option>
                      ))}
                    </select>
                  </label>
                  {field("连接别名或地址（不含密钥）", "endpoint")}
                  {field("可用工具", "tools")}
                  {field("授权说明", "access")}
                  {field("超时（秒）", "timeout", true)}
                  {field("并发上限", "parallel", true)}
                  <p>配置用于安排分工。新接口需注册适配器，修改别名不会执行命令或改变系统权限。</p>
                  {p.id !== "trae" && <button onClick={remove}>移出团队</button>}
                </div>
              )}
              <div className="team-save">
                <label>
                  团队名称
                  <input
                    value={team.name}
                    maxLength={28}
                    onChange={(e) => change({ ...team, name: e.target.value })}
                  />
                </label>
                <button className="team-wide" onClick={() => save()}>
                  <IconCheck /> 保存模板
                </button>
              </div>
              <p>
                {offline
                  ? "演示团队不连接执行端。修改只在本页保留。"
                  : "只有登记过的成员能收到工作单。保存配置不会发出任务。"}
              </p>
              {connection}
            </>
          )}
          <div className="team-note" role="status">
            {info}
          </div>
        </aside>
      </div>
    </section>
  );
}
