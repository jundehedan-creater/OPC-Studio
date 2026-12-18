"use strict";

const vscode = require("vscode");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const {validateProject, probeCompatibility, DispatchRunner, reviewedVersion} = require("./lib/core");
const {createClient} = require("./lib/transport");

let active = null;
let output = null;

function safeLog(code) {
  // Only fixed codes, never backend bodies, exception strings or credentials.
  if (/^[a-z_]+$/.test(code)) output?.appendLine(code);
}

function appRoot() {
  return typeof vscode.env.appRoot === "string" ? vscode.env.appRoot
    : path.join(path.dirname(process.execPath), "resources", "app");
}

async function makeJournal(context, projectRoot) {
  const key = "started-attempts:" + crypto.createHash("sha256").update(projectRoot).digest("hex");
  return {
    async has(id) { return Object.hasOwn(context.globalState.get(key, {}), id); },
    async markStarted(id, attemptId) {
      const entries = context.globalState.get(key, {});
      entries[id] = {attempt_id: attemptId, state: "started"};
      const keys = Object.keys(entries);
      for (const stale of keys.slice(0, Math.max(0, keys.length - 1000))) delete entries[stale];
      await context.globalState.update(key, entries);
    },
  };
}

function settings() {
  const folders = vscode.workspace.workspaceFolders || [];
  const config = vscode.workspace.getConfiguration("opcWorkbenchDispatch", folders[0]?.uri);
  return validateProject({enabled: config.get("enabled", false), projectRoot: config.get("projectRoot", "")},
    folders.map(folder => folder.uri.fsPath), vscode.workspace.isTrusted);
}

