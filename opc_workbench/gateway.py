"""Same-origin local UI gateway. Browser sessions cannot act as the coordinator."""
import argparse
from datetime import datetime, timezone
from hashlib import sha256
from http.client import HTTPConnection
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import secrets
import sys
import threading
import time
from urllib.parse import parse_qs, unquote, urlsplit

from .presets import ApiError, require


COOKIE = "opc_studio_session"
ID = r"[A-Za-z0-9_-]{1,100}"
READ_PATHS = re.compile(rf"/v1/(?:presets|agents|tasks|tasks/{ID}|events|artifacts/{ID}|coordinator/status|dispatch/status)\Z")
WRITE_PATHS = re.compile(rf"/v1/(?:tasks|tasks/{ID}/control|tasks/{ID}/human/{ID}/answer|tasks/{ID}/dispatch)\Z")
CSP = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
       "img-src 'self' data:; font-src 'self' data:; connect-src 'self'; "
       "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")


class Sessions:
    def __init__(self, clock=time.monotonic, code_seconds=60, session_seconds=8 * 3600):
        self.clock, self.code_seconds, self.session_seconds = clock, code_seconds, session_seconds
        self.codes, self.sessions = {}, {}
        self.lock = threading.Lock()

    @staticmethod
    def key(value):
        return sha256(value.encode("utf-8")).hexdigest()

    def _prune(self):
        now = self.clock()
        for collection in (self.codes, self.sessions):
            for key, (_, expires) in list(collection.items()):
                if expires <= now:
                    collection.pop(key, None)

    def issue(self, host):
        with self.lock:
            self._prune()
            require(len(self.codes) < 32, "已有过多待打开入口，请稍后重试", "entry_limit", 429)
            code = secrets.token_urlsafe(24)
            self.codes[self.key(code)] = (host, self.clock() + self.code_seconds)
            return code

    def enter(self, code, host):
        with self.lock:
            self._prune()
            found = self.codes.pop(self.key(code), None)
            require(found is not None and found[0] == host,
                    "入口已失效，请重新从本机启动器打开", "entry_expired", 401)
            if len(self.sessions) >= 16:
                oldest = min(self.sessions, key=lambda key: self.sessions[key][1])
                self.sessions.pop(oldest)
            session = secrets.token_urlsafe(48)
            self.sessions[self.key(session)] = (host, self.clock() + self.session_seconds)
            return session

    def authenticated(self, cookie, host):
        if not cookie or len(cookie) > 4096:
            return False
        try:
            parsed = SimpleCookie()
            parsed.load(cookie)
            value = parsed[COOKIE].value
        except (CookieError, KeyError, ValueError):
            return False
        with self.lock:
            self._prune()
            found = self.sessions.get(self.key(value))
            return found is not None and found[0] == host


class StudioGateway(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, ui_dir, backend_token, backend_port=8787, *, index="index.html", sessions=None):
        require(address[0] == "127.0.0.1", "工作台仅监听本机回环地址")
        require(1 <= backend_port <= 65535 and backend_port != address[1], "后端端口无效")
        require(isinstance(backend_token, str) and len(backend_token) >= 32, "后端令牌无效")
        self.ui_dir = Path(ui_dir).resolve()
        self.index = (self.ui_dir / index).resolve()
        require(self.index.is_relative_to(self.ui_dir), "页面入口越界")
        self.backend_token, self.backend_port = backend_token, backend_port
        self.sessions = sessions or Sessions()
        self.instance_id = secrets.token_hex(16)
        super().__init__(address, GatewayHandler)


