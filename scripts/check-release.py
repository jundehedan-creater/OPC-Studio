"""Local release smoke test. No paid services, CLI workers or real task database."""
import importlib.util
import json
import re
import secrets
import sys
import tempfile
import threading
from http.client import HTTPConnection
from pathlib import Path

root=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(root),str(root/'studio-v3')]
from opc_workbench import gateway
from opc_workbench.server import WorkbenchServer
from opc_workbench.store import Store
from gateway30 import V30

def module(filename):
    spec=importlib.util.spec_from_file_location('local_'+filename.stem,filename)
    mod=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def exercise(tmp):
    app=root/'studio-v3'
    for name in ('index','phone','showcase'):
        dist=app/'dist'
        html=(dist/(name+'.html')).read_text(encoding='utf8')
        for rel in re.findall(r'(?:src|href)="(\./assets/[^"]+)"',html):
            assert (dist/rel).is_file(),rel
    for css in (dist/'assets').glob('*.css'):
        for rel in re.findall(r'url\(["\x27]?([^)"\x27]+)',css.read_text(encoding='utf8')):
            if not rel.startswith('data:'):
                assert (css.parent/rel).is_file(),rel
    for name in ('index','reveal','phone'):
        text=(app/'Showcase'/(name+'.html')).read_text(encoding='utf8')
        assert "connect-src 'none'" in text and 'server-token.txt' not in text
    token=secrets.token_urlsafe(32)
    api=WorkbenchServer(('127.0.0.1',0),Store(tmp/'data',tmp/'out'),token)
    gateway.GatewayHandler=V30
    ui=gateway.StudioGateway(('127.0.0.1',0),dist,token,api.server_port)
    for server in (api,ui):
        threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        for server in (api,ui):
            client=HTTPConnection('127.0.0.1',server.server_port,timeout=4)
            client.request('GET','/health')
            reply=client.getresponse()
            assert reply.status==200, reply.status
            reply.read()
            client.close()
    finally:
        for server in (ui,api):
            server.shutdown()
            server.server_close()
    grok=module(root/'bridges/grok/grok_bridge.py')
    grok.WORK=tmp/'test';grok.JOBS=grok.WORK/'jobs'
    nonce=secrets.token_hex(16)
    grok.atomic_json(grok.job_dir("demo")/"task.json",dict(task_id="demo",status="accepted",bridge_nonce=nonce))
    inbox=grok.WORK/'inbox/demo.json'
    result=dict(task_id="demo",status="completed",summary="sample",bridge_nonce="wrong")
    grok.atomic_json(inbox,result)
    try:grok.get_task('demo')
    except ValueError:pass
    else:raise AssertionError("Accepted mismatched receipt")
    result['bridge_nonce']=nonce
    grok.atomic_json(inbox,result)
    response=grok.get_task("demo")
    assert response["status"]=="completed" and nonce not in json.dumps(response)
    print("Studio assets, API, gateway and offline receipt checks passed.")

if __name__=="__main__":
    (root/'work').mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=root/'work') as test:
        exercise(Path(test))
