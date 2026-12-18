"""Durable one-attempt dispatch outbox; never invokes TRAE or another model."""
from datetime import datetime, timezone
import hashlib
import re
import secrets
import threading
import time
import uuid

from .presets import require, text_field


REASON_CODES = frozenset({"ready", "disabled", "busy", "command_missing", "unsupported_version",
    "backend_unavailable", "configuration_error", "extension_disabled", "command_failed",
    "delivery_unknown", "ack_timeout", "reservation_timeout", "task_not_queued"})
ACTIVE_STATES = ("reserved", "sending", "submitted", "unknown")


def safe_id(value, name):
    require(isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_-]{1,100}", value),
            name + " 必须为1–100位字母数字、下划线或短横线")
    return value


class DispatchBridgePresence:
    """Transport heartbeat is an extension report, not a model receipt."""
    def __init__(self, clock=time.monotonic):
        self.clock = clock
        self.lock = threading.Lock()
        self.last = None
        self.body = None

    def record(self, body):
        require(isinstance(body, dict) and not (set(body) - {
            "client_id", "ready", "reason_code", "protocol_version", "app_version", "fingerprint"}),
            "派发桥心跳字段无效")
        safe_id(body.get("client_id"), "client_id")
        require(type(body.get("ready")) is bool, "ready 必须为布尔值")
        require(type(body.get("protocol_version")) is int and body["protocol_version"] == 1,
                "派发桥协议版本不兼容", "protocol_mismatch", 409)
        require(body.get("reason_code") in REASON_CODES, "reason_code 无效")
        text_field(body.get("app_version"), "app_version", 80)
        if "fingerprint" in body:
            require(isinstance(body["fingerprint"], str) and bool(re.fullmatch(
                r"[A-Za-z0-9_.:-]{1,128}", body["fingerprint"])), "fingerprint 无效")
        require(not body["ready"] or body["reason_code"] == "ready", "ready状态必须使用ready原因码")
        with self.lock:
            self.last, self.body = self.clock(), dict(body)
        return self.snapshot()

    def snapshot(self):
        with self.lock:
            age = None if self.last is None else round(max(0, self.clock() - self.last), 1)
            connected = age is not None and age <= 30
            body = self.body or {}
            return {**body, "connected": connected, "reported_ready": body.get("ready", False),
                    "ready": connected and body.get("ready", False),
                    "reason_code": body.get("reason_code", "not_observed") if connected else "not_connected",
                    "last_seen_age_seconds": age, "source": "extension_reported",
                    "heartbeat_observed_by": "backend", "ttl_seconds": 30}


