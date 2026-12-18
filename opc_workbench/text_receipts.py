"""Local opt-in for Studio's two text adapters. No credential reads or tool execution."""
import json
import re
from pathlib import Path

WORKERS = frozenset({"claude_code", "opencode"})
BASE = Path(__file__).resolve().parents[1] / "work/studio-v30"


def receipt(agent, order_id):
    if agent not in WORKERS or not isinstance(order_id, str) or not re.fullmatch(r"[a-zA-Z0-9_-]{1,120}", order_id):
        return None
    try:
        source = BASE / "receipts" / agent / order_id / "receipt.json"
        value = json.loads(source.read_text(encoding="utf8"))
        if (isinstance(value, dict) and value.get("task") == order_id and value.get("agent") == agent
                and value.get("status") == "succeeded" and value.get("exit_code") == 0
                and isinstance(value.get("summary"), str) and value["summary"].strip()):
            return value
    except (OSError, ValueError):
        pass
    return None


def registered(agent):
    if agent not in WORKERS:
        return False
    try:
        file = BASE / (agent + ".enabled.json")
        proof = json.loads(file.read_text(encoding="utf8"))
        return Path(proof["binary"]).is_file() and receipt(agent, proof["task"]) is not None
    except (KeyError, OSError, TypeError, ValueError):
        return False
