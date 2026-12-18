"""TRAE tools for the workbench HTTP service. Requires the existing MCP SDK."""
import argparse
from functools import partial
import json
from pathlib import Path
import re
import time
from typing import Annotated
from urllib import error, request
from urllib.parse import urlencode, urlsplit

import anyio
from mcp.server.mcpserver.exceptions import ToolError
from pydantic import Field


class Client:
    def __init__(self, url, token_file):
        parsed = urlsplit(url)
        if parsed.scheme != "http" or parsed.hostname != "127.0.0.1" or parsed.path not in ("", "/") or parsed.query or parsed.fragment or parsed.username:
            raise ValueError("工作台 MCP 只连接本机 127.0.0.1 HTTP 服务")
        self.url, self.token_file = url.rstrip("/"), Path(token_file)

    def call(self, method, path, payload=None):
        try:
            token = self.token_file.read_text(encoding="utf-8").strip()
            headers = {"Authorization": "Bearer " + token, "Content-Type": "application/json"}
            data = json.dumps(payload, ensure_ascii=False).encode("utf-8") if payload is not None else None
            call = request.Request(self.url + path, data=data, headers=headers, method=method)
            with request.urlopen(call, timeout=30) as response:
                return json.loads(response.read(8 * 1024 * 1024))
        except error.HTTPError as exc:
            try:
                problem = json.loads(exc.read(16 * 1024))["error"]
                raise ToolError(f"{problem['code']}: {problem['message']}") from None
            except (KeyError, json.JSONDecodeError):
                raise ToolError(f"工作台 HTTP {exc.code}") from None
        except OSError:
            raise ToolError("本地工作台后端未启动或访问配置不可用；未派发任务") from None


async def claim_for_workbench_task(client, wait_seconds=0, lease_seconds=600, task_id=None):
    """Bounded, cancellable polling by an already active coordinator session."""
    if type(wait_seconds) is not int or not 0 <= wait_seconds <= 25:
        raise ToolError("wait_seconds 必须为 0–25 整数")
    if type(lease_seconds) is not int or not 30 <= lease_seconds <= 3600:
        raise ToolError("lease_seconds 必须为 30–3600 整数")
    if task_id is not None and (not isinstance(task_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,100}", task_id)):
        raise ToolError("task_id 必须为已有任务编号，省略时按最早排队顺序领取")
    payload = {"coordinator": "trae", "lease_seconds": lease_seconds}
    if task_id is not None:
        payload["task_id"] = task_id
    deadline = time.monotonic() + wait_seconds
    while True:
        # Cancellation stops subsequent polls. A POST already sent can still
        # commit on the backend; it must be reconciled, never blindly retried.
        result = await anyio.to_thread.run_sync(
            partial(client.call, "POST", "/v1/coordinator/claim", payload), abandon_on_cancel=True)
        if result["task"] is not None:
            # Some IDE tool views truncate long task payloads. Put the original
            # capability first, so the model can retain it before reading the
            # full task separately; do not create a second lease or log it.
            return {"lease_token": result["lease_token"], "lease_seconds": result["lease_seconds"],
                    "task": result["task"]}
        if time.monotonic() >= deadline:
            return result
        await anyio.sleep(min(0.5, max(0, deadline - time.monotonic())))


async def wait_for_workbench_user(client, task_id, lease_token, question_id, wait_seconds=25):
    """Wait for one existing question; cancellation leaves no background polling loop."""
    if type(wait_seconds) is not int or not 0 <= wait_seconds <= 25:
        raise ToolError("wait_seconds 必须为 0–25 整数")
    if not all(isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_-]{1,100}", value)
               for value in (task_id, question_id)):
        raise ToolError("task_id 与 question_id 必须为已有任务和问题的编号")
    if not isinstance(lease_token, str) or not lease_token:
        raise ToolError("缺少原任务租约；等待不会重新领取任务")
    path = f"/v1/tasks/{task_id}"
    deadline = time.monotonic() + wait_seconds

    async def call(method, target, payload=None):
        return await anyio.to_thread.run_sync(
            partial(client.call, method, target, payload), abandon_on_cancel=True)

    def question_in(task):
        question = next((item for item in task["questions"] if item["id"] == question_id), None)
        if question is None:
            raise ToolError("question_not_found: 只等待该任务已创建的指定问题；不会创建新问题")
        return question

    def outcome(task, question):
        active = task["status"] in ("planning", "running", "awaiting_human")
        status = "task_state_changed" if not active else "answered" if question["answer"] is not None else "still_waiting"
        return {"status": status, "task_id": task_id, "question_id": question_id,
                "task_status": task["status"], "answer": question["answer"],
                "pending_question_ids": [item["id"] for item in task["questions"] if item["answer"] is None],
                "revision": task["revision"], "event_cursor": task["event_cursor"]}

    task = await call("GET", path)
    result = outcome(task, question_in(task))
    if result["status"] != "still_waiting" or time.monotonic() >= deadline:
        return result

    # A bounded wait renews the SAME lease once using the existing heartbeat
    # default. No claim, question creation, answer or completion is performed.
    try:
        await call("POST", path + "/heartbeat", {"lease_token": lease_token, "lease_seconds": 600})
    except ToolError:
        # A user control acknowledgement can clear the lease between GET and
        # heartbeat. Return the now-inactive task instead of concealing control.
        task = await call("GET", path)
        result = outcome(task, question_in(task))
        if result["status"] == "task_state_changed":
            return result
        raise

    while True:
        task = await call("GET", path)
        result = outcome(task, question_in(task))
        if result["status"] != "still_waiting" or time.monotonic() >= deadline:
            return result
        await anyio.sleep(min(0.25, max(0, deadline - time.monotonic())))