class DispatchStore:
    def _dispatch_clock(self):
        return getattr(self, "dispatch_clock", time.time)()

    def _dispatch_stamp(self):
        return datetime.fromtimestamp(self._dispatch_clock(), timezone.utc).isoformat()

    @staticmethod
    def _dispatch_value(row):
        if row is None:
            return None
        return {key: row[key] for key in ("id", "task_id", "state", "created_at", "updated_at",
            "attempt_id", "session_id", "reason_code", "expires_at")}

    def _dispatch_snapshot(self, db, task_id):
        return self._dispatch_value(db.execute("SELECT * FROM dispatches WHERE task_id=?", (task_id,)).fetchone())

    def _expire_dispatches(self, db):
        for row in db.execute("SELECT * FROM dispatches WHERE state IN ('reserved','sending','submitted') AND deadline<=?",
                              (self._dispatch_clock(),)).fetchall():
            reason = "reservation_timeout" if row["state"] == "reserved" else "ack_timeout"
            db.execute("UPDATE dispatches SET state='unknown',reason_code=?,updated_at=? WHERE id=?",
                       (reason, self._dispatch_stamp(), row["id"]))
            self._event(db, row["task_id"], "dispatch.updated", {
                "dispatch_id": row["id"], "state": "unknown", "reason_code": reason,
                "automatic_retry": False})

    def _acknowledge_dispatch(self, db, task_id):
        row = db.execute("SELECT * FROM dispatches WHERE task_id=?", (task_id,)).fetchone()
        if row is not None and row["state"] != "acknowledged":
            db.execute("UPDATE dispatches SET state='acknowledged',reason_code=NULL,updated_at=?,deadline=NULL,expires_at=NULL WHERE id=?",
                       (self._dispatch_stamp(), row["id"]))
            self._event(db, task_id, "dispatch.acknowledged", {"dispatch_id": row["id"],
                "state": "acknowledged", "basis": "matching_task_claim", "coordinator": "trae"})

    def request_dispatch(self, task_id):
        with self.connection(write=True) as db:
            self._expire_dispatches(db)
            task = self._task(db, task_id)
            existing = self._dispatch_snapshot(db, task_id)
            if existing is not None:
                return {"dispatch": existing, "deduplicated": True}
            require(task["status"] == "queued", "只能派发仍在排队的原任务", "task_not_queued", 409)
            dispatch_id, stamp = "dispatch_" + uuid.uuid4().hex, self._dispatch_stamp()
            db.execute("INSERT INTO dispatches(id,task_id,state,created_at,updated_at) VALUES(?,?,'requested',?,?)",
                       (dispatch_id, task_id, stamp, stamp))
            self._event(db, task_id, "dispatch.requested", {"dispatch_id": dispatch_id,
                "state": "requested", "task_id": task_id}, "user_submitted")
            return {"dispatch": self._dispatch_snapshot(db, task_id), "deduplicated": False}

    def dispatch_status(self):
        with self.connection(write=True) as db:
            self._expire_dispatches(db)
            pending = db.execute("SELECT COUNT(*) FROM dispatches WHERE state='requested'").fetchone()[0]
            unresolved = db.execute("SELECT * FROM dispatches WHERE state IN ('reserved','sending','submitted','unknown') ORDER BY rowid LIMIT 1").fetchone()
            return {"source": "backend_observed", "protocol_version": 1, "pending_count": pending,
                    "unresolved_dispatch": self._dispatch_value(unresolved)}

    def next_dispatch(self, client_id):
        safe_id(client_id, "client_id")
        with self.connection(write=True) as db:
            self._expire_dispatches(db)
            unresolved = db.execute("SELECT id FROM dispatches WHERE state IN ('reserved','sending','submitted','unknown') LIMIT 1").fetchone()
            if unresolved is not None:
                return {"dispatch": None, "reason_code": "unresolved_dispatch"}
            while True:
                row = db.execute("SELECT * FROM dispatches WHERE state='requested' ORDER BY rowid LIMIT 1").fetchone()
                if row is None:
                    return {"dispatch": None}
                task = self._task(db, row["task_id"])
                if task["status"] == "queued":
                    break
                db.execute("UPDATE dispatches SET state='blocked',reason_code='task_not_queued',updated_at=? WHERE id=?",
                           (self._dispatch_stamp(), row["id"]))
                self._event(db, row["task_id"], "dispatch.updated", {"dispatch_id": row["id"],
                    "state": "blocked", "reason_code": "task_not_queued"})
            token, attempt_id = secrets.token_urlsafe(32), "attempt_" + uuid.uuid4().hex
            deadline, stamp = self._dispatch_clock() + 30, self._dispatch_stamp()
            expires = datetime.fromtimestamp(deadline, timezone.utc).isoformat()
            db.execute("UPDATE dispatches SET state='reserved',client_id=?,attempt_id=?,attempt_hash=?,deadline=?,expires_at=?,updated_at=? WHERE id=?",
                (client_id, attempt_id, hashlib.sha256(token.encode()).hexdigest(), deadline, expires, stamp, row["id"]))
            self._event(db, row["task_id"], "dispatch.updated", {"dispatch_id": row["id"],
                "state": "reserved", "attempt_id": attempt_id})
            public = self._dispatch_snapshot(db, row["task_id"])
            # The capability precedes large task content in the private response.
            return {"dispatch": {"attempt_token": token, **public}, "task": self._snapshot(db, row["task_id"])}

    def report_dispatch_attempt(self, dispatch_id, body):
        require(isinstance(body, dict) and not (set(body) - {
            "attempt_token", "phase", "session_id", "reason_code"}), "派发回报字段无效")
        require(body.get("phase") in ("started", "returned", "unknown", "blocked"), "派发阶段无效")
        if "session_id" in body:
            require(isinstance(body["session_id"], str) and bool(re.fullmatch(
                r"[A-Za-z0-9_-]{1,200}", body["session_id"])), "session_id无效")
        if "reason_code" in body:
            require(body["reason_code"] in REASON_CODES, "reason_code无效")
        with self.connection(write=True) as db:
            self._expire_dispatches(db)
            row = db.execute("SELECT * FROM dispatches WHERE id=?", (dispatch_id,)).fetchone()
            require(row is not None, "派发不存在", "not_found", 404)
            token = body.get("attempt_token")
            require(isinstance(token, str) and row["attempt_hash"] is not None and secrets.compare_digest(
                row["attempt_hash"], hashlib.sha256(token.encode()).hexdigest()),
                "缺少有效派发尝试令牌", "invalid_dispatch_attempt", 403)
            phase, state = body["phase"], row["state"]
            # A receipt can race with command-return reporting. Never downgrade it.
            if state == "acknowledged":
                if phase == "returned" and body.get("session_id") and row["session_id"] is None:
                    db.execute("UPDATE dispatches SET session_id=?,updated_at=? WHERE id=?",
                               (body["session_id"], self._dispatch_stamp(), dispatch_id))
                return {"dispatch": self._dispatch_snapshot(db, row["task_id"]), "deduplicated": True,
                        "invoke_allowed": False}
            if phase == "started":
                require(state in ("reserved", "sending"), "派发尝试不能重新开始", "dispatch_not_retryable", 409)
                if state == "reserved" and self._task(db, row["task_id"])["status"] != "queued":
                    db.execute("UPDATE dispatches SET state='blocked',reason_code='task_not_queued',updated_at=? WHERE id=?",
                               (self._dispatch_stamp(), dispatch_id))
                    self._event(db, row["task_id"], "dispatch.updated", {"dispatch_id": dispatch_id,
                        "state": "blocked", "reason_code": "task_not_queued"})
                    return {"dispatch": self._dispatch_snapshot(db, row["task_id"]),
                            "deduplicated": False, "invoke_allowed": False}
                next_state, reason = "sending", None
            elif phase == "returned":
                require(state in ("sending", "submitted"), "派发未开始或到达状态不明", "dispatch_not_retryable", 409)
                require(body.get("session_id"), "命令返回阶段须提供会话编号")
                require(row["session_id"] is None or row["session_id"] == body["session_id"],
                        "同一尝试的会话编号不能更换", "dispatch_result_conflict", 409)
                next_state, reason = "submitted", None
            elif phase == "blocked":
                require(state in ("reserved", "blocked"), "已开始的命令不能声称未调用", "dispatch_not_retryable", 409)
                require(body.get("reason_code") in ("command_missing", "unsupported_version", "extension_disabled", "configuration_error"),
                        "未调用的原因码无效")
                next_state, reason = "blocked", body["reason_code"]
            else:
                require(state in ("reserved", "sending", "submitted", "unknown"), "不能更改此派发终态", "dispatch_not_retryable", 409)
                require(body.get("reason_code", "delivery_unknown") in (
                    "command_failed", "delivery_unknown", "ack_timeout", "reservation_timeout"), "投递不明原因码无效")
                next_state, reason = "unknown", body.get("reason_code", "delivery_unknown")
            session_id = body.get("session_id", row["session_id"])
            if state == next_state and row["session_id"] == session_id and row["reason_code"] == reason:
                return {"dispatch": self._dispatch_snapshot(db, row["task_id"]), "deduplicated": True,
                        "invoke_allowed": False}
            deadline = self._dispatch_clock() + 180 if next_state == "sending" else row["deadline"]
            expires = datetime.fromtimestamp(deadline, timezone.utc).isoformat() if deadline else None
            db.execute("UPDATE dispatches SET state=?,session_id=?,reason_code=?,updated_at=?,deadline=?,expires_at=? WHERE id=?",
                       (next_state, session_id, reason, self._dispatch_stamp(), deadline, expires, dispatch_id))
            self._event(db, row["task_id"], "dispatch.updated", {"dispatch_id": dispatch_id,
                "state": next_state, "session_id": session_id, "reason_code": reason,
                "automatic_retry": False}, "extension_reported")
            return {"dispatch": self._dispatch_snapshot(db, row["task_id"]), "deduplicated": False,
                    "invoke_allowed": phase == "started" and state == "reserved"}
