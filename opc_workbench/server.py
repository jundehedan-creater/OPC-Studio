"""Loopback-only HTTP/JSON + resumable SSE, without a frontend or model runtime."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import secrets
import threading
import time
from urllib.parse import parse_qs, urlsplit

from . import __version__
from .presets import AGENTS, ApiError, presets, require
from .store import Store
from .dispatch import DispatchBridgePresence


def load_token(path):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    try:
        with path.open("x", encoding="utf-8") as handle:
            handle.write(secrets.token_urlsafe(48))
    except FileExistsError:
        pass
    token = path.read_text(encoding="utf-8").strip()
    require(len(token) >= 32, "本地服务访问令牌格式无效")
    return token


class CoordinatorPresence:
    """Observed claim requests, never an assertion that an IDE is alive."""
    def __init__(self, clock=time.monotonic):
        self.clock = clock
        self.lock = threading.Lock()
        self.last_check = self.last_queue_check = self.last_mode = None

    def record(self, targeted=False):
        with self.lock:
            self.last_check = self.clock()
            self.last_mode = "targeted" if targeted else "queue"
            if not targeted:
                self.last_queue_check = self.last_check

    def snapshot(self):
        with self.lock:
            now = self.clock()
            age = lambda stamp: None if stamp is None else round(max(0, now - stamp), 1)
            return {"source": "backend_observed", "automatic_wakeup": False,
                    "last_queue_check_age_seconds": age(self.last_queue_check),
                    "last_check_age_seconds": age(self.last_check), "last_check_mode": self.last_mode}


class WorkbenchServer(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, store, token, allowed_origins=()):
        require(address[0] == "127.0.0.1", "首版服务仅监听 127.0.0.1")
        self.store, self.token = store, token
        self.allowed_origins = frozenset(allowed_origins)
        self.stopping = threading.Event()
        self.coordinator_presence = CoordinatorPresence()
        self.dispatch_bridge = DispatchBridgePresence()
        self._agui = None
        self._agui_lock = threading.Lock()
        super().__init__(address, Handler)

    def agui(self):
        with self._agui_lock:
            if self._agui is None:
                try:
                    from .agui import AguiAdapter
                except ImportError:
                    raise ApiError(503, "agui_sdk_unavailable", "需要安装本工程 agui 可选依赖：ag-ui-protocol==1.0.0") from None
                self._agui = AguiAdapter(self.store)
        return self._agui

    def shutdown(self):
        self.stopping.set()
        super().shutdown()


class Handler(BaseHTTPRequestHandler):
    server_version = "OPCWorkbench/" + __version__

    def log_message(self, *_):
        # Request payloads, lease tokens, and service credentials are never logged.
        pass

    def _guard(self, *, authenticate=True):
        port = self.server.server_address[1]
        require(self.headers.get("Host") in (f"127.0.0.1:{port}", f"localhost:{port}"), "Host 不受信任", "host_forbidden", 403)
        origin = self.headers.get("Origin")
        require(origin is None or origin in self.server.allowed_origins, "Origin 不受信任", "origin_forbidden", 403)
        if authenticate:
            auth = self.headers.get("Authorization", "")
            require(secrets.compare_digest(auth, "Bearer " + self.server.token), "缺少有效的本地服务访问令牌", "unauthorized", 401)

    def _headers(self, status, content_type, length=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        origin = self.headers.get("Origin")
        if origin in self.server.allowed_origins:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        if length is not None:
            self.send_header("Content-Length", str(length))

    def _json(self, status, value):
        data = json.dumps(value, ensure_ascii=False).encode("utf-8")
        self._headers(status, "application/json; charset=utf-8", len(data))
        self.end_headers()
        self.wfile.write(data)

    def _body(self):
        require(self.headers.get("Content-Type", "").split(";")[0].strip() == "application/json", "Content-Type 必须为 application/json", "unsupported_media_type", 415)
        require(self.headers.get("Transfer-Encoding") is None, "不接受分块请求体")
        raw_length = self.headers.get("Content-Length", "")
        require(raw_length.isdigit() and 0 < int(raw_length) <= 512 * 1024, "请求体必须为 1–524288 字节", "invalid_body_size", 413)
        try:
            value = json.loads(self.rfile.read(int(raw_length)))
        except (ValueError, UnicodeError):
            raise ApiError(400, "invalid_json", "请求体不是有效 JSON")
        require(isinstance(value, dict), "请求体必须为 JSON 对象")
        return value

    def _respond(self, action):
        try:
            action()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass
        except ApiError as exc:
            self._json(exc.status, {"error": {"code": exc.code, "message": exc.message}})
        except Exception:
            # No exception details or filesystem paths cross the HTTP boundary.
            self._json(500, {"error": {"code": "internal_error", "message": "后端发生错误；任务不会自动重发"}})

    def do_OPTIONS(self):
        def action():
            self._guard(authenticate=False)
            self._headers(204, "text/plain", 0)
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type, Idempotency-Key, Last-Event-ID")
            self.end_headers()
        self._respond(action)

    def do_GET(self):
        self._respond(self._get)

    def _get(self):
        parsed = urlsplit(self.path)
        self._guard(authenticate=parsed.path != "/health")
        store = self.server.store
        parts = parsed.path.strip("/").split("/")
        query = parse_qs(parsed.query)
        if parsed.path == "/health":
            return self._json(200, {"status": "ok", "version": __version__, "frontend": "separate_local_gateway"})
        if parsed.path == "/v1/presets":
            return self._json(200, {"label": "思考强度", "presets": presets(), "model_reasoning_parameter": False})
        if parsed.path == "/v1/agents":
            return self._json(200, {"agents": AGENTS, "note": "历史接入记录不代表当前在线；运行状态以任务事件为准"})
        if parsed.path == "/v1/tasks":
            return self._json(200, {"tasks": store.list_tasks()})
        if parsed.path == "/v1/coordinator/status":
            return self._json(200, self.server.coordinator_presence.snapshot())
        if parsed.path == "/v1/dispatch/status":
            return self._json(200, {**store.dispatch_status(), "bridge": self.server.dispatch_bridge.snapshot()})
        if len(parts) == 3 and parts[:2] == ["v1", "tasks"]:
            return self._json(200, store.get_task(parts[2]))
        if parsed.path == "/v1/events":
            cursor = query.get("after", [self.headers.get("Last-Event-ID", "0")])[0]
            require(cursor.isdigit(), "事件游标必须为非负整数")
            task_id = query.get("task_id", [None])[0]
            if task_id:
                store.get_task(task_id)
            if self.headers.get("Accept") == "text/event-stream":
                return self._sse(int(cursor), task_id)
            events = store.events(int(cursor), task_id)
            return self._json(200, {"events": events, "cursor": events[-1]["seq"] if events else int(cursor)})
        if len(parts) == 3 and parts[:2] == ["v1", "artifacts"]:
            body, content = store.read_artifact(parts[2])
            self._headers(200, "application/octet-stream", len(content))
            # Artifacts are downloads, never executable HTML on the privileged API origin.
            self.send_header("Content-Disposition", f'attachment; filename="{parts[2]}"')
            self.send_header("X-Artifact-SHA256", body["sha256"])
            self.end_headers()
            return self.wfile.write(content)
        raise ApiError(404, "not_found", "接口不存在")

    def _sse(self, after, task_id):
        self._headers(200, "text/event-stream; charset=utf-8")
        self.send_header("Connection", "close")
        self.end_headers()
        self.close_connection = True
        deadline, heartbeat = time.monotonic() + 25, 0
        while time.monotonic() < deadline and not self.server.stopping.is_set():
            events = self.server.store.events(after, task_id)
            for event in events:
                self.wfile.write(f"id: {event['seq']}\nevent: {event['kind']}\ndata: {json.dumps(event, ensure_ascii=False)}\n\n".encode("utf-8"))
                after = event["seq"]
            if time.monotonic() > heartbeat:
                self.wfile.write(b": heartbeat\n\n")
                heartbeat = time.monotonic() + 5
            self.wfile.flush()
            self.server.stopping.wait(0.2)

    def do_POST(self):
        self._respond(self._post)

    def _post(self):
        self._guard()
        body, path = self._body(), urlsplit(self.path).path
        if path == "/ag-ui":
            adapter = self.server.agui()
            identity = adapter.prepare(body)
            self._headers(200, "text/event-stream; charset=utf-8")
            self.send_header("Connection", "close")
            self.end_headers()
            self.close_connection = True
            started = False
            try:
                for chunk in adapter.stream(identity, self.server.stopping):
                    self.wfile.write(chunk)
                    self.wfile.flush()
                    if chunk.startswith(b"data: "):
                        started |= json.loads(chunk[6:])["type"] == "RUN_STARTED"
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                raise
            except Exception:
                for chunk in adapter.stream_error(identity, started):
                    self.wfile.write(chunk)
                    self.wfile.flush()
            return
        parts = path.strip("/").split("/")
        store = self.server.store
        if path == "/v1/tasks":
            result = store.create_task(body, self.headers.get("Idempotency-Key"))
            return self._json(200 if result.get("deduplicated") else 201, result)
        if path == "/v1/coordinator/claim":
            result = store.claim_task(body.get("coordinator", "trae"), body.get("lease_seconds", 600), body.get("task_id"))
            self.server.coordinator_presence.record(targeted=body.get("task_id") is not None)
            return self._json(200, result)
        if path == "/v1/dispatch/bridge":
            return self._json(200, {"bridge": self.server.dispatch_bridge.record(body)})
        if path == "/v1/dispatch/next":
            require(set(body) == {"client_id"}, "派发申请只接受client_id")
            return self._json(200, store.next_dispatch(body["client_id"]))
        if len(parts) == 4 and parts[:2] == ["v1", "dispatch"] and parts[3] == "attempt":
            return self._json(200, store.report_dispatch_attempt(parts[2], body))
        require(len(parts) >= 4 and parts[:2] == ["v1", "tasks"], "接口不存在", "not_found", 404)
        task_id, operation, token = parts[2], parts[3:], body.get("lease_token")
        if operation == ["dispatch"]:
            require(not body, "派发请求使用空对象")
            result = store.request_dispatch(task_id)
        elif operation == ["heartbeat"]:
            result = store.heartbeat(task_id, token, body.get("lease_seconds", 600))
        elif operation == ["orders"]:
            result = store.create_order(task_id, token, body.get("order"))
        elif len(operation) == 3 and operation[0] == "orders" and operation[2] == "start":
            result = store.start_order(task_id, token, operation[1])
        elif len(operation) == 3 and operation[0] == "orders" and operation[2] == "result":
            result = store.finish_order(task_id, token, operation[1], body.get("result"))
        elif operation == ["human"]:
            result = store.ask_human(task_id, token, body.get("question"), body.get("options"))
        elif len(operation) == 3 and operation[0] == "human" and operation[2] == "answer":
            result = store.answer_human(task_id, operation[1], body.get("answer"))
        elif operation == ["control"]:
            result = store.control(task_id, body.get("action"), body.get("acknowledge_inflight", False))
        elif operation == ["ack-control"]:
            result = store.acknowledge_control(task_id, token)
        elif operation == ["complete"]:
            result = store.complete_task(task_id, token, body.get("summary"), body.get("checks"))
        elif operation == ["fail"]:
            result = store.fail_task(task_id, token, body.get("reason"))
        elif operation == ["artifacts"]:
            result = store.add_artifact(task_id, token, body.get("relative_path"), body.get("title"))
        else:
            raise ApiError(404, "not_found", "接口不存在")
        self._json(200, result)


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8787)
    parser.add_argument("--data-dir", type=Path, default=root / "work" / "backend")
    parser.add_argument("--artifact-root", type=Path, default=root / "outputs")
    parser.add_argument("--origin", action="append", default=[])
    args = parser.parse_args()
    store = Store(args.data_dir, args.artifact_root)
    server = WorkbenchServer(("127.0.0.1", args.port), store, load_token(args.data_dir / "server-token.txt"), args.origin)
    print(f"OPC backend listening at http://127.0.0.1:{server.server_port}; Studio uses the separate local gateway", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
