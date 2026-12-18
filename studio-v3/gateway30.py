"""V3 localhost gateway. No dispatch, credentials or DB migrations at startup."""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from http.client import HTTPConnection
from pathlib import Path
from threading import Lock
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from opc_workbench import gateway
from adapters.worker import BINS,binary,STATE

EXT=Path(os.getenv("OPC_BRIDGE_HOME",ROOT/"work/bridges"))
PY=EXT/"work/hermes-bridge-venv/Scripts/python.exe"
GROK=EXT/"outputs/grok-bot-bridge/grok_bridge.py"
CONFIG=EXT/"work/grok-bridge-state/connection.json"
SHA="04791c82338813e0cf759e7c77ae2fbcd3ab84a95e0055193c56e78bed1ab3b2"
lock=Lock()

def cloud_available():
    return PY.is_file() and CONFIG.is_file() and GROK.is_file() and hashlib.sha256(GROK.read_bytes()).hexdigest()==SHA

class V30(gateway.GatewayHandler):
    def _get(self):
        if self._path().path!="/local/v30/connections":
            return super()._get()
        self._guard(session=True)
        ready=False
        try:
            c=HTTPConnection("127.0.0.1",self.server.backend_port,timeout=3)
            c.request("GET","/v1/dispatch/status",headers={"Authorization":"Bearer "+self.server.backend_token})
            ready=json.loads(c.getresponse().read())["bridge"]["ready"]
            c.close()
        except (OSError,ValueError,KeyError):
            pass
        results={}
        for key in BINS:
            last=max((STATE/key).glob("*/receipt.json"),key=lambda p:p.stat().st_mtime,default=None)
            if last:
                try: results[key]=json.loads(last.read_text(encoding="utf8"))["status"]
                except (OSError,ValueError,KeyError): pass
        return self._json(200,dict(results=results,installed={**{k:bool(binary(k)) for k in BINS},"codex":bool(shutil.which("codex"))},
                    dispatch=ready,bridge=(EXT/"outputs/hermes-shared-session/hermes_bridge.py").is_file(),cloud=cloud_available()))
    def _post(self):
        if self._path().path!="/local/v30/relay":
            return super()._post()
        self._guard(session=True,write=True)
        data=json.loads(self._body())
        key,action=data.get("id"),data.get("action")
        gateway.require(isinstance(key,str) and re.fullmatch(r"OPC3-[a-f0-9]{24}",key) and action in ("status","submit"),"交接编号无效")
        if action=="submit":
            text=data.get("text")
            gateway.require(data.get("confirm")==key and isinstance(text,str) and 1<=len(text.strip())<=9000,
                            "请核对外发正文再确认")
        gateway.require(cloud_available(),"本机云端桥接未就绪，请使用手动交接。")
        if not lock.acquire(blocking=False):
            return self._json(409,{"error":{"message":"上一条交接仍在处理中。"}})
        try:
            proc=subprocess.run([str(PY),"-B",str(ROOT/"studio-v3/adapters/cloud.py"),str(GROK)],
                   input=json.dumps(data).encode("utf8"),capture_output=True,timeout=50,
                   creationflags=getattr(subprocess,"CREATE_NO_WINDOW",0))
            if proc.returncode==0:
                return self._json(200,json.loads(proc.stdout))
        except (OSError,ValueError,subprocess.TimeoutExpired):
            pass
        finally:
            lock.release()
        return self._json(502,{"error":{"message":"未能确认云端回执，请用原编号查询，不要重复发送。"}})

if __name__=="__main__":
    gateway.COOKIE="opc_studio_v30_session"
    gateway.GatewayHandler=V30
    gateway.main()
