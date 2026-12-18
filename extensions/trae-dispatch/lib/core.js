"use strict";

const crypto = require("node:crypto");
const path = require("node:path");

const SEND_COMMAND = "icube.chat.sendToAgentNonBlocking";
const IDLE_COMMAND = "icube.chat.getWindowTaskState";
// Only reviewed chat modules are allowed to reach either native command.
const CHAT_MODULES = new Map([
  ["d09ede43d25ea51d421544663726c3a23b9a33f1503409cc2fb4c74ea4c8abf3", "3.4.28"],
  ["515a90ede73c54e30d1c31c544ae5e07361585ee1eac854db14501c39ab63835", "3.4.30"],
]);
function reviewedVersion(fingerprint) {
  return CHAT_MODULES.get(fingerprint) ?? null;
}
const MODULE_RELATIVE_PATH = "node_modules/@byted-icube/ai-modules-chat/dist/index.mjs";
const ID = /^[A-Za-z0-9_-]{1,100}$/;

async function sendCommandCallable(commands, available) {
  if (available.includes(SEND_COMMAND)) return {available: true, empty_probe_confirmed: false};
  try {
    // The pinned native handler rejects [] before login/view/session/model
    // access. Only that exact error proves callable registration.
    await commands.executeCommand(SEND_COMMAND, []);
  } catch (error) {
    if (error?.message === "no inputs provided" || error?.message === "Error: no inputs provided") {
      return {available: true, empty_probe_confirmed: true};
    }
  }
  return {available: false, empty_probe_confirmed: false};
}

async function probeCommands(commands) {
  const available = await commands.getCommands(false);
  const send = await sendCommandCallable(commands, available);
  let idleAvailable = available.includes(IDLE_COMMAND);
  let idleProbeConfirmed = false;
  if (!idleAvailable) {
    try {
      const idle = await commands.executeCommand(IDLE_COMMAND);
      idleProbeConfirmed = Boolean(idle && typeof idle.idle === "boolean");
      idleAvailable = idleProbeConfirmed;
    } catch { /* Unknown command remains unavailable. */ }
  }
  return {command_list_checked: true, send_command_listed: available.includes(SEND_COMMAND),
    idle_command_listed: available.includes(IDLE_COMMAND), send_command_available: send.available,
    idle_command_available: idleAvailable, send_empty_probe_confirmed: send.empty_probe_confirmed,
    idle_probe_confirmed: idleProbeConfirmed};
}

function validateProject(settings, folders, trusted, platform = process.platform) {
  if (!settings.enabled) return {enabled: false, reason: "disabled"};
  if (!trusted || folders.length !== 1 || !path.isAbsolute(settings.projectRoot || "")) {
    return {enabled: false, reason: "configuration_error"};
  }
  const normalize = value => {
    const full = path.resolve(value).replace(/[\\/]+$/, "");
    return platform === "win32" ? full.toLowerCase() : full;
  };
  if (normalize(folders[0]) !== normalize(settings.projectRoot)) {
    return {enabled: false, reason: "configuration_error"};
  }
  if (/[\r\n]/.test(settings.projectRoot)) return {enabled: false, reason: "configuration_error"};
  return {enabled: true, reason: "ready", projectRoot: path.resolve(settings.projectRoot)};
}

async function probeCompatibility({fs, appRoot, commands}) {
  try {
    if (!path.isAbsolute(appRoot || "")) return {ok: false, reason: "unsupported_version"};
    const module = path.join(appRoot, MODULE_RELATIVE_PATH);
    const stat = await fs.stat(module);
    if (!stat.isFile() || stat.size > 30 * 1024 * 1024) return {ok: false, reason: "unsupported_version"};
    const fingerprint = crypto.createHash("sha256").update(await fs.readFile(module)).digest("hex");
    if (!reviewedVersion(fingerprint)) return {ok: false, reason: "unsupported_version", fingerprint};
    const capabilities = await probeCommands(commands);
    if (!capabilities.send_command_available || !capabilities.idle_command_available) {
      return {ok: false, reason: "command_missing", fingerprint, capabilities};
    }
    return {ok: true, reason: "ready", fingerprint, capabilities};
  } catch {
    return {ok: false, reason: "unsupported_version"};
  }
}

function taskPrompt(taskId, projectRoot) {
  if (!ID.test(taskId) || /[\r\n]/.test(projectRoot)) throw new Error("invalid_dispatch_target");
  // No task prompt, service credential or lease is embedded in the native chat.
  return `你是 OPC 工作台幕僚长 TRAE。工程目录：${projectRoot}。\n`
    + `工作台已显式派发已有任务 ${taskId}，请先 workbench_connection_status，`
    + `再用 opc-workbench MCP 的 claim_workbench_task(task_id="${taskId}",wait_seconds=0,lease_seconds=1800)签收。`
    + "只签收此编号，不创建新任务、不改领其他任务，不直接HTTP绕过MCP。保存返回租约供工具调用，不在聊天、日志或文件中输出。"
    + "用 get_workbench_task 读取该任务全文和已生效配置，遵守思考强度、允许Agent、预算及人工确认点，真实执行、登记实际产物并验收回传。"
    + "需要人工回答时只ask一次，再用同task/lease/question调用wait_workbench_user；没有答案不能自行代答。"
    + "委派必须真实调用已有桥接并保留原任务编号，登记派工不算真实执行。"
    + "若已被签收、工具缺失、租约丢失或投递不明，如实核对原任务并停止，不能重复投递。"
    + "本次只处理此项，结束后等待工作台下次显式派发，不持续领取、不创建定时任务。";
}