class GatewayHandler(BaseHTTPRequestHandler):
    server_version = "OPCStudio/0.1"

    def log_message(self, *_):
        # Entry codes, cookies, credentials and request bodies never enter access logs.
        pass

    def _begin(self, status, content_type, length=None, extra=()):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Connection", "close")
        if length is not None:
            self.send_header("Content-Length", str(length))
        for name, value in extra:
            self.send_header(name, value)
        self.end_headers()
        self._headers_started = True
        self.close_connection = True

    def _json(self, status, body):
        data = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self._begin(status, "application/json; charset=utf-8", len(data))
        self.wfile.write(data)

    def _one_header(self, name, required=False):
        values = self.headers.get_all(name, [])
        require(len(values) <= 1 and (not required or len(values) == 1),
                "请求头无效", "invalid_header", 400)
        return values[0] if values else None

    def _guard(self, *, session=False, write=False):
        host = self._one_header("Host", required=True)
        port = self.server.server_port
        require(host in (f"127.0.0.1:{port}", f"localhost:{port}"), "地址不受信任", "host_forbidden", 403)
        origin = self._one_header("Origin")
        require((not write and origin is None) or origin == "http://" + host,
                "请求来源不受信任", "origin_forbidden", 403)
        require(self.headers.get("Sec-Fetch-Site") != "cross-site", "请求来源不受信任", "origin_forbidden", 403)
        if session:
            require(self.server.sessions.authenticated(self._one_header("Cookie"), host),
                    "请从本机启动入口打开工作台", "session_required", 401)
        return host

    def _path(self):
        require(len(self.path) <= 4096 and self.path.startswith("/") and not self.path.startswith("//"),
                "路径无效", "invalid_path", 400)
        parsed = urlsplit(self.path)
        require(not parsed.scheme and not parsed.netloc and not parsed.fragment and "\\" not in parsed.path,
                "路径无效", "invalid_path", 400)
        try:
            decoded = unquote(parsed.path, encoding="utf-8", errors="strict")
        except UnicodeError:
            raise ApiError(400, "invalid_path", "路径无效") from None
        require(not any(part in (".", "..") or part.startswith(".") for part in decoded.split("/") if part),
                "路径无效", "invalid_path", 400)
        require("\\" not in decoded and "\x00" not in decoded and not re.search(r"%2f|%5c|%00", parsed.path, re.I),
                "路径无效", "invalid_path", 400)
        return parsed

    def _body(self, *, empty=False):
        require(self._one_header("Transfer-Encoding") is None, "请求体编码无效", "invalid_body", 400)
        length = self._one_header("Content-Length")
        require(length is not None and length.isdigit(), "请求体长度无效", "invalid_body", 400)
        size = int(length)
        require((empty and size == 0) or 0 < size <= 512 * 1024, "请求体过大或为空", "invalid_body", 413)
        if not size:
            return b""
        require((self._one_header("Content-Type") or "").split(";")[0].strip() == "application/json",
                "请求体须为 JSON", "unsupported_media_type", 415)
        self._body_started = True
        data = self.rfile.read(size)
        try:
            require(isinstance(json.loads(data), dict), "请求体须为对象", "invalid_json", 400)
        except (ValueError, UnicodeError):
            raise ApiError(400, "invalid_json", "请求体不是有效 JSON") from None
        return data

    def _discard_rejected_post(self):
        # On Windows, closing with a pending POST body can reset the connection
        # before the client receives the error. Discard only a small, bounded
        # body after replying. Never parse it or forward it to the backend.
        if self.command != "POST" or self._body_started or "Transfer-Encoding" in self.headers:
            return
        lengths = self.headers.get_all("Content-Length", [])
        if len(lengths) != 1 or not re.fullmatch("[0-9]{1,5}", lengths[0]):
            return
        size = int(lengths[0])
        if 0 < size <= 65536:
            try:
                deadline = time.monotonic() + 0.15
                while size and (remaining := deadline - time.monotonic()) > 0:
                    self.connection.settimeout(remaining)
                    chunk = self.rfile.read1(size)
                    if not chunk:
                        break
                    size -= len(chunk)
            except OSError:
                pass

    def _respond(self, action):
        self._headers_started = False
        self._body_started = False
        try:
            action()
        except (BrokenPipeError, ConnectionError, TimeoutError, OSError):
            if not self._headers_started:
                self._json(502, {"error": {"code": "backend_unavailable", "message": "连接暂时不可用，请检查本机服务"}})
        except ApiError as exc:
            if not self._headers_started:
                self._json(exc.status, {"error": {"code": exc.code, "message": exc.message}})
                self._discard_rejected_post()
        except Exception:
            if not self._headers_started:
                self._json(500, {"error": {"code": "gateway_error", "message": "工作台暂时不可用；原任务不会自动重发"}})

    def do_GET(self):
        self._respond(self._get)

    def _get(self):
        host = self._guard()
        parsed = self._path()
        if parsed.path == "/health":
            return self._json(200, {"status": "ok", "service": "opc-studio", "ui_ready": self.server.index.is_file(),
                                    "instance_id": self.server.instance_id})
        if parsed.path == "/local/enter":
            query = parse_qs(parsed.query, keep_blank_values=True)
            require(set(query) == {"code"} and len(query["code"]) == 1 and len(query["code"][0]) <= 100,
                    "入口无效", "invalid_entry", 400)
            value = self.server.sessions.enter(query["code"][0], host)
            cookie = f"{COOKIE}={value}; Path=/; HttpOnly; SameSite=Strict; Max-Age={self.server.sessions.session_seconds}"
            self._begin(303, "text/plain; charset=utf-8", 0, [("Location", "/"), ("Set-Cookie", cookie)])
            return
        if parsed.path.startswith(("/v1/", "/local/")) or parsed.path == "/ag-ui":
            self._guard(session=True)
            require(READ_PATHS.fullmatch(parsed.path) is not None, "页面不能调用此接口", "browser_api_forbidden", 403)
            self._query(parsed)
            return self._proxy(parsed.path + ("?" + parsed.query if parsed.query else ""))
        return self._static(parsed.path)

    def _query(self, parsed):
        query = parse_qs(parsed.query, keep_blank_values=True)
        allowed = {"task_id", "after"} if parsed.path == "/v1/events" else set()
        require(set(query) <= allowed and all(len(values) == 1 for values in query.values()),
                "查询参数无效", "invalid_query", 400)
        if "task_id" in query:
            require(re.fullmatch(ID, query["task_id"][0]) is not None, "任务编号无效", "invalid_query", 400)
        if "after" in query:
            require(query["after"][0].isdigit() and len(query["after"][0]) <= 20, "游标无效", "invalid_query", 400)

    def do_POST(self):
        self._respond(self._post)

    def _post(self):
        parsed = self._path()
        if parsed.path == "/local/entry-codes":
            host = self._guard()
            require(not parsed.query, "入口参数无效", "invalid_query", 400)
            supplied = self._one_header("Authorization") or ""
            require(secrets.compare_digest(supplied, "Bearer " + self.server.backend_token),
                    "只有本机启动器可以创建入口", "unauthorized", 401)
            self._body(empty=True)
            code = self.server.sessions.issue(host)
            return self._json(201, {"entry_url": f"http://{host}/local/enter?code={code}",
                                    "expires_in": self.server.sessions.code_seconds})
        self._guard(session=True, write=True)
        require(not parsed.query and WRITE_PATHS.fullmatch(parsed.path) is not None,
                "页面不能调用此接口", "browser_api_forbidden", 403)
        return self._proxy(parsed.path, self._body())

    def do_OPTIONS(self):
        self._respond(lambda: self._json(403, {"error": {"code": "origin_forbidden", "message": "工作台只接受同源请求"}}))

    def _proxy(self, path, data=None):
        headers = {"Authorization": "Bearer " + self.server.backend_token}
        accept = self._one_header("Accept") or "application/json"
        streaming = path.split("?")[0] == "/v1/events" and accept == "text/event-stream"
        headers["Accept"] = "text/event-stream" if streaming else "application/json"
        cursor = self._one_header("Last-Event-ID")
        if cursor is not None:
            require(cursor.isdigit() and len(cursor) <= 20, "游标无效", "invalid_cursor", 400)
            headers["Last-Event-ID"] = cursor
        key = self._one_header("Idempotency-Key")
        if key is not None:
            require(0 < len(key) <= 200 and all(32 < ord(char) < 127 for char in key), "提交编号无效", "invalid_key", 400)
            headers["Idempotency-Key"] = key
        if data is not None:
            headers["Content-Type"] = "application/json"
        # HTTPConnection neither reads proxy environment variables nor follows redirects.
        connection = HTTPConnection("127.0.0.1", self.server.backend_port, timeout=300 if streaming else 15)
        try:
            connection.request("POST" if data is not None else "GET", path, body=data, headers=headers)
            response = connection.getresponse()
            require(not 300 <= response.status < 400, "后端返回了意外跳转", "backend_redirect", 502)
            artifact = path.startswith("/v1/artifacts/") and response.status == 200
            content_type = (response.getheader("Content-Type") or "").split(";")[0]
            if artifact:
                content_type = "application/octet-stream"
            elif streaming and response.status == 200:
                require(content_type == "text/event-stream", "事件流不可用", "invalid_response", 502)
            else:
                require(content_type == "application/json", "后端响应无效", "invalid_response", 502)
                data = response.read(16 * 1024 * 1024 + 1)
                require(len(data) <= 16 * 1024 * 1024, "后端响应过大", "response_too_large", 502)
                self._begin(response.status, "application/json; charset=utf-8", len(data))
                self.wfile.write(data)
                return
            extra = []
            if artifact:
                disposition = response.getheader("Content-Disposition") or 'attachment; filename="artifact.bin"'
                if not disposition.startswith("attachment;") or "\r" in disposition or "\n" in disposition:
                    disposition = 'attachment; filename="artifact.bin"'
                extra.append(("Content-Disposition", disposition))
                checksum = response.getheader("X-Artifact-SHA256") or ""
                if re.fullmatch(r"[a-fA-F0-9]{64}", checksum):
                    extra.append(("X-Artifact-SHA256", checksum.lower()))
            length = response.getheader("Content-Length")
            self._begin(response.status, content_type, int(length) if artifact and length and length.isdigit() else None, extra)
            while chunk := response.read1(16 * 1024):
                self.wfile.write(chunk)
                self.wfile.flush()
        finally:
            connection.close()

    def _static(self, path):
        if path in ("/", "/studio"):
            target = self.server.index
        else:
            target = (self.server.ui_dir / unquote(path).lstrip("/")).resolve()
        require(target.is_relative_to(self.server.ui_dir), "文件不存在", "not_found", 404)
        require(target.is_file() and target.suffix.lower() in {
            ".html", ".js", ".mjs", ".css", ".json", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".ico", ".woff", ".woff2", ".ttf", ".txt",
        }, "文件不存在", "not_found", 404)
        content_type = {".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".html": "text/html"}.get(
            target.suffix.lower(), mimetypes.guess_type(target.name)[0] or "application/octet-stream")
        data = target.read_bytes()
        self._begin(200, content_type, len(data))
        self.wfile.write(data)


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8790)
    parser.add_argument("--backend-port", type=int, default=8787)
    parser.add_argument("--token-file", type=Path, default=root / "work/backend/server-token.txt")
    parser.add_argument("--ui-dir", type=Path, default=root / "work/vendor/OpenBot/app/dist-opc")
    parser.add_argument("--index", default="index.html")
    parser.add_argument("--ready-file", type=Path)
    args = parser.parse_args()
    token = args.token_file.read_text(encoding="utf-8").strip()
    server = StudioGateway(("127.0.0.1", args.port), args.ui_dir, token, args.backend_port, index=args.index)
    if args.ready_file:
        args.ready_file.parent.mkdir(parents=True, exist_ok=True)
        args.ready_file.write_text(json.dumps({"process_id": os.getpid(), "python": sys.executable,
            "port": server.server_port, "backend_port": args.backend_port, "ui_dir": str(server.ui_dir),
            "index": str(server.index), "instance_id": server.instance_id,
            "started_at": datetime.now(timezone.utc).isoformat()}, indent=2), encoding="utf-8")
    print(f"OPC Studio listening at http://127.0.0.1:{server.server_port}; use the local launcher to enter", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
