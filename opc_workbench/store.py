"""Durable task state. No model calls, shell commands, or implicit agent dispatch."""
from contextlib import contextmanager
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import secrets
import sqlite3
import time
import uuid

from .presets import ApiError, INTEGRATED_IDS, effective_config, require, text_field
from .dispatch import DispatchStore
from .text_receipts import WORKERS, receipt, registered


def now():
    return datetime.now(timezone.utc).isoformat()


def encoded(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def identifier(prefix):
    return prefix + "_" + uuid.uuid4().hex


def digest(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


class Store(DispatchStore):
    def __init__(self, data_dir: Path, artifact_root: Path):
        self.data_dir = Path(data_dir).resolve()
        self.artifact_root = Path(artifact_root).resolve()
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.artifact_root.mkdir(parents=True, exist_ok=True)
        self.database = self.data_dir / "workbench.sqlite3"
        with self.connection() as db:
            db.execute("PRAGMA journal_mode=WAL")
            db.executescript("""
                CREATE TABLE IF NOT EXISTS tasks (
                    id TEXT PRIMARY KEY, idempotency_key TEXT UNIQUE NOT NULL,
                    payload_hash TEXT NOT NULL, payload TEXT NOT NULL, config TEXT NOT NULL,
                    status TEXT NOT NULL, owner TEXT, lease_hash TEXT, lease_until REAL,
                    summary TEXT, checks TEXT, revision INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS orders (
                    id TEXT PRIMARY KEY, task_id TEXT NOT NULL REFERENCES tasks(id),
                    body TEXT NOT NULL, status TEXT NOT NULL, result TEXT,
                    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS events (
                    seq INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT NOT NULL REFERENCES tasks(id),
                    kind TEXT NOT NULL, source TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS events_task_seq ON events(task_id,seq);
                CREATE TABLE IF NOT EXISTS questions (
                    id TEXT PRIMARY KEY, task_id TEXT NOT NULL REFERENCES tasks(id),
                    body TEXT NOT NULL, answer TEXT, created_at TEXT NOT NULL, answered_at TEXT
                );
                CREATE TABLE IF NOT EXISTS artifacts (
                    id TEXT PRIMARY KEY, task_id TEXT NOT NULL REFERENCES tasks(id),
                    body TEXT NOT NULL, created_at TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS dispatches (
                    id TEXT PRIMARY KEY, task_id TEXT UNIQUE NOT NULL REFERENCES tasks(id),
                    state TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
                    client_id TEXT, attempt_id TEXT, attempt_hash TEXT, session_id TEXT,
                    reason_code TEXT, deadline REAL, expires_at TEXT
                );
            """)

    @contextmanager
    def connection(self, *, write=False):
        db = sqlite3.connect(self.database, timeout=10, isolation_level=None)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys=ON")
        try:
            if write:
                db.execute("BEGIN IMMEDIATE")
            yield db
            if write:
                db.commit()
        except BaseException:
            if write:
                db.rollback()
            raise
        finally:
            db.close()

    def _task(self, db, task_id):
        row = db.execute("SELECT * FROM tasks WHERE id=?", (task_id,)).fetchone()
        require(row is not None, "任务不存在", "not_found", 404)
        return row

    def _event(self, db, task_id, kind, body, source="backend_observed"):
        db.execute("INSERT INTO events(task_id,kind,source,body,created_at) VALUES(?,?,?,?,?)",
                   (task_id, kind, source, encoded(body), now()))
        db.execute("UPDATE tasks SET updated_at=?,revision=revision+1 WHERE id=?", (now(), task_id))

    def _status(self, db, task_id, status):
        db.execute("UPDATE tasks SET status=?,updated_at=? WHERE id=?",
                   (status, now(), task_id))

    def _lease(self, db, task_id, token):
        task = self._task(db, task_id)
        require(isinstance(token, str) and bool(task["lease_hash"])
                and secrets.compare_digest(task["lease_hash"], digest(token)),
                "缺少有效的 TRAE 任务租约", "invalid_lease", 403)
        require(task["lease_until"] > time.time(), "租约已过期；需人工检查，不会自动重派", "lease_expired", 409)
        require(task["status"] not in ("completed", "failed", "cancelled", "needs_attention", "paused"),
                "此状态不允许继续执行", "invalid_state", 409)
        return task

    def _snapshot(self, db, task_id):
        row = self._task(db, task_id)
        payload = json.loads(row["payload"])
        result = {**payload, "id": row["id"], "status": row["status"],
                  "config": json.loads(row["config"]), "revision": row["revision"],
                  "coordinator": row["owner"], "created_at": row["created_at"], "updated_at": row["updated_at"],
                  "summary": row["summary"], "checks": json.loads(row["checks"]) if row["checks"] else None}
        result["work_orders"] = [self._order_value(x) for x in db.execute(
            "SELECT * FROM orders WHERE task_id=? ORDER BY rowid", (task_id,))]
        result["questions"] = [{"id": x["id"], **json.loads(x["body"]),
                                "answer": json.loads(x["answer"]) if x["answer"] else None,
                                "created_at": x["created_at"], "answered_at": x["answered_at"]}
                               for x in db.execute("SELECT * FROM questions WHERE task_id=? ORDER BY rowid", (task_id,))]
        result["artifacts"] = [{"id": x["id"], **json.loads(x["body"])} for x in db.execute(
            "SELECT * FROM artifacts WHERE task_id=? ORDER BY rowid", (task_id,))]
        result["event_cursor"] = db.execute("SELECT COALESCE(MAX(seq),0) FROM events WHERE task_id=?", (task_id,)).fetchone()[0]
        result["dispatch"] = self._dispatch_snapshot(db, task_id)
        return result

    @staticmethod
    def _order_value(row):
        return {"id": row["id"], **json.loads(row["body"]), "status": row["status"],
                "result": json.loads(row["result"]) if row["result"] else None,
                "created_at": row["created_at"], "updated_at": row["updated_at"]}

    def get_task(self, task_id):
        with self.connection(write=True) as db:
            self._expire_dispatches(db)
            return self._snapshot(db, task_id)

    def list_tasks(self, limit=50):
        require(type(limit) is int and 1 <= limit <= 200, "limit 必须为 1–200")
        with self.connection() as db:
            rows = db.execute("SELECT id,status,payload,created_at,updated_at,revision FROM tasks ORDER BY rowid DESC LIMIT ?", (limit,))
            return [{"id": row["id"], "status": row["status"], "title": json.loads(row["payload"])["title"],
                     "thinking_level": json.loads(row["payload"])["thinking_level"],
                     "created_at": row["created_at"], "updated_at": row["updated_at"], "revision": row["revision"]} for row in rows]

    def create_task(self, payload, idempotency_key):
        with self.connection(write=True) as db:
            return self._create_task_in_db(db, payload, idempotency_key)

    def _create_task_in_db(self, db, payload, idempotency_key):
        """Also used by the AG-UI adapter to atomically bind a run to its task."""
        require(isinstance(payload, dict) and not (set(payload) - {"title", "prompt", "thinking_level", "task_scale", "overrides"}), "任务存在未知字段")
        text_field(idempotency_key, "Idempotency-Key", 128)
        normal = {"title": text_field(payload.get("title"), "title", 200),
                  "prompt": text_field(payload.get("prompt"), "prompt"),
                  "thinking_level": payload.get("thinking_level", "medium"),
                  "task_scale": payload.get("task_scale", "auto"), "overrides": payload.get("overrides", {})}
        require(isinstance(normal["task_scale"], str) and normal["task_scale"] in ("auto", "small", "medium", "large"), "task_scale 无效")
        config = effective_config(normal["thinking_level"], normal["overrides"])
        checksum = digest(encoded(normal))
        saved = db.execute("SELECT id,payload_hash FROM tasks WHERE idempotency_key=?", (idempotency_key,)).fetchone()
        if saved:
            require(saved["payload_hash"] == checksum, "同一幂等编号已用于不同内容", "idempotency_conflict", 409)
            return {**self._snapshot(db, saved["id"]), "deduplicated": True}
        task_id, stamp = identifier("task"), now()
        db.execute("INSERT INTO tasks(id,idempotency_key,payload_hash,payload,config,status,created_at,updated_at) VALUES(?,?,?,?,?,'queued',?,?)",
                   (task_id, idempotency_key, checksum, encoded(normal), encoded(config), stamp, stamp))
        self._event(db, task_id, "task.submitted", {"thinking_level": normal["thinking_level"], "config": config})
        return self._snapshot(db, task_id)

    def claim_task(self, coordinator="trae", lease_seconds=600, task_id=None):
        require(coordinator == "trae", "当前仅允许 TRAE 担任协调者")
        require(type(lease_seconds) is int and 30 <= lease_seconds <= 3600, "lease_seconds 必须为 30–3600")
        if task_id is not None:
            text_field(task_id, "task_id", 200)
        target_conflict = False
        with self.connection(write=True) as db:
            for row in db.execute("SELECT id FROM tasks WHERE lease_hash IS NOT NULL AND lease_until < ? AND status NOT IN ('completed','failed','cancelled','paused','needs_attention')", (time.time(),)).fetchall():
                self._status(db, row["id"], "needs_attention")
                self._event(db, row["id"], "task.lease_expired", {"automatic_redispatch": False})
            if task_id is None:
                task = db.execute("SELECT id FROM tasks WHERE status='queued' ORDER BY rowid LIMIT 1").fetchone()
            else:
                found = self._task(db, task_id)
                target_conflict = found["status"] != "queued"
                task = db.execute("SELECT id FROM tasks WHERE id=? AND status='queued'", (task_id,)).fetchone()
            if task is None and not target_conflict:
                return {"task": None}
            if not target_conflict:
                token = secrets.token_urlsafe(32)
                db.execute("UPDATE tasks SET owner=?,lease_hash=?,lease_until=? WHERE id=?",
                           (coordinator, digest(token), time.time() + lease_seconds, task["id"]))
                human_pending = db.execute("SELECT 1 FROM questions WHERE task_id=? AND answer IS NULL", (task["id"],)).fetchone()
                self._status(db, task["id"], "awaiting_human" if human_pending else "planning")
                self._event(db, task["id"], "task.claimed", {"coordinator": coordinator, "lease_seconds": lease_seconds})
                self._acknowledge_dispatch(db, task["id"])
                return {"task": self._snapshot(db, task["id"]), "lease_token": token, "lease_seconds": lease_seconds}
        # Commit any observed lease expiry even when a selected task is no longer queued.
        raise ApiError(409, "task_not_queued", "任务不在排队中；请核对原任务，不要重复投递")

    def heartbeat(self, task_id, token, lease_seconds=600):
        require(type(lease_seconds) is int and 30 <= lease_seconds <= 3600, "lease_seconds 必须为 30–3600")
        with self.connection(write=True) as db:
            self._lease(db, task_id, token)
            db.execute("UPDATE tasks SET lease_until=? WHERE id=?", (time.time() + lease_seconds, task_id))
            return {"task_id": task_id, "lease_seconds": lease_seconds}

    def create_order(self, task_id, token, body):
        require(isinstance(body, dict) and not (set(body) - {"id", "agent_id", "title", "instructions", "depends_on", "parent_id", "rework_of", "rework_reason"}), "工作单存在未知字段")
        order_id = body.get("id")
        require(isinstance(order_id, str) and re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}", order_id), "工作单 id 必须为 1–80 位字母数字、下划线或短横线")
        text_field(body.get("title"), "title", 200)
        text_field(body.get("instructions"), "instructions")
        dependencies = body.get("depends_on", [])
        require(isinstance(dependencies, list) and all(isinstance(x, str) for x in dependencies)
                and len(set(dependencies)) == len(dependencies) and order_id not in dependencies, "依赖列表无效")
        with self.connection(write=True) as db:
            task = self._lease(db, task_id, token)
            require(task["status"] in ("planning", "running"), "任务暂不允许新增派工", "invalid_state", 409)
            config = json.loads(task["config"])
            require(body.get("agent_id") in config["allowed_agents"], "该 Agent 不在用户允许范围内", "agent_not_allowed", 409)
            normal = {"id": order_id, "agent_id": body["agent_id"], "title": body["title"], "instructions": body["instructions"],
                      "depends_on": dependencies, "parent_id": body.get("parent_id"),
                      "rework_of": body.get("rework_of"), "rework_reason": body.get("rework_reason", "")}
            existing = db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone()
            if existing:
                require(existing["task_id"] == task_id and json.loads(existing["body"]) == normal, "工作单编号已用于不同内容", "idempotency_conflict", 409)
                return {**self._order_value(existing), "deduplicated": True}
            orders = {x["id"]: x for x in db.execute("SELECT * FROM orders WHERE task_id=?", (task_id,))}
            require(len(orders) < config["budget"]["max_work_orders"], "超过工作单数量上限", "budget_exceeded", 409)
            refs = dependencies + [x for x in (normal["parent_id"], normal["rework_of"]) if x is not None]
            require(all(isinstance(x, str) and x in orders for x in refs), "依赖、父工作单或返工对象必须是本任务已有工作单")
            if normal["rework_of"]:
                original = orders[normal["rework_of"]]
                require(original["status"] == "failed", "只能对明确失败的工作单创建返工", "invalid_state", 409)
                text_field(normal["rework_reason"], "rework_reason", 10_000)
                rounds, previous = 1, json.loads(original["body"])["rework_of"]
                while previous:
                    rounds += 1
                    previous = json.loads(orders[previous]["body"])["rework_of"]
                require(rounds <= config["budget"]["max_rework_rounds"], "超过返工轮数上限", "budget_exceeded", 409)
            stamp = now()
            db.execute("INSERT INTO orders(id,task_id,body,status,created_at,updated_at) VALUES(?,?,?,'pending',?,?)",
                       (order_id, task_id, encoded(normal), stamp, stamp))
            self._event(db, task_id, "order.created", normal, "coordinator_reported")
            return self._order_value(db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone())

    def start_order(self, task_id, token, order_id):
        with self.connection(write=True) as db:
            task = self._lease(db, task_id, token)
            require(task["status"] in ("planning", "running"), "任务已暂停派工或等待用户", "invalid_state", 409)
            orders = {x["id"]: x for x in db.execute("SELECT * FROM orders WHERE task_id=?", (task_id,))}
            require(order_id in orders, "工作单不存在", "not_found", 404)
            order = orders[order_id]
            require(order["status"] == "pending", "工作单不能重复启动", "invalid_state", 409)
            body = json.loads(order["body"])
            require(body["agent_id"] in INTEGRATED_IDS, "此 Agent 尚未接入，不能显示为真实运行", "not_integrated", 409)
            if body["agent_id"] in WORKERS:
                require(registered(body["agent_id"]), "本机文本适配器尚未就绪", "not_integrated", 409)
            require(all(orders[x]["status"] == "succeeded" for x in body["depends_on"]), "上游工作尚未成功", "dependency_pending", 409)
            parallel = sum(x["status"] in ("running", "delivery_unknown") for x in orders.values())
            require(parallel < json.loads(task["config"])["budget"]["max_parallel"], "达到并发上限；投递不明的工作仍占用名额", "budget_exceeded", 409)
            db.execute("UPDATE orders SET status='running',updated_at=? WHERE id=?", (now(), order_id))
            self._status(db, task_id, "running")
            self._event(db, task_id, "order.started", {"order_id": order_id, "dispatch_performed_by_backend": False}, "coordinator_reported")
            return self._order_value(db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone())

    def finish_order(self, task_id, token, order_id, result):
        require(isinstance(result, dict) and not (set(result) - {"status", "summary", "evidence", "external_ref"}), "工作单结果存在未知字段")
        require(result.get("status") in ("succeeded", "failed", "delivery_unknown"), "结果状态无效")
        text_field(result.get("summary"), "summary")
        evidence = result.get("evidence", [])
        require(isinstance(evidence, list) and all(isinstance(x, str) for x in evidence), "evidence 必须为证据位置列表")
        external_ref = result.get("external_ref", {})
        require(isinstance(external_ref, dict) and set(external_ref) <= {"bridge", "task_id", "session_id", "run_id"}
                and all(isinstance(x, str) and len(x) <= 500 for x in external_ref.values()), "external_ref 只接受桥接与运行编号，不能写入凭据")
        normal = {"status": result["status"], "summary": result["summary"], "evidence": evidence, "external_ref": external_ref}
        with self.connection(write=True) as db:
            self._lease(db, task_id, token)
            order = db.execute("SELECT * FROM orders WHERE id=? AND task_id=?", (order_id, task_id)).fetchone()
            require(order is not None, "工作单不存在", "not_found", 404)
            if order["result"] and json.loads(order["result"]) == normal:
                return {**self._order_value(order), "deduplicated": True}
            require(order["status"] in ("running", "delivery_unknown"), "只有已启动或投递不明的工作单可写结果", "invalid_state", 409)
            agent = json.loads(order["body"])["agent_id"]
            if agent in WORKERS and normal["status"] == "succeeded":
                proof = receipt(agent, order_id)
                require(proof is not None and proof["summary"] == normal["summary"],
                        "请按原工作单编号提供该成员成功回执的 summary 原文", "missing_worker_receipt", 409)
            db.execute("UPDATE orders SET status=?,result=?,updated_at=? WHERE id=?", (normal["status"], encoded(normal), now(), order_id))
            self._event(db, task_id, "order.result", {"order_id": order_id, **normal}, "coordinator_reported")
            return self._order_value(db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone())

    def ask_human(self, task_id, token, question, options=None):
        text_field(question, "question", 10_000)
        options = [] if options is None else options
        require(isinstance(options, list) and len(options) <= 10
                and all(isinstance(x, str) and 0 < len(x) <= 500 for x in options), "options 必须为最多十个文本选项")
        with self.connection(write=True) as db:
            task = self._lease(db, task_id, token)
            require(task["status"] in ("planning", "running", "awaiting_human"), "当前状态不允许请求用户判断", "invalid_state", 409)
            question_id = identifier("question")
            body = {"question": question, "options": options}
            db.execute("INSERT INTO questions(id,task_id,body,created_at) VALUES(?,?,?,?)", (question_id, task_id, encoded(body), now()))
            self._status(db, task_id, "awaiting_human")
            self._event(db, task_id, "human.requested", {"question_id": question_id, **body}, "coordinator_reported")
            return {"question_id": question_id, **body}

    def answer_human(self, task_id, question_id, answer):
        text_field(answer, "answer", 10_000)
        with self.connection(write=True) as db:
            task = self._task(db, task_id)
            question = db.execute("SELECT * FROM questions WHERE id=? AND task_id=?", (question_id, task_id)).fetchone()
            require(question is not None, "确认项不存在", "not_found", 404)
            if question["answer"]:
                require(json.loads(question["answer"]) == answer, "确认项已被回答，不能覆盖", "answer_conflict", 409)
                return {"question_id": question_id, "answer": answer, "deduplicated": True}
            require(task["status"] == "awaiting_human", "任务当前不在等待用户；请先处理任务状态", "invalid_state", 409)
            db.execute("UPDATE questions SET answer=?,answered_at=? WHERE id=?", (encoded(answer), now(), question_id))
            pending = db.execute("SELECT COUNT(*) FROM questions WHERE task_id=? AND answer IS NULL", (task_id,)).fetchone()[0]
            if not pending:
                self._status(db, task_id, "running")
            self._event(db, task_id, "human.answered", {"question_id": question_id, "answer": answer}, "user_submitted")
            return self._snapshot(db, task_id)

    def control(self, task_id, action, acknowledge_inflight=False):
        require(action in ("pause", "resume", "cancel"), "action 必须为 pause/resume/cancel")
        with self.connection(write=True) as db:
            task = self._task(db, task_id)
            status = task["status"]
            require(status not in ("completed", "failed", "cancelled"), "当前状态不接受此控制操作", "invalid_state", 409)
            if action == "resume":
                require(status in ("paused", "needs_attention"), "只能恢复已暂停或需人工核对的任务", "invalid_state", 409)
                if status == "needs_attention":
                    active = db.execute("SELECT 1 FROM orders WHERE task_id=? AND status IN ('running','delivery_unknown')", (task_id,)).fetchone()
                    require(active is None or acknowledge_inflight is True,
                            "恢复前需确认：现有在途工作仅查询原编号，不重新发送", "inflight_acknowledgement_required", 409)
                db.execute("UPDATE tasks SET owner=NULL,lease_hash=NULL,lease_until=NULL WHERE id=?", (task_id,))
                next_status = "queued"
            elif status in ("queued", "paused"):
                next_status = "paused" if action == "pause" else "cancelled"
            else:
                require(status != "needs_attention", "需先人工核对并显式恢复任务", "invalid_state", 409)
                next_status = "pause_requested" if action == "pause" else "cancel_requested"
                require(not (status == "cancel_requested" and action == "pause"), "取消请求不能被暂停请求覆盖", "invalid_state", 409)
            self._status(db, task_id, next_status)
            self._event(db, task_id, "task.control_requested", {"action": action, "status": next_status,
                        "external_processes_stopped": False, "acknowledge_inflight": acknowledge_inflight is True}, "user_submitted")
            return self._snapshot(db, task_id)

    def acknowledge_control(self, task_id, token):
        with self.connection(write=True) as db:
            task = self._lease(db, task_id, token)
            require(task["status"] in ("pause_requested", "cancel_requested"), "没有待处理的暂停或取消请求", "invalid_state", 409)
            unresolved = db.execute("SELECT COUNT(*) FROM orders WHERE task_id=? AND status IN ('running','delivery_unknown')", (task_id,)).fetchone()[0]
            require(unresolved == 0, "仍有运行或投递不明的工作；不能声称已停止", "work_still_active", 409)
            status = "paused" if task["status"] == "pause_requested" else "cancelled"
            self._status(db, task_id, status)
            db.execute("UPDATE tasks SET lease_hash=NULL,lease_until=NULL,owner=NULL WHERE id=?", (task_id,))
            self._event(db, task_id, "task.control_acknowledged", {"status": status}, "coordinator_reported")
            return self._snapshot(db, task_id)

    def complete_task(self, task_id, token, summary, checks):
        text_field(summary, "summary")
        require(isinstance(checks, list) and checks and all(isinstance(x, dict) and set(x) == {"name", "passed"}
                and isinstance(x["name"], str) and x["name"].strip() and x["passed"] is True for x in checks),
                "完成任务必须提供非空、全部通过的验收项")
        with self.connection(write=True) as db:
            task = self._lease(db, task_id, token)
            require(task["status"] in ("planning", "running"), "当前状态不能完成任务", "invalid_state", 409)
            orders = {x["id"]: x for x in db.execute("SELECT * FROM orders WHERE task_id=?", (task_id,))}
            repaired = set()
            for order in orders.values():
                if order["status"] == "succeeded":
                    previous = json.loads(order["body"])["rework_of"]
                    while previous:
                        repaired.add(previous)
                        previous = json.loads(orders[previous]["body"])["rework_of"]
            require(all(x["status"] == "succeeded" or (x["status"] == "failed" and x["id"] in repaired) for x in orders.values()),
                    "仍有未完成、失败未修复或投递不明的工作单", "unfinished_work", 409)
            require(not db.execute("SELECT 1 FROM questions WHERE task_id=? AND answer IS NULL", (task_id,)).fetchone(),
                    "仍有未回答的人工确认项", "human_pending", 409)
            if json.loads(task["config"])["human_mode"] == "key_checkpoints":
                require(db.execute("SELECT 1 FROM questions WHERE task_id=? AND answer IS NOT NULL", (task_id,)).fetchone() is not None,
                        "用户选择了关键节点确认，至少需要一次实际人工确认", "human_confirmation_required", 409)
            db.execute("UPDATE tasks SET summary=?,checks=? WHERE id=?", (summary, encoded(checks), task_id))
            self._status(db, task_id, "completed")
            self._event(db, task_id, "task.completed", {"summary": summary, "checks": checks}, "coordinator_reported")
            return self._snapshot(db, task_id)

    def fail_task(self, task_id, token, reason):
        text_field(reason, "reason")
        with self.connection(write=True) as db:
            self._lease(db, task_id, token)
            active = db.execute("SELECT 1 FROM orders WHERE task_id=? AND status IN ('running','delivery_unknown')", (task_id,)).fetchone()
            require(active is None, "仍有在途工作；先记录终态或查明投递情况", "work_still_active", 409)
            db.execute("UPDATE tasks SET summary=? WHERE id=?", (reason, task_id))
            self._status(db, task_id, "failed")
            self._event(db, task_id, "task.failed", {"reason": reason}, "coordinator_reported")
            return self._snapshot(db, task_id)

    def add_artifact(self, task_id, token, relative_path, title):
        text_field(relative_path, "relative_path", 1000)
        text_field(title, "title", 200)
        path = self.artifact_path(relative_path)
        require(path.is_file(), "产物文件不存在", "not_found", 404)
        require(path.stat().st_size <= 50 * 1024 * 1024, "单个产物不能超过 50 MiB")
        content = path.read_bytes()
        body = {"title": title, "relative_path": path.relative_to(self.artifact_root).as_posix(),
                "sha256": hashlib.sha256(content).hexdigest(), "size": len(content)}
        with self.connection(write=True) as db:
            self._lease(db, task_id, token)
            artifact_id = identifier("artifact")
            db.execute("INSERT INTO artifacts(id,task_id,body,created_at) VALUES(?,?,?,?)", (artifact_id, task_id, encoded(body), now()))
            self._event(db, task_id, "artifact.registered", {"artifact_id": artifact_id, **body})
            return {"id": artifact_id, **body}

    def artifact_path(self, relative_path):
        raw = Path(relative_path)
        require(not raw.is_absolute() and not raw.drive, "只接受产物目录内的相对路径")
        path = (self.artifact_root / raw).resolve()
        require(path.is_relative_to(self.artifact_root), "文件超出产物目录", "path_not_allowed", 403)
        return path

    def read_artifact(self, artifact_id):
        with self.connection() as db:
            row = db.execute("SELECT body FROM artifacts WHERE id=?", (artifact_id,)).fetchone()
            require(row is not None, "产物不存在", "not_found", 404)
            body = json.loads(row["body"])
        path = self.artifact_path(body["relative_path"])
        require(path.is_file(), "产物文件已不存在", "not_found", 404)
        require(path.stat().st_size <= 50 * 1024 * 1024, "产物文件超过大小限制", "artifact_changed", 409)
        content = path.read_bytes()
        require(hashlib.sha256(content).hexdigest() == body["sha256"], "产物已变化，需要重新登记", "artifact_changed", 409)
        return body, content

    def events(self, after=0, task_id=None, limit=200):
        require(type(after) is int and after >= 0, "after 必须为非负整数")
        require(type(limit) is int and 1 <= limit <= 1000, "limit 必须为 1–1000")
        with self.connection() as db:
            sql, args = "SELECT * FROM events WHERE seq > ?", [after]
            if task_id:
                self._task(db, task_id)
                sql += " AND task_id=?"
                args.append(task_id)
            args.append(limit)
            rows = db.execute(sql + " ORDER BY seq LIMIT ?", args)
            return [{"seq": row["seq"], "task_id": row["task_id"], "kind": row["kind"],
                     "source": row["source"], "data": json.loads(row["body"]), "created_at": row["created_at"]} for row in rows]

