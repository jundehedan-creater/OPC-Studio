"""Opt-in Routine webhook bridge. Read only operator-supplied result files."""
import hashlib, json, os, re, secrets, time, uuid
from datetime import datetime, timezone
from pathlib import Path
from urllib import request,error,parse
ROOT=Path(__file__).resolve().parent
WORK=ROOT.parents[1]/"work/grok-bridge-state"
CONFIG=WORK/"connection.json"
JOBS=WORK/"jobs"
TERMINAL={'completed','failed','rejected','delivery_unknown','needs_approval'}
BRIDGE_VERSION="3.0.0"

class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None

def read_config():
    config=json.loads(CONFIG.read_text(encoding='utf-8-sig'))
    url=parse.urlsplit(config.get("webhook_url",""))
    if url.scheme!="https" or not url.hostname or url.username or url.password or url.fragment:
        raise ValueError("Configure a personal HTTPS webhook")
    if not config.get("agent_id") or not os.getenv("OPC_GROK_TOKEN"):
        raise ValueError("Set agent_id and OPC_GROK_TOKEN")
    return config

def now():
    return datetime.now(timezone.utc).isoformat()


def atomic_json(path: Path, value: dict):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(path.name + '.' + uuid.uuid4().hex + '.tmp')
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding='utf8')
    os.replace(temporary, path)


def job_dir(task_id: str) -> Path:
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]{0,79}', task_id):
        raise ValueError('task_id 必须为 1–80 位字母、数字、下划线或短横线，且以字母或数字开头')
    return JOBS / task_id


def public_record(record: dict) -> dict:
    omit = {'payload', 'prompt_sha256', 'bridge_nonce', 'submitted_epoch_ms'}
    return {key: value for key, value in record.items() if key not in omit}


def get_task(task_id: str) -> dict:
    path = job_dir(task_id) / 'task.json'
    if not path.exists():
        return {'task_id': task_id, 'status': 'not_found'}
    record = json.loads(path.read_text(encoding='utf8'))
    if record['status'] in ('completed','failed','rejected'):
        return public_record(record)
    if record['status'] == 'submitting' and int(time.time() * 1000) - record['submitted_epoch_ms'] > 30000:
        record.update(status='delivery_unknown', error='提交进程未记录 HTTP 返回；服务端可能已收到，勿自动重发。')
        atomic_json(path, record)
    reply=WORK/"inbox"/(task_id+".json")
    if reply.is_file():
        if reply.stat().st_size>1048576:
            raise ValueError("Result exceeds 1 MiB")
        value=json.loads(reply.read_text(encoding="utf-8-sig"))
        if not isinstance(value,dict) or value.get("task_id")!=task_id or value.get("bridge_nonce")!=record["bridge_nonce"]:
            raise ValueError("Reply does not match the submitted task")
        if value.get("status") not in ("completed","failed","needs_approval") or not isinstance(value.get("summary"),str) or not value["summary"].strip():
            raise ValueError("Expected status and summary")
        safe={k:value[k] for k in ("status","summary","task_id")}
        for key in ("artifacts","failed_checks"):
            safe[key]=[v for v in value.get(key,[]) if isinstance(v,str)] if isinstance(value.get(key),list) else []
        record.update(status=safe["status"],result=safe,result_source="operator_import",observed_at=now(),message="用户导入的回执，仍须验收。")
        atomic_json(path,record)
    return public_record(record)


