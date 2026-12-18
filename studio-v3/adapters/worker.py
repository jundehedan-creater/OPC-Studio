"""Text-only adapters for Hermes. A task id is consumed at most once per worker."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time

HOME = Path(os.getenv("APPDATA", str(Path.home()))) / "npm/node_modules"
BINS = {"claude_code": HOME / "@anthropic-ai/claude-code/bin/claude.exe",
        "opencode": HOME / "@opencode/cli/bin/opencode.exe"}
STATE = Path(__file__).resolve().parents[2] / "work/studio-v30/receipts"

def binary(key):
    p = BINS[key]
    if p.is_file():
        return str(p)
    name = "claude" if key == "claude_code" else "opencode"
    return shutil.which(name + (".exe" if os.name == "nt" else ""))

# A launcher is read as plain text. No batch syntax is evaluated.
ALLOWED = {
    "claude_code": {"ANTHROPIC_BASE_URL", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_API_KEY",
                    "ANTHROPIC_MODEL", "ANTHROPIC_DEFAULT_OPUS_MODEL", "ANTHROPIC_DEFAULT_SONNET_MODEL",
                    "ANTHROPIC_DEFAULT_HAIKU_MODEL", "CLAUDE_CODE_SUBAGENT_MODEL", "CLAUDE_CODE_EFFORT_LEVEL"},
    "opencode": {"DEEPSEEK_API_KEY"}
}

def child_env(key):
    env = {k:v for k,v in os.environ.items()
           if not k.startswith(("OPC_", "GITHUB_", "GH_", "NETLIFY_", "CLAUDECODE", "CODEX_"))}
    for other, keys in ALLOWED.items():
        if other != key:
            for name in keys:
                env.pop(name, None)
    settings = STATE.parent / "launchers.json"
    paths = json.loads(settings.read_text(encoding="utf-8-sig")) if settings.is_file() else {}
    if key in paths:
        path = Path(paths[key])
        if not path.is_absolute() or path.suffix.lower() not in (".bat", ".cmd"):
            raise ValueError("Use a local absolute launcher path")
        overrides = {}
        for line in path.read_bytes().decode("utf-8-sig", errors="ignore").splitlines():
            m = re.fullmatch(r'(?i)\s*@?set\s+"?([A-Z_]+)=(.*?)"?\s*',line)
            if not m or m[1].upper() not in ALLOWED[key]:
                continue
            if not m[2] or re.search(r'[%!"&|<>\r\n\x00]',m[2]):
                raise ValueError("Only literal assignments are supported")
            overrides[m[1].upper()] = m[2]
        if not overrides:
            raise ValueError("No supported launcher settings")
        if key == "claude_code" and "ANTHROPIC_BASE_URL" in overrides:
            if not {"ANTHROPIC_AUTH_TOKEN","ANTHROPIC_API_KEY"}.intersection(overrides):
                raise ValueError("Configure credentials with the endpoint")
            env.pop("ANTHROPIC_API_KEY",None)
            env.pop("ANTHROPIC_AUTH_TOKEN",None)
        env.update(overrides)
    if key == "opencode":
        env.update(OPENCODE_DISABLE_AUTOUPDATE="1", OPENCODE_DISABLE_MODELS_FETCH="1",
                   OPENCODE_CONFIG_CONTENT=json.dumps({"permission":{"*":"deny"}}))
    else:
        env.update(CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1", DISABLE_AUTOUPDATER="1")
    return env

def enable(receipt):
    """Opt in only after a non-empty reply; never publish the local registration."""
    if receipt.get("status") != "succeeded" or not receipt.get("summary","").strip():
        raise ValueError("A successful response is required")
    key = receipt["agent"]
    file = STATE.parent / (key + ".enabled.json")
    proof = {"task":receipt["task"],"binary":binary(key)}
    temp = file.with_suffix(".partial")
    temp.write_text(json.dumps(proof),encoding="utf8")
    temp.replace(file)

def parse(key, output):
    if key == "claude_code":
        obj = json.loads(output)
        if obj.get("is_error") or not isinstance(obj.get("result"), str):
            raise ValueError("Claude did not return a result")
        return obj["result"].strip()
    parts = []
    for line in output.splitlines():
        if not line.strip():
            continue
        row = json.loads(line)
        if row.get("type") in {"error","tool_use"}:
            raise ValueError("Unexpected event")
        if row.get("type") == "text":
            parts.append(row.get("part",{}).get("text",""))
    return "\n".join(parts).strip()

def reason(data):
    # Keep only coarse failure categories. Provider output can contain private material.
    for tag,pattern in [("auth","401|unauthorized|login required|not logged in|authentication"),
                        ("quota","429|rate.limit|usage.limit|balance|billing|quota|credits"),
                        ("forbidden","403|forbidden|permission denied"),
                        ("transport","ECONN|timeout|unreachable|certificate|DNS"),
                        ("model","model.*not.found|provider.*not.found"),
                        ("arguments","invalid option|unknown option|invalid argument")]:
        if re.search(pattern,data,re.I):
            return tag
    return "no_usable_reply"

def execute(key, task, text, timeout):
    if not re.fullmatch(r"[a-zA-Z0-9_-]{1,120}",task) or not text.strip() or len(text)>24000:
        raise ValueError("Invalid work order or input size")
    exe=binary(key)
    if not exe:
        raise ValueError("Worker is not installed")
    env=child_env(key)
    signature=hashlib.sha256(text.encode()).hexdigest()
    path=STATE / key / task
    path.parent.mkdir(parents=True,exist_ok=True)
    result=path/"receipt.json"
    try:
        path.mkdir()
    except FileExistsError:
        if not result.is_file():
            raise ValueError("Previous execution unresolved; check the original job")
        prior=json.loads(result.read_text(encoding="utf8"))
        if prior.get("input_hash")!=signature:
            raise ValueError("This id is already in use")
        return prior
    prompt="只分析下列获准提供的文本，不访问设备、外部资料、工具或其他成员。给出简短结论和对应的文本依据。\n"+text
    start=time.monotonic()
    receipt={"task":task,"agent":key,"input_hash":signature,"status":"failed"}
    try:
        with tempfile.TemporaryDirectory(prefix="opc-worker-") as cwd:
            args=([exe,"-p","--output-format","json","--tools","","--strict-mcp-config","--no-session-persistence","--setting-sources","user"]
                  if key=="claude_code" else [exe,"run","--format","json"])
            proc=subprocess.run(args,input=prompt.encode("utf8"),capture_output=True,timeout=timeout,cwd=cwd,env=env,
                                creationflags=getattr(subprocess,"CREATE_NO_WINDOW",0))
            receipt["exit_code"]=proc.returncode
            if proc.returncode!=0:
                receipt["reason"]=reason((proc.stdout+proc.stderr).decode("utf8",errors="replace"))
            if proc.returncode==0:
                try:
                    body=parse(key,proc.stdout.decode("utf-8-sig"))
                except (ValueError, KeyError, TypeError, AttributeError):
                    body=""
                if not body:
                    receipt["reason"]=reason((proc.stdout+proc.stderr).decode("utf8",errors="replace"))
                if body:
                    receipt.update(status="succeeded",summary=body[:12000])
    except subprocess.TimeoutExpired:
        receipt.update(status="delivery_unknown",reason="timeout")
    except (OSError,ValueError,KeyError,AttributeError,TypeError):
        receipt["reason"]="execution_or_parse_error"
    receipt["elapsed_ms"]=round(1000*(time.monotonic()-start))
    temp=result.with_suffix(".partial")
    temp.write_text(json.dumps(receipt,ensure_ascii=False),encoding="utf8")
    temp.replace(result)
    return receipt

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("agent",choices=list(BINS))
    parser.add_argument("--task",required=True)
    parser.add_argument("--timeout",type=int,default=150,choices=range(10,1801),metavar="SECONDS")
    parser.add_argument("--enable-on-success",action="store_true")
    args=parser.parse_args()
    try:
        response=execute(args.agent,args.task,sys.stdin.buffer.read(96001).decode("utf8"),args.timeout)
        if args.enable_on_success and response["status"]=="succeeded":
            enable(response)
    except (OSError,ValueError) as exc:
        response={"status":"blocked","reason":str(exc)[:160]}
    sys.stdout.buffer.write((json.dumps(response,ensure_ascii=False)+"\n").encode("utf8"))
    sys.exit(0 if response["status"]=="succeeded" else 1)
