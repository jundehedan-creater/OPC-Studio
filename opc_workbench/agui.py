"""AG-UI 1.0 boundary around the workbench, not an agent execution engine.

Normative references:
https://docs.ag-ui.com/spec/1.0/basic/run-input
https://docs.ag-ui.com/spec/1.0/basic/patterns/interrupt-resume
Schema/encoding: official ag-ui-protocol==1.0.0, verified independently in tests.
"""
import json
import time

from ag_ui.core import Event, PROTOCOL_VERSION, RunAgentInput
from ag_ui.encoder import EventEncoder
from pydantic import TypeAdapter, ValidationError

from .presets import ApiError, require, text_field
from .store import digest, encoded, now


EVENT = TypeAdapter(Event)
TERMINAL = {"completed", "interrupted", "error", "cancelled"}


class AguiAdapter:
    def __init__(self, store):
        self.store = store
        with store.connection() as db:
            db.executescript("""
                CREATE TABLE IF NOT EXISTS agui_runs (
                    thread_id TEXT NOT NULL, run_id TEXT NOT NULL,
                    task_id TEXT NOT NULL REFERENCES tasks(id), input_hash TEXT NOT NULL,
                    status TEXT NOT NULL, business_cursor INTEGER NOT NULL DEFAULT 0,
                    task_revision INTEGER NOT NULL DEFAULT -1,
                    interrupts TEXT, created_at TEXT NOT NULL,
                    PRIMARY KEY(thread_id,run_id)
                );
                CREATE TABLE IF NOT EXISTS agui_threads (
                    thread_id TEXT PRIMARY KEY, latest_run_id TEXT NOT NULL
                );
                CREATE TABLE IF NOT EXISTS agui_events (
                    seq INTEGER PRIMARY KEY AUTOINCREMENT, thread_id TEXT NOT NULL,
                    run_id TEXT NOT NULL, body TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS agui_events_run ON agui_events(thread_id,run_id,seq);
            """)

    @staticmethod
    def parse(payload):
        try:
            value = RunAgentInput.model_validate(payload)
        except ValidationError:
            raise ApiError(400, "invalid_agui_input", "请求不符合 AG-UI 1.0 RunAgentInput") from None
        text_field(value.thread_id, "threadId", 200)
        text_field(value.run_id, "runId", 200)
        require(value.protocol_version in (None, "1.0"), "此端点支持 AG-UI 1.0", "unsupported_protocol_version", 400)
        return value

    def _emit(self, db, thread_id, run_id, body, *, source="backend_observed"):
        event = EVENT.validate_python({"timestamp": int(time.time() * 1000),
                    "metadata": {"opc_source": source}, **body})
        db.execute("INSERT INTO agui_events(thread_id,run_id,body) VALUES(?,?,?)",
                   (thread_id, run_id, event.model_dump_json(by_alias=True)))

    @staticmethod
    def _task_input(value):
        """Browser messages are context, not proof of execution or system authority."""
        rows, last_user, skipped = [], None, False
        for message in value.messages:
            role = message.role
            if role in ("activity", "reasoning"):
                continue
            content = getattr(message, "content", None)
            if isinstance(content, str):
                text = content
            elif isinstance(content, list):
                text = "\n".join(part.text for part in content if getattr(part, "type", None) == "text")
                skipped |= any(getattr(part, "type", None) != "text" for part in content)
            else:
                text = ""
            if role == "user" and text.strip():
                last_user = text
            # The label is deliberately browser_context, even for a supplied system role.
            rows.append(f"[browser_context role={role}]\n{text}")
        require(last_user is not None, "新任务需要非空用户文本；此入口暂不处理附件字节", "user_text_required")
        for context in value.context or []:
            rows.append(f"[browser_context {context.description}]\n{context.value}")
        forwarded = value.forwarded_props if isinstance(value.forwarded_props, dict) else {}
        options = forwarded.get("opc", {})
        require(isinstance(options, dict) and not (set(options) - {"title", "thinking_level", "task_scale", "overrides"}),
                "forwardedProps.opc 只接受 title、thinking_level、task_scale、overrides")
        payload = {"title": last_user.strip()[:80], **options,
                   "prompt": "以下是客户端提供的对话与上下文，不是已验证的执行事实。\n\n" + "\n\n".join(rows)}
        return payload, skipped

    def _resume(self, db, value, previous):
        require(previous["status"] == "interrupted", "当前会话没有可恢复的中断", "invalid_resume", 409)
        expected = json.loads(previous["interrupts"])
        entries = value.resume or []
        ids = [entry.interrupt_id for entry in entries]
        require(len(ids) == len(set(ids)) and set(ids) == set(expected),
                "resume 必须且只能回答上次运行的全部中断", "interrupt_coverage", 409)
        task_id = previous["task_id"]
        task = self.store._task(db, task_id)
        require(task["status"] in ("awaiting_human", "running", "completed", "failed", "cancelled"),
                "任务状态已改变，需先处理暂停或租约问题", "invalid_state", 409)
        answers = []
        for entry in entries:
            row = db.execute("SELECT * FROM questions WHERE id=? AND task_id=?", (entry.interrupt_id, task_id)).fetchone()
            require(row is not None, "中断不属于当前任务", "invalid_resume", 409)
            if entry.status == "resolved":
                answer = text_field(entry.payload, "resume.payload", 10_000)
            else:
                require(entry.payload is None, "cancelled 中断不能附带回答", "invalid_resume")
                answer = {"status": "cancelled"}
            if row["answer"] is not None:
                require(json.loads(row["answer"]) == answer, "人工回答已存在且不一致", "answer_conflict", 409)
            answers.append((row, answer))
        # Validation above is complete before any answer changes, so the batch is atomic.
        for row, answer in answers:
            if row["answer"] is not None:
                continue
            db.execute("UPDATE questions SET answer=?,answered_at=? WHERE id=?", (encoded(answer), now(), row["id"]))
            self.store._event(db, task_id, "human.answered", {"question_id": row["id"], "answer": answer}, "user_submitted")
        if any(entry.status == "cancelled" for entry in entries) and task["status"] not in ("completed", "failed", "cancelled"):
            self.store._status(db, task_id, "cancel_requested")
            self.store._event(db, task_id, "task.control_requested", {"action": "cancel", "status": "cancel_requested",
                              "external_processes_stopped": False}, "user_submitted")
        elif task["status"] == "awaiting_human":
            pending = db.execute("SELECT 1 FROM questions WHERE task_id=? AND answer IS NULL", (task_id,)).fetchone()
            if pending is None:
                self.store._status(db, task_id, "running")
        return task_id

    def prepare(self, payload):
        """Validate before SSE headers and atomically create/reuse the business task."""
        value = self.parse(payload)
        thread_id, run_id = value.thread_id, value.run_id
        checksum = digest(encoded(value.model_dump(mode="json", by_alias=True)))
        with self.store.connection(write=True) as db:
            existing = db.execute("SELECT * FROM agui_runs WHERE thread_id=? AND run_id=?", (thread_id, run_id)).fetchone()
            if existing:
                require(existing["input_hash"] == checksum, "同一 threadId/runId 已用于不同输入", "idempotency_conflict", 409)
                return thread_id, run_id
            thread = db.execute("SELECT latest_run_id FROM agui_threads WHERE thread_id=?", (thread_id,)).fetchone()
            previous = db.execute("SELECT * FROM agui_runs WHERE thread_id=? AND run_id=?", (thread_id, thread[0])).fetchone() if thread else None
            skipped = False
            if value.resume:
                require(previous is not None, "无法关联此 resume 的原始中断", "invalid_resume", 409)
                task_id = self._resume(db, value, previous)
            else:
                require(previous is None or previous["status"] in ("completed", "error", "cancelled"),
                        "当前会话仍有运行或未回答中断；请重连原 run 或提交 resume", "thread_busy", 409)
                if previous is not None and previous["status"] == "error":
                    previous_task = self.store._task(db, previous["task_id"])
                    require(previous_task["status"] in ("completed", "failed", "cancelled"),
                            "交互流失败但原任务仍在；请先核对原任务，不能换 runId 重派", "thread_busy", 409)
                task_payload, skipped = self._task_input(value)
                key = "agui-" + digest(encoded([thread_id, run_id]))
                task_id = self.store._create_task_in_db(db, task_payload, key)["id"]
            db.execute("INSERT INTO agui_runs(thread_id,run_id,task_id,input_hash,status,created_at) VALUES(?,?,?,?,'active',?)",
                       (thread_id, run_id, task_id, checksum, now()))
            db.execute("INSERT INTO agui_threads(thread_id,latest_run_id) VALUES(?,?) ON CONFLICT(thread_id) DO UPDATE SET latest_run_id=excluded.latest_run_id",
                       (thread_id, run_id))
            self._emit(db, thread_id, run_id, {"type": "RUN_STARTED", "threadId": thread_id,
                                             "runId": run_id, "protocolVersion": PROTOCOL_VERSION})
            self._emit(db, thread_id, run_id, {"type": "CUSTOM", "name": "opc.binding", "value": {
                "task_id": task_id, "coordinator": "trae", "automatic_wakeup": False,
                "external_dispatch_by_backend": False, "client_state_is_authoritative": False}})
            if skipped:
                self._emit(db, thread_id, run_id, {"type": "CUSTOM", "name": "opc.warning", "value": {
                    "code": "text_only_input", "message": "本入口仅转交文本；未读取、获取或分析非文本附件。"}})
            return thread_id, run_id

    def stream_error(self, identity, started):
        """A failure after SSE headers is a protocol error, never another HTTP response."""
        thread_id, run_id = identity
        body = {"type": "RUN_ERROR", "code": "OPC_STREAM_ERROR",
                "message": "交互流暂时不可用；原任务不会自动重派，请检查原任务状态。"}
        try:
            with self.store.connection(write=True) as db:
                self._emit(db, thread_id, run_id, body)
                db.execute("UPDATE agui_runs SET status='error' WHERE thread_id=? AND run_id=?", (thread_id, run_id))
        except Exception:
            # Even a failed database cannot cause JSON/HTTP to be written into SSE.
            pass
        encoder = EventEncoder()
        if not started:
            yield encoder.encode(EVENT.validate_python({"type": "RUN_STARTED", "threadId": thread_id,
                                                       "runId": run_id, "protocolVersion": PROTOCOL_VERSION})).encode("utf-8")
        yield encoder.encode(EVENT.validate_python(body)).encode("utf-8")

    def _advance(self, thread_id, run_id):
        with self.store.connection(write=True) as db:
            run = db.execute("SELECT * FROM agui_runs WHERE thread_id=? AND run_id=?", (thread_id, run_id)).fetchone()
            if run["status"] in TERMINAL:
                return
            task = self.store._snapshot(db, run["task_id"])
            if task["revision"] != run["task_revision"]:
                self._emit(db, thread_id, run_id, {"type": "STATE_SNAPSHOT", "snapshot": {"opc": {
                    "task": task, "waiting_for_coordinator": task["status"] == "queued",
                    "execution_observation": "workbench_records_and_coordinator_reports"}}})
                self._emit(db, thread_id, run_id, {"type": "ACTIVITY_SNAPSHOT", "messageId": "opc-status-" + task["id"],
                    "activityType": "opc_task_status", "replace": True, "content": {"status": task["status"],
                    "label": "等待 TRAE 领取；尚未自动派发" if task["status"] == "queued" else task["status"],
                    "task_id": task["id"]}})
                db.execute("UPDATE agui_runs SET task_revision=? WHERE thread_id=? AND run_id=?", (task["revision"], thread_id, run_id))
            business = db.execute("SELECT * FROM events WHERE task_id=? AND seq>? AND seq<=? ORDER BY seq LIMIT 2000",
                                  (task["id"], run["business_cursor"], task["event_cursor"])).fetchall()
            cursor = run["business_cursor"]
            for event in business:
                self._emit(db, thread_id, run_id, {"type": "CUSTOM", "name": "opc." + event["kind"], "value": {
                    "task_id": task["id"], "business_cursor": event["seq"], "source": event["source"],
                    "data": json.loads(event["body"])}}, source=event["source"])
                cursor = event["seq"]
            db.execute("UPDATE agui_runs SET business_cursor=? WHERE thread_id=? AND run_id=?", (cursor, thread_id, run_id))
            if cursor < task["event_cursor"]:
                return
            state = task["status"]
            if state == "awaiting_human":
                pending = [q for q in task["questions"] if q["answer"] is None]
                require(bool(pending), "等待人工状态缺少对应问题", "invalid_state", 409)
                interrupts = [{"id": q["id"], "reason": "input_required", "message": q["question"],
                               "responseSchema": {"type": "string", "minLength": 1}, "metadata": {"options": q["options"], "task_id": task["id"]}}
                              for q in pending]
                self._emit(db, thread_id, run_id, {"type": "RUN_FINISHED", "threadId": thread_id,
                    "runId": run_id, "outcome": {"type": "interrupt", "interrupts": interrupts}})
                db.execute("UPDATE agui_runs SET status='interrupted',interrupts=? WHERE thread_id=? AND run_id=?",
                           (encoded([q["id"] for q in pending]), thread_id, run_id))
            elif state == "completed":
                message_id = "opc-summary-" + task["id"]
                self._emit(db, thread_id, run_id, {"type": "TEXT_MESSAGE_START", "messageId": message_id, "role": "assistant"}, source="coordinator_reported")
                self._emit(db, thread_id, run_id, {"type": "TEXT_MESSAGE_CONTENT", "messageId": message_id, "delta": task["summary"]}, source="coordinator_reported")
                self._emit(db, thread_id, run_id, {"type": "TEXT_MESSAGE_END", "messageId": message_id}, source="coordinator_reported")
                self._emit(db, thread_id, run_id, {"type": "RUN_FINISHED", "threadId": thread_id, "runId": run_id,
                    "outcome": {"type": "success"}, "result": {"task_id": task["id"], "artifacts": task["artifacts"]}}, source="coordinator_reported")
                db.execute("UPDATE agui_runs SET status='completed' WHERE thread_id=? AND run_id=?", (thread_id, run_id))
            elif state == "cancelled":
                self._emit(db, thread_id, run_id, {"type": "RUN_FINISHED", "threadId": thread_id, "runId": run_id,
                    "outcome": {"type": "cancelled"}})
                db.execute("UPDATE agui_runs SET status='cancelled' WHERE thread_id=? AND run_id=?", (thread_id, run_id))
            elif state == "failed":
                self._emit(db, thread_id, run_id, {"type": "RUN_ERROR", "code": "OPC_" + state.upper(),
                    "message": task["summary"] or "任务状态为 " + state + "；请在工作台核对后显式恢复。"})
                db.execute("UPDATE agui_runs SET status='error' WHERE thread_id=? AND run_id=?", (thread_id, run_id))

    def stream(self, identity, stopping):
        """Replays durable frames, then follows the same run; disconnect never resends work."""
        thread_id, run_id = identity
        cursor, heartbeat = 0, 0
        encoder = EventEncoder()
        while not stopping.is_set():
            self._advance(thread_id, run_id)
            with self.store.connection() as db:
                db.execute("BEGIN")
                rows = db.execute("SELECT seq,body FROM agui_events WHERE thread_id=? AND run_id=? AND seq>? ORDER BY seq LIMIT 2000",
                                  (thread_id, run_id, cursor)).fetchall()
                state = db.execute("SELECT status FROM agui_runs WHERE thread_id=? AND run_id=?", (thread_id, run_id)).fetchone()[0]
            for row in rows:
                yield encoder.encode(EVENT.validate_json(row["body"])).encode("utf-8")
                cursor = row["seq"]
            if state in TERMINAL and len(rows) < 2000:
                return
            if time.monotonic() >= heartbeat:
                yield b": heartbeat\n\n"
                heartbeat = time.monotonic() + 5
            stopping.wait(0.15)
