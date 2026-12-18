"""Invoke the locally configured Grok bridge only after explicit Studio confirmation."""
import json,sys,importlib.util
from pathlib import Path
def exchange(bridge,req):
    ident=req["id"]
    if req["action"]=="submit":
        if (bridge.JOBS/ident).exists():
            row=bridge.get_task(ident)
        else:
            row=bridge.submit(ident,prompt=req["text"],deliverables="请在原会话用文本给出交付内容。",
                acceptance_criteria="按授权范围交付，保留交接编号，无法执行时说明原因。")
    else:
        row=bridge.get_task(ident)
    if row.get("task_id")!=ident:
        raise ValueError("Mismatched receipt")
    return dict(id=ident,status=row["status"],summary=str((row.get("result") or {}).get("summary",""))[:12000])
if __name__=="__main__":
    spec=importlib.util.spec_from_file_location("opc_grok",Path(sys.argv[1]))
    bridge=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(bridge)
    print(json.dumps(exchange(bridge,json.load(sys.stdin.buffer))))