class DispatchRunner {
  constructor({client, commands, projectRoot, clientId, compatible, signal,
    journal = {has: async () => false, markStarted: async () => {}}, commandTimeoutMs = 30000,
    onChange = () => {}}) {
    this.client = client;
    this.commands = commands;
    this.projectRoot = projectRoot;
    this.clientId = clientId;
    this.compatible = compatible;
    this.signal = signal;
    this.onChange = onChange;
    this.journal = journal;
    this.commandTimeoutMs = commandTimeoutMs;
    this.running = false;
    this.pending = false;
    this.halted = false;
    this.reason = compatible.ok ? "ready" : compatible.reason;
    this.session = null;
  }

  async nativeIdle() {
    if (!this.compatible.ok || this.signal?.aborted) return false;
    const result = await this.commands.executeCommand(IDLE_COMMAND);
    if (!result || typeof result.idle !== "boolean") throw new Error("invalid_native_state");
    return result.idle;
  }

  async refreshPending() {
    const result = await this.client.call("GET", "/v1/dispatch/status");
    this.pending = result.pending_count > 0;
    this.onChange();
    return result;
  }

  async bestEffortUnknown(dispatch, code) {
    try {
      await this.client.call("POST", `/v1/dispatch/${dispatch.id}/attempt`, {
        attempt_token: dispatch.attempt_token, phase: "unknown", reason_code: code,
      });
    } catch { /* Ambiguous state remains durable on the backend, never resent. */ }
  }

  async pump() {
    if (this.running || this.halted || !this.compatible.ok || this.signal?.aborted || !this.pending) return;
    this.running = true;
    let dispatch = null;
    let started = false;
    try {
      // Only a pending explicit outbox item causes native status inspection.
      if (!await this.nativeIdle()) { this.reason = "busy"; return; }
      let next;
      try {
        next = await this.client.call("POST", "/v1/dispatch/next", {client_id: this.clientId});
      } catch {
        // A lost next response may already have reserved an item. Halt until
        // an explicit reconnect/status reconciliation, never retry this POST.
        this.halted = true;
        this.reason = "delivery_unknown";
        return;
      }
      dispatch = next.dispatch;
      if (!dispatch) { this.pending = false; this.reason = "ready"; return; }
      if (!ID.test(dispatch.id || "") || !ID.test(dispatch.task_id || "")
          || typeof dispatch.attempt_token !== "string" || !dispatch.attempt_token) {
        this.halted = true; this.reason = "delivery_unknown"; return;
      }
      if (this.signal?.aborted) {
        await this.client.call("POST", `/v1/dispatch/${dispatch.id}/attempt`, {
          attempt_token: dispatch.attempt_token, phase: "blocked", reason_code: "extension_disabled",
        });
        return;
      }
      const available = await this.commands.getCommands(false);
      const sendCallable = await sendCommandCallable(this.commands, available);
      if (!sendCallable.available) {
        await this.client.call("POST", `/v1/dispatch/${dispatch.id}/attempt`, {
          attempt_token: dispatch.attempt_token, phase: "blocked", reason_code: "command_missing",
        });
        this.reason = "command_missing"; this.halted = true; return;
      }
      const prepared = await this.client.call("POST", `/v1/dispatch/${dispatch.id}/attempt`, {
        attempt_token: dispatch.attempt_token, phase: "started",
      });
      const phase = prepared.dispatch?.state ?? prepared.state;
      if (phase === "blocked" && prepared.invoke_allowed === false) {
        this.reason = prepared.dispatch?.reason_code || "configuration_error";
        this.halted = true;
        return;
      }
      if (phase === "acknowledged") { this.reason = "ready"; await this.refreshPending(); return; }
      if (phase !== "sending" || prepared.invoke_allowed !== true) throw new Error("attempt_start_not_confirmed");
      started = true;
      if (this.signal?.aborted) throw new Error("disabled_after_start");
      if (await this.journal.has(dispatch.id)) throw new Error("attempt_already_in_journal");
      await this.journal.markStarted(dispatch.id, dispatch.attempt_id);
      // This is the sole Agent-triggering call. It is intentionally never
      // retried, even when its promise rejects or returns an invalid receipt.
      let timer;
      let receipt;
      try {
        receipt = await Promise.race([
          this.commands.executeCommand(SEND_COMMAND,
            [taskPrompt(dispatch.task_id, this.projectRoot)], {newSession: true}),
          new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("native_command_timeout")), this.commandTimeoutMs); }),
        ]);
      } finally { clearTimeout(timer); }
      if (!receipt || typeof receipt.sessionId !== "string" || !/^[A-Za-z0-9_-]{1,200}$/.test(receipt.sessionId)) {
        throw new Error("missing_native_receipt");
      }
      this.session = receipt.sessionId;
      await this.client.call("POST", `/v1/dispatch/${dispatch.id}/attempt`, {
        attempt_token: dispatch.attempt_token, phase: "returned", session_id: receipt.sessionId,
      });
      // Session receipt means submitted, not received/started/completed.
      this.reason = "ready";
      await this.refreshPending();
    } catch {
      if (dispatch) await this.bestEffortUnknown(dispatch, started ? "command_failed" : "delivery_unknown");
      this.halted = true;
      this.reason = "delivery_unknown";
    } finally {
      this.running = false;
      this.onChange();
    }
  }

  heartbeatBody(appVersion) {
    return {client_id: this.clientId, ready: this.compatible.ok && !this.halted && !this.signal?.aborted && this.reason === "ready",
      reason_code: this.signal?.aborted ? "disabled" : this.reason, protocol_version: 1,
      app_version: appVersion, ...(this.compatible.fingerprint ? {fingerprint: this.compatible.fingerprint} : {})};
  }
}

module.exports = {SEND_COMMAND, IDLE_COMMAND, reviewedVersion, MODULE_RELATIVE_PATH,
  validateProject, probeCommands, probeCompatibility, taskPrompt, DispatchRunner};
