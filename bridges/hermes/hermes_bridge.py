"""Local stdio MCP adapter for configured Hermes Desktop sessions.

Uses Hermes' supported shared-gateway CLI. No API keys or replacement models.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
import uuid
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
WORK = ROOT.parents[1] / "work" / "hermes-bridge-state"
JOBS = WORK / "jobs"
LOCKS = WORK / "locks"
HERMES = Path(os.getenv("OPC_HERMES_EXE", str(Path(os.getenv("LOCALAPPDATA",".")) / "Microsoft/WindowsApps/hermes.exe")))
def configured_sessions():
    path = WORK / "sessions.json"
    if not path.is_file():
        return {}
    values=json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(values,dict):
        raise ValueError("sessions.json must be an object")
    ids=set()
    for alias,item in values.items():
        if not re.fullmatch(r"[a-zA-Z0-9_][a-zA-Z0-9_-]{0,47}",alias) or not isinstance(item,dict):
            raise ValueError("Invalid session alias")
        sid=item.get("session_id")
        if not isinstance(sid,str) or not re.fullmatch("[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}",sid) or sid in ids:
            raise ValueError("Invalid or duplicate Hermes session id")
        ids.add(sid)
    return {k:{"name":str(v.get("name",k)), "session_id":v["session_id"]} for k,v in values.items()}

SESSIONS = configured_sessions()
TERMINAL = {"completed", "failed", "rejected", "interrupted"}


def now():
    return datetime.now(timezone.utc).isoformat()


def initialise():
    JOBS.mkdir(parents=True, exist_ok=True)
    LOCKS.mkdir(parents=True, exist_ok=True)


def job_dir(task_id: str) -> Path:
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]{0,79}", task_id):
        raise ValueError("task_id 必须为 1–80 位字母、数字、下划线或短横线，且以字母或数字开头")
    return JOBS / task_id


def atomic_json(path: Path, data: dict):
    temp = path.with_name(path.name + "." + uuid.uuid4().hex + ".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(temp, path)


def read_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def process_alive(pid: int) -> bool:
    # os.kill(pid, 0) is unsafe on Windows; use a read-only process query.
    import ctypes
    from ctypes import wintypes
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
    kernel.OpenProcess.restype = wintypes.HANDLE
    kernel.GetExitCodeProcess.argtypes = [wintypes.HANDLE, ctypes.POINTER(wintypes.DWORD)]
    kernel.CloseHandle.argtypes = [wintypes.HANDLE]
    handle = kernel.OpenProcess(0x1000, False, pid)
    if not handle:
        return ctypes.get_last_error() == 5  # Access denied is not proof of death.
    try:
        code = wintypes.DWORD()
        return not kernel.GetExitCodeProcess(handle, ctypes.byref(code)) or code.value == 259
    finally:
        kernel.CloseHandle(handle)


def public_status(task_id: str) -> dict:
    directory = job_dir(task_id)
    if not (directory / "request.json").exists():
        return {"task_id": task_id, "status": "not_found"}
    request = read_json(directory / "request.json")
    status_path = directory / "status.json"
    status = read_json(status_path) if status_path.exists() else {"status": "starting"}
    if status["status"] not in TERMINAL:
        pid = status.get("worker_pid")
        worker_path = directory / "worker.json"
        if not pid and worker_path.exists():
            pid = read_json(worker_path).get("pid")
        if pid and not process_alive(pid):
            status = {**status, "status": "interrupted", "error": "桥接进程已停止；Hermes 内的执行结果尚不确定。保留会话锁，勿自动重发，请先检查原会话。"}
    return {"task_id": task_id, "session_alias": request["session_alias"],
            "session_id": SESSIONS[request["session_alias"]]["session_id"],
            "session_name": SESSIONS[request["session_alias"]]["name"],
            "created_at": request["created_at"], **status}


def submit(session_alias: str, task_id: str, prompt: str) -> dict:
    initialise()
    if not HERMES.is_absolute() or not HERMES.is_file():
        raise ValueError("Set OPC_HERMES_EXE to an installed Hermes executable")
    if session_alias not in SESSIONS:
        raise ValueError("session_alias 未配置，请检查 sessions.json")
    if not prompt.strip() or len(prompt) > 100000:
        raise ValueError("prompt 不能为空且不能超过 100000 个字符")
    directory = job_dir(task_id)
    digest = hashlib.sha256(prompt.encode("utf-8")).hexdigest()
    request = {"task_id": task_id, "session_alias": session_alias,
               "prompt_sha256": digest, "created_at": now()}
    try:
        directory.mkdir()
    except FileExistsError:
        saved_path = directory / "request.json"
        if not saved_path.exists():
            return {"task_id": task_id, "status": "starting", "message": "同编号请求正在初始化，请查询状态，不要更换编号重发"}
        saved = read_json(saved_path)
        if saved["session_alias"] != session_alias or saved["prompt_sha256"] != digest:
            raise ValueError("同一个 task_id 已用于不同请求；请勿覆盖")
        return {**public_status(task_id), "deduplicated": True}
    (directory / "prompt.txt").write_text(prompt, encoding="utf-8")
    atomic_json(directory / "request.json", request)
    lock = LOCKS / (session_alias + ".lock")
    try:
        with lock.open("x", encoding="utf-8") as handle:
            json.dump({"task_id": task_id, "created_at": now()}, handle)
    except FileExistsError:
        atomic_json(directory / "status.json", {"status": "rejected", "error": "该共享会话已有桥接任务。先等待其结束，再用新的 task_id 提交。", "finished_at": now()})
        return public_status(task_id)
    try:
        atomic_json(directory / "status.json", {"status": "queued"})
        with (directory / "worker.log").open("ab") as log:
            worker = subprocess.Popen([sys.executable, str(Path(__file__).resolve()), "--worker", task_id],
                                      stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                                      cwd=str(ROOT), creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
                                      close_fds=True)
        atomic_json(directory / "worker.json", {"pid": worker.pid})
        # Worker owns all subsequent status changes; do not overwrite them here.
        return {**public_status(task_id), "worker_pid": worker.pid}
    except Exception as exc:
        atomic_json(directory / "status.json", {"status": "failed", "error": str(exc), "finished_at": now()})
        lock.unlink(missing_ok=True)
        return public_status(task_id)


def run_worker(task_id: str):
    directory = job_dir(task_id)
    request = read_json(directory / "request.json")
    alias = request["session_alias"]
    session_id = SESSIONS[alias]["session_id"]
    lock = LOCKS / (alias + ".lock")
    started = time.monotonic()
    state = {"status": "running", "started_at": now(), "worker_pid": os.getpid()}
    atomic_json(directory / "status.json", state)
    try:
        env = {**{k:v for k,v in os.environ.items() if not k.startswith("OPC_GROK_")}, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1"}
        flags = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
        # Windows cold starts can include a one-minute wait for optional MCP tools.
        startup_budget = 120
        try:
            ready = subprocess.run([str(HERMES), "gateway", "ensure", "--json", "--timeout", str(startup_budget)],
                                   capture_output=True, encoding="utf-8", errors="replace", env=env,
                                   creationflags=flags, timeout=startup_budget + 30)
        except subprocess.TimeoutExpired:
            raise RuntimeError("Hermes 网关启动超过 150 秒，未发送任务。请先检查网关状态。") from None
        try:
            reply = json.loads(ready.stdout)
            if not isinstance(reply, dict):
                reply = {}
        except ValueError:
            reply = {}
        gateway = {"state": reply.get("state"), "reason_code": reply.get("reason_code"),
                   "exit_code": ready.returncode, "budget_seconds": startup_budget,
                   "elapsed_seconds": round(time.monotonic() - started, 2)}
        atomic_json(directory / "gateway.log", gateway)
        if ready.returncode or gateway["state"] != "ready":
            raise RuntimeError(f"Hermes 网关未就绪 (exit={ready.returncode})；见本地 gateway.log。任务未发送。")
        command = [str(HERMES), "chat", "--resume", session_id, "--oneshot",
                   "--query-file", str(directory / "prompt.txt"), "--format", "stream-json"]
        terminal = None
        with (directory / "events.jsonl").open("w", encoding="utf-8") as output, (directory / "stderr.log").open("w", encoding="utf-8") as errors:
            process = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=errors,
                                       encoding="utf-8", errors="replace", env=env,
                                       creationflags=flags, cwd=str(ROOT))
            state["hermes_pid"] = process.pid
            atomic_json(directory / "status.json", state)
            for line in process.stdout:
                output.write(line)
                output.flush()
                try:
                    event = json.loads(line)
                except json.JSONDecodeError:
                    continue
                if event.get("type") == "result":
                    terminal = event
            code = process.wait()
        if terminal is None:
            raise RuntimeError(f"Hermes 未返回终态结果 (process exit={code})；不能判定成功，勿自动重试。")
        if terminal.get("session_id") != session_id:
            raise RuntimeError("返回的 session_id 与所选共享会话不符；请检查日志，勿自动重试。")
        success = code == 0 and terminal.get("exit_code") == 0 and not terminal.get("error")
        atomic_json(directory / "status.json", {**state,
                    "status": "completed" if success else "failed", "finished_at": now(),
                    "duration_seconds": round(time.monotonic() - started, 2),
                    "process_exit_code": code, "result_exit_code": terminal.get("exit_code"),
                    "text": terminal.get("text", ""), "tokens": terminal.get("tokens", {}),
                    "error": terminal.get("error")})
    except Exception as exc:
        atomic_json(directory / "status.json", {**state, "status": "failed", "finished_at": now(), "error": str(exc)})
    finally:
        if lock.exists() and read_json(lock).get("task_id") == task_id:
            lock.unlink()


def serve():
    from mcp.server import MCPServer
    initialise()
    mcp = MCPServer("Hermes shared sessions", instructions="向现有 Hermes Desktop 会话提交任务，保留其上下文。提交后必须查询终态；queued/running 不代表完成。相同 task_id 去重，不要因等待而更换编号重发。")

    @mcp.tool()
    def list_hermes_sessions() -> dict:
        """列出已获用户选择的现有 Hermes 共享会话及别名。"""
        return {"sessions": [{"alias": alias, **value} for alias, value in SESSIONS.items()]}

    @mcp.tool()
    def submit_hermes_task(session_alias: str, task_id: str, prompt: str) -> dict:
        """提交到指定原会话。先列出可用别名。task_id 每任务唯一，相同编号和内容可安全重试提交。每会话桥接任务串行。返回后用 wait/get 查询。"""
        return submit(session_alias, task_id, prompt)

    @mcp.tool()
    def get_hermes_task(task_id: str) -> dict:
        """获取任务状态、真实 Hermes 会话 ID、最终文本和用量；不会重发任务。"""
        return public_status(task_id)

    @mcp.tool()
    def wait_hermes_task(task_id: str, wait_seconds: int = 15) -> dict:
        """等待最多 25 秒后返回状态。未结束可继续等待；只有 completed 表示成功。"""
        if not 0 <= wait_seconds <= 25:
            raise ValueError("wait_seconds 必须为 0–25")
        deadline = time.monotonic() + wait_seconds
        while True:
            state = public_status(task_id)
            if state["status"] in TERMINAL or state["status"] == "not_found" or time.monotonic() >= deadline:
                return state
            time.sleep(0.25)

    mcp.run(transport="stdio")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--worker")
    args = parser.parse_args()
    if args.worker:
        run_worker(args.worker)
    else:
        serve()