async function start(context) {
  await stop();
  const config = settings();
  if (!config.enabled) { safeLog(config.reason); return; }
  const probeDeadline = Date.now() + 60000;
  const abort = new AbortController();
  const instance = {abort, runner: null, timers: [], projectRoot: config.projectRoot, status: "starting"};
  active = instance;
  const compatible = await probeCompatibility({fs, appRoot: appRoot(), commands: vscode.commands});
  if (abort.signal.aborted) return;
  let client;
  try {
    // Exact trusted workspace path only. No process.env or user profile scan.
    const token = (await fs.readFile(path.join(config.projectRoot, "work/backend/server-token.txt"), "utf8")).trim();
    client = createClient({token});
  } catch { instance.status = "configuration_error"; safeLog("configuration_error"); return; }
  if (abort.signal.aborted) return;
  instance.client = client;
  const clientKey = "client-id:" + crypto.createHash("sha256").update(config.projectRoot).digest("hex");
  let clientId = context.globalState.get(clientKey);
  if (typeof clientId !== "string" || !/^[A-Za-z0-9_-]{1,100}$/.test(clientId)) {
    clientId = crypto.randomUUID();
    await context.globalState.update(clientKey, clientId);
  }
  if (abort.signal.aborted) return;
  instance.runner = new DispatchRunner({client, commands: vscode.commands, projectRoot: config.projectRoot,
    clientId, compatible, signal: abort.signal, journal: await makeJournal(context, config.projectRoot),
    onChange: () => { instance.status = instance.runner.reason; }});
  instance.status = instance.runner.reason;
  const writeCapabilities = async (result, pending) => {
    const flags = {workspace_scope_matches: true, workspace_trusted: vscode.workspace.isTrusted === true,
      fingerprint_matches: reviewedVersion(result.fingerprint) !== null,
      reviewed_chat_version: reviewedVersion(result.fingerprint),
      command_list_checked: result.capabilities?.command_list_checked === true,
      send_command_available: result.capabilities?.send_command_available === true,
      idle_command_available: result.capabilities?.idle_command_available === true,
      send_command_listed: result.capabilities?.send_command_listed === true,
      idle_command_listed: result.capabilities?.idle_command_listed === true,
      send_empty_probe_confirmed: result.capabilities?.send_empty_probe_confirmed === true,
      idle_probe_confirmed: result.capabilities?.idle_probe_confirmed === true,
      probe_pending: pending, ready: result.ok === true};
    try {
      const file = path.join(config.projectRoot, "work/verification/dispatch-extension-capabilities.json");
      await fs.mkdir(path.dirname(file), {recursive: true});
      await fs.writeFile(file + ".tmp", JSON.stringify(flags, null, 2), "utf8");
      await fs.rename(file + ".tmp", file);
    } catch { safeLog("capability_diagnostic_unavailable"); }
  };
  const appVersion = `TRAE CN module ${reviewedVersion(compatible.fingerprint) ?? "unverified"}; vscode API ${vscode.version}`.slice(0, 80);
  const heartbeat = async () => {
    if (abort.signal.aborted) return;
    try { await client.call("POST", "/v1/dispatch/bridge", instance.runner.heartbeatBody(appVersion)); }
    catch { instance.status = "backend_unavailable"; }
  };
  instance.heartbeat = heartbeat;
  await heartbeat();
  instance.timers.push(setInterval(heartbeat, 10000));
  const connectEvents = () => {
    if (instance.eventsStarted || abort.signal.aborted) return;
    instance.eventsStarted = true;
    let cursor = 0;
    const pump = () => { void instance.runner.pump(); };
    // Only explicit pending work causes native status inspection, never model polling.
    instance.timers.push(setInterval(pump, 5000));
    void (async () => {
      let delay = 500;
      while (!abort.signal.aborted) {
        try {
          await instance.runner.refreshPending();
          pump();
          await client.events(cursor, {signal: abort.signal,
            onCursor: value => { cursor = Math.max(cursor, value); },
            onEvent: event => {
              if (typeof event?.kind === "string" && event.kind.startsWith("dispatch.")) {
                void instance.runner.refreshPending().then(pump).catch(() => {});
              }
            }});
          delay = 500;
        } catch { instance.status = "backend_unavailable"; delay = Math.min(delay * 2, 10000); }
        if (!abort.signal.aborted) await new Promise(resolve => {
          const timer = setTimeout(done, delay);
          function done() { clearTimeout(timer); abort.signal.removeEventListener("abort", done); resolve(); }
          abort.signal.addEventListener("abort", done, {once: true});
        });
      }
    })();
  };
  await writeCapabilities(compatible, !compatible.ok && compatible.reason === "command_missing");
  if (compatible.ok) { connectEvents(); return; }
  safeLog(compatible.reason);
  if (compatible.reason !== "command_missing") return;
  // Native command registration can lag extension activation. Only enumerate
  // commands for at most 60 seconds; never open a chat or send a probe prompt.
  const reprobe = async () => {
    if (abort.signal.aborted) return;
    const result = await probeCompatibility({fs, appRoot: appRoot(), commands: vscode.commands});
    if (abort.signal.aborted) return;
    instance.runner.compatible = result;
    instance.runner.reason = result.reason;
    instance.status = result.reason;
    const again = !result.ok && result.reason === "command_missing" && Date.now() < probeDeadline;
    await writeCapabilities(result, again);
    await heartbeat();
    if (result.ok) { connectEvents(); return; }
    if (again) instance.timers.push(setTimeout(() => { void reprobe(); }, 2000));
  };
  instance.timers.push(setTimeout(() => { void reprobe(); }, 2000));
}

async function stop() {
  const instance = active;
  active = null;
  if (!instance) return;
  instance.abort.abort();
  for (const timer of instance.timers) clearInterval(timer);
  if (instance.client && instance.runner) {
    // Best effort only; no command is sent during shutdown.
    try { await instance.client.call("POST", "/v1/dispatch/bridge", instance.runner.heartbeatBody("extension shutdown")); }
    catch { /* A missing shutdown heartbeat expires after backend TTL. */ }
  }
}

function activate(context) {
  output = vscode.window.createOutputChannel("OPC Dispatch");
  context.subscriptions.push(output,
    vscode.commands.registerCommand("opcWorkbenchDispatch.status", () => {
      const status = active?.status || "disabled";
      void vscode.window.showInformationMessage(`OPC 派发连接：${status}。连接状态不等于 TRAE 已签收；签收以工作台记录为准。`);
    }),
    vscode.commands.registerCommand("opcWorkbenchDispatch.reconnect", () => start(context)),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration("opcWorkbenchDispatch")) void start(context);
    }));
  void start(context).catch(() => safeLog("activation_failed"));
}

function deactivate() { return stop(); }

module.exports = {activate, deactivate};