def build_server(client):
    from mcp.server import MCPServer

    mcp = MCPServer("OPC workbench coordinator", instructions=(
        "你是工作台幕僚长 TRAE。用户提交的思考强度和可编辑配置已经生效，无需再生成方案卡等待确认。"
        "收到本地派发扩展给出的任务编号时，只用 claim_workbench_task(task_id=该编号,wait_seconds=0)签收该任务；"
        "保存返回首部的原租约后，用 get_workbench_task 读取完整任务，不改领其他任务、不新建替代任务，不开启空闲轮询。"
        "先领取任务并保存 lease_token，执行时续租。工作台只记录与约束已登记工作，不会自动调用外部 Agent。"
        "单独完成时可不创建下游工作单。委派前先创建并启动工作单，再使用现有 Hermes/Grok MCP；"
        "启动登记不是调用成功，结果必须来自真实工具。下游调用保持固定任务编号，投递不明不得重发。"
        "只有有证据的下游执行才能登记，不能把生成文本当作其他 Agent 的真实运行。"
        "获准使用 claude_code 或 opencode 时，先由 Hermes 在项目根目录使用 work/agui-venv/Scripts/python.exe "
        "studio-v3/adapters/worker.py <成员ID> --task <该成员工作单ID>，只在标准输入提供已授权的 UTF-8 文本。"
        "成功回报须复制其 JSON 的 summary 原文，另在父单汇总。投递不明不得改号重发。"
        "外部工具返回结果以 coordinator_reported 记录，产物哈希以 backend_observed 记录。"
        "定期读取任务处理人工回答、暂停或取消；暂停请求不是已停止外部进程。"
        "人工确认必须由用户回答，不能自行代答。全部验收通过才能完成。"
        "ask_workbench_user 只创建一次问题，保存 question_id，随后调用 wait_workbench_user 等待该问题。"
        "still_waiting 表示尚无回答，应继续用同一任务、租约和问题编号等待；不得重新提问或把超时当作同意。"
        "answered 后按真实 answer 和 task_status 继续；task_state_changed 时先处理暂停、取消或人工核对。"
        "仅在用户明确要求本会话持续接单时，当前无在途任务就调用 claim_workbench_task(wait_seconds=25)。"
        "返回 task=null 仅表示本轮暂无排队任务，继续相同长轮询；完成一单后再接下一单，不同时开多个接单循环。"
        "定时自动化若约定每轮只检查一单，则用 wait_seconds=0，空队列结束本轮，不擅自改为持续循环。"
        "领取后先执行原任务、人工等待和控制处理，不在已有工作未核对时继续领取。用户要求停止接单时停止后续领取。"
        "断线或取消时已发出的领取请求仍可能生效；先核对任务与领取事件，不自动释放、改号重派或无条件重领。"
        "当前 MCP 采用主动领取；它不会从外部自动唤醒一个空闲 TRAE 会话。"
    ))

    @mcp.tool()
    def workbench_connection_status() -> dict:
        """只检查本机工作台接口，不调用模型、不发送下游任务、不返回访问令牌。"""
        return {"health": client.call("GET", "/health"), "coordinator": "trae", "automatic_wakeup": False,
                "external_dispatch_by_backend": False,
                "dispatch_note": "本地扩展负责事件派发；MCP本身不唤醒会话。收到指定编号后签收并回传。"}

    @mcp.tool()
    async def claim_workbench_task(wait_seconds: Annotated[int, Field(strict=True, ge=0, le=25)] = 0,
                                   lease_seconds: Annotated[int, Field(strict=True, ge=30, le=3600)] = 600,
                                   task_id: str | None = None) -> dict:
        """已启动会话主动领取。省略task_id为FIFO，指定则只领该编号。单次默认立即检查；用户要求持续接单时用wait_seconds=25，task=null后续调、完成当前单后再接下一单。取消阻止后续轮询，已发出的请求须核对。不会唤醒空闲会话；租约不得输出。"""
        return await claim_for_workbench_task(client, wait_seconds, lease_seconds, task_id)

    @mcp.tool()
    def get_workbench_task(task_id: str) -> dict:
        """读取当前用户配置、分工、人工回答、暂停请求和已登记产物；没有隐式派工。"""
        return client.call("GET", f"/v1/tasks/{task_id}")

    @mcp.tool()
    def heartbeat_workbench_task(task_id: str, lease_token: str, lease_seconds: int = 600) -> dict:
        """在租约过期前续租。过期不会自动重派，需人工核对在途任务。"""
        return client.call("POST", f"/v1/tasks/{task_id}/heartbeat", {"lease_token": lease_token, "lease_seconds": lease_seconds})

    @mcp.tool()
    def create_workbench_order(task_id: str, lease_token: str, order: dict) -> dict:
        """登记工作单：id,agent_id,title,instructions；可选 depends_on,parent_id,rework_of,rework_reason。仅登记，不调用 Agent。"""
        return client.call("POST", f"/v1/tasks/{task_id}/orders", {"lease_token": lease_token, "order": order})

    @mcp.tool()
    def start_workbench_order(task_id: str, lease_token: str, order_id: str) -> dict:
        """派工前占用名额并检查依赖、Agent 范围与并发限额。成功后由 TRAE 调用真实桥接；此工具不会发送下游任务。"""
        return client.call("POST", f"/v1/tasks/{task_id}/orders/{order_id}/start", {"lease_token": lease_token})

    @mcp.tool()
    def report_workbench_result(task_id: str, lease_token: str, order_id: str, result: dict) -> dict:
        """登记真实结果：status=succeeded/failed/delivery_unknown,summary；可选 evidence 列表、external_ref(bridge,task_id,session_id,run_id)。accepted 不算成功。"""
        return client.call("POST", f"/v1/tasks/{task_id}/orders/{order_id}/result", {"lease_token": lease_token, "result": result})

    @mcp.tool()
    def ask_workbench_user(task_id: str, lease_token: str, question: str, options: list[str]) -> dict:
        """将问题交给真实用户回答。选项可为空；不能自行回答或把默认选项当作同意。"""
        return client.call("POST", f"/v1/tasks/{task_id}/human", {"lease_token": lease_token, "question": question, "options": options})

    @mcp.tool()
    async def wait_workbench_user(task_id: str, lease_token: str, question_id: str,
                                  wait_seconds: Annotated[int, Field(strict=True, ge=0, le=25)] = 25) -> dict:
        """等待 ask_workbench_user 已创建的指定问题，0–25 秒。answered 返回真实答案；still_waiting 可用相同编号续等；task_state_changed 时处理暂停/取消/核对。仅阻塞等待时续原租约，不 claim、不提问、不代答；断线重试继续同一问题。"""
        return await wait_for_workbench_user(client, task_id, lease_token, question_id, wait_seconds)

    @mcp.tool()
    def acknowledge_workbench_control(task_id: str, lease_token: str) -> dict:
        """响应暂停或取消。所有在途及投递不明工作核实结束后才可确认；不会关闭外部 Agent。"""
        return client.call("POST", f"/v1/tasks/{task_id}/ack-control", {"lease_token": lease_token})

    @mcp.tool()
    def register_workbench_artifact(task_id: str, lease_token: str, relative_path: str, title: str) -> dict:
        """登记 outputs 内实际存在的文件并由后端计算 SHA256。只接受产物目录相对路径。"""
        return client.call("POST", f"/v1/tasks/{task_id}/artifacts", {"lease_token": lease_token, "relative_path": relative_path, "title": title})

    @mcp.tool()
    def complete_workbench_task(task_id: str, lease_token: str, summary: str, checks: list[dict]) -> dict:
        """全部验收通过后提交终态。checks 为非空 [{name,passed:true}]；未完成工作或人工确认会阻止完成。"""
        return client.call("POST", f"/v1/tasks/{task_id}/complete", {"lease_token": lease_token, "summary": summary, "checks": checks})

    @mcp.tool()
    def fail_workbench_task(task_id: str, lease_token: str, reason: str) -> dict:
        """明确失败并记录原因。有在途或投递不明工作时先核实，不能直接关闭任务。"""
        return client.call("POST", f"/v1/tasks/{task_id}/fail", {"lease_token": lease_token, "reason": reason})

    @mcp.tool()
    def get_workbench_events(task_id: str, after: int = 0) -> dict:
        """读取游标之后的持久化事件，可用来恢复上下文；来源会区分实测与协调者回报。"""
        return client.call("GET", "/v1/events?" + urlencode({"task_id": task_id, "after": after}))

    return mcp


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:8787")
    parser.add_argument("--token-file", type=Path, default=root / "work/backend/server-token.txt")
    args = parser.parse_args()
    build_server(Client(args.url, args.token_file)).run(transport="stdio")


if __name__ == "__main__":
    main()
