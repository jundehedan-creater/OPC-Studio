"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const crypto = require("node:crypto");
const {validateProject, probeCommands, probeCompatibility, taskPrompt, DispatchRunner, SEND_COMMAND, IDLE_COMMAND} = require("../lib/core");

function fixture(overrides = {}) {
  const calls = [], journal = new Set();
  let allocated = false;
  const dispatch = {id: "dispatch_fixture", task_id: "task_fixture", attempt_id: "attempt_fixture",
    attempt_token: "fixture-attempt-capability-do-not-log"};
  const client = {async call(method, route, body) {
    calls.push({method, route, body});
    if (route === "/v1/dispatch/status") return {pending_count: allocated ? 0 : 1};
    if (route === "/v1/dispatch/next") {
      if (overrides.nextError) throw new Error("fixture-service-secret");
      if (allocated) return {dispatch: null};
      allocated = true; return {dispatch};
    }
    if (body.phase === "started") return {dispatch: {state: overrides.startState || "sending",
      ...(overrides.startState === "blocked" ? {reason_code: "task_not_queued"} : {})},
      invoke_allowed: overrides.allowInvoke !== false};
    if (body.phase === "returned" && overrides.returnError) throw new Error("fixture-service-secret");
    return {dispatch: {state: body.phase === "returned" ? "submitted" : "unknown"}};
  }};
  const commands = {async getCommands() { return overrides.missing ? [] : [SEND_COMMAND, IDLE_COMMAND]; },
    async executeCommand(name, ...args) {
      calls.push({command: name, args});
      if (name === IDLE_COMMAND) return {idle: overrides.idle !== false};
      if (overrides.missing && Array.isArray(args[0]) && args[0].length === 0) throw new Error("command not found");
      assert.ok(journal.has(dispatch.id), "Public at-most-once journal is durable before command");
      if (overrides.commandError) throw new Error("fixture-attempt-capability-do-not-log");
      if (overrides.hang) return new Promise(() => {});
      return overrides.receipt === undefined ? {sessionId: "session_fixture"} : overrides.receipt;
    }};
  const runner = new DispatchRunner({client, commands, projectRoot: path.resolve("project-fixture"),
    clientId: "client_fixture", compatible: {ok: true, fingerprint: "0".repeat(64)},
    journal: {async has(id) { return journal.has(id); }, async markStarted(id) { journal.add(id); }},
    commandTimeoutMs: 10, ...overrides.runner});
  return {calls, client, runner, dispatch, journal};
}

test("workspace requires explicit enable, trust and exact single folder", () => {
  const root = path.resolve("fixture");
  assert.equal(validateProject({}, [root], true).enabled, false);
  assert.equal(validateProject({enabled:true, projectRoot:root}, [root], false).enabled, false);
  assert.equal(validateProject({enabled:true, projectRoot:root}, [root, root], true).enabled, false);
  assert.equal(validateProject({enabled:true, projectRoot:root}, [root + "-other"], true).enabled, false);
  assert.equal(validateProject({enabled:true, projectRoot:root}, [root], true).enabled, true);
});

test("only the two reviewed TRAE CN modules map to a version", () => {
  const {reviewedVersion} = require("../lib/core");
  assert.equal(reviewedVersion("d09ede43d25ea51d421544663726c3a23b9a33f1503409cc2fb4c74ea4c8abf3"), "3.4.28");
  assert.equal(reviewedVersion("515a90ede73c54e30d1c31c544ae5e07361585ee1eac854db14501c39ab63835"), "3.4.30");
  assert.equal(reviewedVersion(undefined), null);
  assert.equal(reviewedVersion("3.4.30"), null);
});

test("unsupported module cannot be accepted just because command names exist", async () => {
  let inspectedCommands = false;
  const result = await probeCompatibility({appRoot:path.resolve("app-fixture"),
    fs:{stat:async()=>({isFile:()=>true,size:1}), readFile:async()=>Buffer.from("changed")},
    commands:{getCommands:async()=>{inspectedCommands=true;return [SEND_COMMAND,IDLE_COMMAND];}}});
  assert.equal(result.ok, false); assert.equal(result.reason, "unsupported_version");
  assert.equal(result.fingerprint, crypto.createHash("sha256").update("changed").digest("hex"));
  assert.equal(inspectedCommands, false);
});