def submit(task_id: str, prompt: str, deliverables: str = '', acceptance_criteria: str = '') -> dict:
    config = read_config()
    if not prompt.strip() or len(prompt) + len(deliverables) + len(acceptance_criteria) > 100000:
        raise ValueError('任务不能为空且总长度不能超过 100000 个字符')
    key = os.environ["OPC_GROK_TOKEN"]
    JOBS.mkdir(parents=True, exist_ok=True)
    directory = job_dir(task_id)
    digest = hashlib.sha256(json.dumps([prompt, deliverables, acceptance_criteria], ensure_ascii=False).encode('utf8')).hexdigest()
    try:
        directory.mkdir()
    except FileExistsError:
        path = directory / 'task.json'
        if not path.exists():
            return {'task_id': task_id, 'status': 'submitting', 'message': '同编号任务正在初始化，先查询，勿改编号重发'}
        saved = json.loads(path.read_text(encoding='utf8'))
        if saved['prompt_sha256'] != digest:
            raise ValueError('task_id 已用于不同内容；不能覆盖或重发')
        return {**get_task(task_id), 'deduplicated': True}
    nonce = secrets.token_hex(16)
    payload = {'task_id': task_id, 'bridge_nonce': nonce, 'prompt': prompt,
               'deliverables': deliverables, 'acceptance_criteria': acceptance_criteria,
               'result_contract': {'task_id': task_id, 'bridge_nonce': nonce,
                    'status': 'completed | failed | needs_approval',
                    'summary': '最终结果或明确失败原因', 'artifacts': [], 'failed_checks': []}}
    record = {'task_id': task_id, 'bot_name': config.get('bot_name', 'OPC 云端调度'),
              'agent_id': config['agent_id'], 'status': 'submitting', 'created_at': now(),
              'submitted_epoch_ms': int(time.time() * 1000), 'prompt_sha256': digest,
              'bridge_nonce': nonce, 'payload': payload}
    path = directory / 'task.json'
    atomic_json(path, record)
    call = request.Request(config['webhook_url'], data=json.dumps(payload, ensure_ascii=False).encode('utf8'),
                           method='POST', headers={'Authorization': 'Bearer ' + key,
                                                   'Content-Type': 'application/json'})
    try:
        with request.build_opener(NoRedirect).open(call, timeout=20) as response:
            code = response.status
            raw = response.read(1024 * 1024)
        if code != 200:
            record.update(status='rejected', http_status=code, error='Webhook 未返回HTTP 200')
        else:
            try:
                value = json.loads(raw)
            except ValueError:
                value = {}
            record.update(status='accepted', http_status=code, accepted_at=now(),
                          run_id=value.get('runUuid') if isinstance(value, dict) else None,
                          message='Grok Bot 已接收；尚未确认执行完成。请继续 wait/get。')
    except error.HTTPError as exc:
        record.update(status='rejected', http_status=exc.code,
                      error=f'Webhook 返回 HTTP {exc.code}；检查 Routine 状态和当前凭据，勿自动更换编号重发')
    except (OSError, error.URLError) as exc:
        # A timed out POST might have reached the service. Never silently resend.
        record.update(status='delivery_unknown', error='网络调用未确认；服务端可能已收到。先检查 Bot 对话，勿自动重发。',
                      network_error_type=type(exc).__name__)
    atomic_json(path, record)
    return public_record(record)


def serve():
    from mcp.server import MCPServer
    mcp=MCPServer("Grok Bot bridge", instructions="仅在用户授权后派发。accepted 只表示接收。get/wait 读取用户放入 inbox 的 JSON 回执。投递不明时勿重发。")

    @mcp.tool()
    def grok_bot_connection_status() -> dict:
        """检查本机配置，不发送信息。"""
        try:
            read_config()
            return {"configured":True,"result_transport":"operator_import"}
        except (ValueError, OSError):
            return {"configured":False}

    @mcp.tool()
    def submit_grok_task(task_id: str, prompt: str, deliverables: str = '', acceptance_criteria: str = '') -> dict:
        """向专用 Grok Bot 提交任务。task_id 唯一并去重。HTTP 200 只记 accepted；用 wait/get 等待结果。"""
        return submit(task_id, prompt, deliverables, acceptance_criteria)

    @mcp.tool()
    def get_grok_task(task_id: str) -> dict:
        """回取此 task_id 的 Bot 结果。读取用户提供的回执。"""
        return get_task(task_id)

    @mcp.tool()
    def wait_grok_task(task_id: str, wait_seconds: int = 15) -> dict:
        """等最多 25 秒。accepted 不代表完成，网络投递不明时请先检查原对话。"""
        if not 0 <= wait_seconds <= 25:
            raise ValueError('wait_seconds 必须为 0–25')
        deadline = time.monotonic() + wait_seconds
        while True:
            value = get_task(task_id)
            if value['status'] in TERMINAL or value['status'] == 'not_found' or time.monotonic() >= deadline:
                return value
            time.sleep(0.5)

    mcp.run(transport='stdio')


if __name__ == '__main__':
    serve()
