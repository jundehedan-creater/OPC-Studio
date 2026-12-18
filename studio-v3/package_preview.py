"""Produce disconnected showcase and phone HTML, plus CSP-compatible local copies."""
from pathlib import Path
import re, shutil
here=Path(__file__).resolve().parent
cache=here.parent/"work/studio-v30"
dist=here/"dist"
offline=here/"Showcase"
offline.mkdir(exist_ok=True)

for name in ("showcase","phone"):
    base=cache/name
    html=(base/(name+".html")).read_text(encoding="utf8")
    for f in (base/"assets").iterdir():
        shutil.copy2(f,dist/"assets"/f.name)
    (dist/(name+".html")).write_text(html,encoding="utf8")
    def script(m):
        src=(base/m[1]).read_text(encoding="utf8")
        return '<script type="module">'+src.replace("</script","<\\/script")+'</script>'
    def style(m):
        return "<style>"+(base/m[1]).read_text(encoding="utf8")+"</style>"
    html=re.sub(r'<script [^>]*src="([^"]+)"[^>]*></script>',script,html)
    html=re.sub(r'<link [^>]*href="([^"]+\.css)"[^>]*>',style,html)
    assert len(html)>100000
    assert Path.home().name not in html
    html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; object-src \'none\'; base-uri \'none\'">')
    assert not re.search(r'server-token\.txt|task_[a-f0-9]{28}|bridge_nonce|[A-Z]:\\\\Users\\\\',html)
    (offline/("index.html" if name=="showcase" else "phone.html")).write_text(html,encoding="utf8")
    shutil.copytree(base/"licenses",offline/"licenses",dirs_exist_ok=True)
    for path in base.glob("*.txt"):
        shutil.copy2(path,offline/path.name)
reveal=(here/"reveal-source.html").read_text(encoding="utf8")
inject='<a href="index.html" style="position:fixed;z-index:99999;top:12px;left:16px;color:#aaa;font:12px system-ui;text-decoration:none;background:#000b;padding:7px 10px;border-radius:18px">←　返回　 /　 云端预演</a>'
reveal=reveal.replace("</body>",inject+"</body>")
(offline/"reveal.html").write_text(reveal,encoding="utf8")
head,script=reveal.split("<script>",1)
js,end=script.split("</script>",1)
(dist/"reveal.js").write_text(js,encoding="utf8")
(dist/"reveal.html").write_text(head+'<script src="reveal.js"></script>'+end,encoding="utf8")
print("Studio, Showcase and phone assistant ready.")