test("prompt carries exact target only, no attempt capability or user task payload", () => {
  const prompt=taskPrompt("task_fixture", path.resolve("project-fixture"));
  assert.match(prompt,/claim_workbench_task\(task_id="task_fixture"/);
  assert.match(prompt,/get_workbench_task/);
  assert.ok(prompt.length < 1600);
  assert.ok(!prompt.includes("fixture-attempt-capability"));
  assert.throws(()=>taskPrompt("../task", "/fixture"));
});

test("explicit outbox invokes once after started authorization and public journal", async () => {
  const {runner,calls,dispatch}=fixture();
  await runner.refreshPending();
  await Promise.all([runner.pump(),runner.pump(),runner.pump()]);
  runner.pending=true; await runner.pump();
  assert.equal(calls.filter(x=>x.command===SEND_COMMAND).length,1);
  const started=calls.findIndex(x=>x.body?.phase==="started"), invoked=calls.findIndex(x=>x.command===SEND_COMMAND);
  assert.ok(started < invoked);
  const invocation=calls[invoked];
  assert.deepEqual(invocation.args[1],{newSession:true});
  assert.equal(invocation.args[0].length,1);
  assert.ok(!JSON.stringify(invocation).includes(dispatch.attempt_token));
  assert.equal(runner.session,"session_fixture");
  assert.equal(calls.filter(x=>x.body?.phase==="returned").length,1);
  assert.equal(calls.some(x=>/coordinator\/claim/.test(x.route||"")),false);
});

test("idle extension with no explicit pending request never invokes even status command", async () => {
  const {runner,calls}=fixture();
  await runner.pump();
  assert.equal(calls.length,0);
});

test("native busy preserves pending request without reserving or model invocation", async () => {
  const {runner,calls}=fixture({idle:false});runner.pending=true;
  await runner.pump();await runner.pump();
  assert.equal(runner.pending,true);assert.equal(runner.reason,"busy");
  assert.equal(calls.some(x=>x.route==="/v1/dispatch/next"),false);
  assert.equal(calls.some(x=>x.command===SEND_COMMAND),false);
  assert.equal(runner.heartbeatBody("fixture").ready,false);
});

test("lost reservation response halts instead of retrying a side effect", async () => {
  const {runner,calls}=fixture({nextError:true});runner.pending=true;
  await runner.pump();await runner.pump();
  assert.equal(calls.filter(x=>x.route==="/v1/dispatch/next").length,1);
  assert.equal(calls.some(x=>x.command===SEND_COMMAND),false);
  assert.equal(runner.halted,true);assert.equal(runner.reason,"delivery_unknown");
});

for (const [name,options] of [
  ["command rejects",{commandError:true}], ["receipt absent",{receipt:{}}],
  ["result report lost",{returnError:true}], ["command timeout",{hang:true}],
]) test(`${name} stays unknown and never repeats Agent call`,async()=>{
  const {runner,calls}=fixture(options);runner.pending=true;
  await runner.pump();await runner.pump();
  assert.equal(calls.filter(x=>x.command===SEND_COMMAND).length,1);
  assert.equal(runner.halted,true);assert.equal(runner.reason,"delivery_unknown");
  assert.equal(calls.filter(x=>x.body?.phase==="unknown").length,1);
  assert.ok(!JSON.stringify(runner.heartbeatBody("fixture")).includes("fixture-attempt"));
});

test("repeated started response is not permission to call command twice",async()=>{
  const {runner,calls}=fixture({allowInvoke:false});runner.pending=true;
  await runner.pump();assert.equal(calls.some(x=>x.command===SEND_COMMAND),false);
});

test("task cancelled between reserve and start never invokes Agent",async()=>{
  const {runner,calls}=fixture({startState:"blocked",allowInvoke:false});runner.pending=true;
  await runner.pump();assert.equal(calls.some(x=>x.command===SEND_COMMAND),false);
  assert.equal(runner.reason,"task_not_queued");
  assert.equal(calls.some(x=>x.body?.phase==="unknown"),false);
});

test("persistent public journal blocks replay even if a stale client receives a started authorization",async()=>{
  const {runner,calls,dispatch,journal}=fixture();journal.add(dispatch.id);runner.pending=true;
  await runner.pump();assert.equal(calls.some(x=>x.command===SEND_COMMAND),false);
  assert.equal(runner.halted,true);
});

test("missing command blocks before command start and no fallback keyboard route exists",async()=>{
  const {runner,calls}=fixture({missing:true});runner.pending=true;
  await runner.pump();assert.equal(calls.some(x=>x.command===SEND_COMMAND&&x.args?.[0]?.length>0),false);
  assert.equal(calls.some(x=>x.body?.phase==="started"),false);
  assert.equal(calls.find(x=>x.body?.phase==="blocked").body.reason_code,"command_missing");
});

test("exact empty-input rejection proves hidden command without any prompt or model",async()=>{
  const calls=[];
  const result=await probeCommands({getCommands:async()=>[],executeCommand:async(name,...args)=>{
    calls.push({name,args});
    if(name===SEND_COMMAND){assert.deepEqual(args,[[]]);throw new Error("no inputs provided");}
    assert.equal(name,IDLE_COMMAND);return {idle:true};
  }});
  assert.equal(result.send_command_available,true);assert.equal(result.idle_command_available,true);
  assert.equal(result.send_command_listed,false);assert.equal(result.send_empty_probe_confirmed,true);
  assert.equal(result.idle_probe_confirmed,true);assert.equal(calls.length,2);
});

test("unknown command or an unexpected rejection never passes callable probe",async()=>{
  for(const message of ["command not found","not-login","some no inputs provided detail"]){
    const result=await probeCommands({getCommands:async()=>[],executeCommand:async()=>{throw new Error(message);}});
    assert.equal(result.send_command_available,false);assert.equal(result.idle_command_available,false);
  }
});
