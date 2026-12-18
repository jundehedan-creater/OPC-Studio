import { createContext } from "react";
import { AGENTS, type Agent, type Config } from "@/lib/opc/config";

export type Person = {
  id: string;
  name: string;
  parent: string;
  role: string;
  env: "本机" | "云端";
  protocol: "MCP" | "CLI" | "HTTP";
  ability: string;
  tools: string;
  access: string;
  timeout: number;
  parallel: number;
  endpoint: string;
  logo?: string;
};
export type Team = { name: string; people: Person[] };
const member = (
  id: string,
  name: string,
  parent: string,
  ability: string,
  protocol: Person["protocol"] = "CLI",
  env: Person["env"] = "本机",
): Person => ({
  id,
  name,
  parent,
  ability,
  protocol,
  env,
  role: !parent ? "统筹" : parent === "trae" ? "负责人" : "执行成员",
  tools: id === "trae" ? "工作台 MCP" : protocol,
  access: id === "trae" ? "登记与验收" : "仅限指定资料",
  timeout: 150,
  parallel: 1,
  endpoint: id,
});
const roster = [
  member("trae", "TRAE", "", "任务规划与最终验收", "MCP"),
  member("hermes", "Hermes", "trae", "拆解任务、分派与汇总", "MCP"),
  member("codex", "Codex", "hermes", "数据核验与代码审阅"),
  member("claude_code", "Claude Code", "hermes", "分析论证与独立复核"),
  member("opencode", "OpenCode", "hermes", "工程方案与文本交叉检查"),
  member("grok_bot", "Grok Bot", "trae", "接收已移交的任务", "HTTP", "云端"),
  member("grok_build", "Grok Build", "grok_bot", "云端工程执行", "CLI", "云端"),
];
export const catalog = roster;
export const builtins: Team[] = [
  { name: "研究工作室", people: roster.slice(0, 5) },
  {
    name: "软件开发工作室",
    people: roster
      .slice(0, 5)
      .map((x) =>
        x.id === "opencode"
          ? { ...x, parent: "codex", ability: "对照实现与回归检查" }
          : x.id === "codex"
            ? { ...x, role: "技术负责人", ability: "实现与代码核验" }
            : x,
      ),
  },
  {
    name: "内容创作工作室",
    people: roster
      .slice(0, 4)
      .map((x) =>
        x.id === "claude_code"
          ? { ...x, ability: "校对文稿与提炼标题" }
          : x.id === "codex"
            ? { ...x, ability: "校验引用、数字与表格" }
            : x,
      ),
  },
  { name: "本地与云端", people: roster.filter((x) => !["claude_code", "opencode"].includes(x.id)) },
];
export const library = "opc-v30:teams";
export const active = "opc-v30:active";
export const known = (id: string): id is Agent => AGENTS.some((a) => a === id);
export function validate(t: Team): string {
  if (!t.name.trim() || t.name.length > 28) return "请填写 1 到 28 个字的团队名称";
  const m = new Map(t.people.map((x) => [x.id, x]));
  if (!m.has("trae") || m.get("trae")?.parent || m.size !== t.people.length || m.size > 12)
    return "保留一位 TRAE，团队最多 12 位成员";
  if (new Set(t.people.map((x) => x.name.trim().toLowerCase())).size !== m.size) return "成员名称不能重复";
  for (const p of t.people) {
    if (p.id === "trae" && (p.protocol !== "MCP" || p.env !== "本机" || p.endpoint !== "trae"))
      return "当前工作台通过本机 TRAE MCP 统筹，请保留连接别名 trae";
    if (!p.name.trim() || !p.role.trim() || !p.ability.trim()) return "请填好成员名称、角色和分工";
    if (
      !Number.isInteger(p.timeout) ||
      p.timeout < 10 ||
      p.timeout > 1800 ||
      !Number.isInteger(p.parallel) ||
      p.parallel < 1 ||
      p.parallel > 8
    )
      return "超时范围为 10–1800 秒，并发范围为 1–8";
    if (p.protocol === "HTTP" && p.endpoint.includes("://")) {
      try {
        const url = new URL(p.endpoint);
        if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash)
          throw Error();
      } catch {
        return "仅保存无凭据、无参数的 HTTPS 接口地址";
      }
    }
    if (!p.endpoint.trim() || /[\r\n]|Bearer\s+|sk-[a-zA-Z0-9]{10}/i.test(p.endpoint))
      return "请填写接口别名，不要输入密钥";
    const seen = new Set<string>();
    let cur = p;
    while (cur.id !== "trae") {
      if (seen.has(cur.id)) return "不能将成员交给自己或自己的下级";
      seen.add(cur.id);
      const parent = m.get(cur.parent);
      if (!parent) return "请为每位成员指定一位上级";
      if (parent.id !== "trae" && parent.env !== cur.env) return "跨环境交接请直接交由 TRAE 负责";
      cur = parent;
    }
  }
  return "";
}
export function readTeams(): Team[] {
  try {
    const a = JSON.parse(localStorage.getItem(library) || "[]");
    return a.filter((t: Team) => !validate(t));
  } catch {
    return [];
  }
}
export function chosen(): Team | undefined {
  try {
    const t = JSON.parse(localStorage.getItem(active) || "null");
    if (t && !validate(t)) return t;
  } catch {}
  return undefined;
}
export const workerGuide = "经 Hermes 指定会话在工程目录运行 work/agui-venv/Scripts/python.exe studio-v3/adapters/worker.py <claude_code 或 opencode> --task <工作单ID>，UTF-8 标准输入只提供本单授权的文本。成功后按该成员工作单ID登记 JSON 的 summary 原文，在父单另行汇总。失败如实登记，状态不明不得重发。";

// Only server-registered IDs are eligible. Transport details remain local and never become shell commands.
export const Connected = createContext<readonly string[]>(["trae"]);
export function assignment(t: Team, c: Config, eligible: readonly string[]) {
  const ready = new Set<string>(["trae"]);
  for (let i = 0; i < t.people.length; i++)
    for (const person of t.people) {
      const registered = catalog.find((x) => x.id === person.id);
      if (
        registered &&
        eligible.includes(person.id) &&
        person.env === registered.env &&
        person.protocol === registered.protocol &&
        person.endpoint === registered.endpoint &&
        ready.has(person.parent)
      )
        ready.add(person.id);
    }
  const peers = t.people.filter((x) => ready.has(x.id));
  const allowed_agents = peers.map((x) => x.id).filter(known);
  const missing = t.people.filter((x) => !allowed_agents.some((id) => id === x.id));
  const chain = peers
    .map(
      (p) =>
        p.name +
        " [" +
        p.id +
        "]" +
        (p.parent ? " ← " + p.parent : "") +
        " · " +
        p.role +
        " · " +
        p.ability +
        " · " +
        p.env +
        " · " +
        p.tools +
        " · " +
        p.access +
        " · " +
        p.timeout +
        "s × " +
        p.parallel,
    )
    .join("\n");
  const adapter = peers.some((p) => ["claude_code", "opencode"].includes(p.id))
    ? "\n" + workerGuide
    : "";
  return {
    allowed_agents,
    missing,
    execution_arrangement:
      c.execution_arrangement.split("\n\n〔OPC 团队〕")[0] +
      "\n\n〔OPC 团队〕" +
      t.name +
      "\n" +
      chain +
      adapter +
      "\n按实际可用性执行并记录 parent_id。缺少权限或执行失败时暂停说明，不代填结果。云端外发需单独确认。每个影响交付的答复在原文中标注问题编号、答复原文和相关工作单编号。",
  };
}
