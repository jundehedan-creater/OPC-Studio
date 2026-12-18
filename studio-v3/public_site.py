"""Build an isolated static website using only the redacted showcase and an optional film."""
from pathlib import Path
import argparse
import zipfile

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "Showcase"
FILM_PAGE = """<!doctype html>
<html lang="zh-CN" class="dark"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>OPC / Studio 3.0　发布短片</title>
<style>
*{box-sizing:border-box}body{background:#000;color:#fafafa;font:15px/1.65 system-ui;margin:0}
main{width:min(1160px,92vw);margin:0 auto}nav,footer{display:flex;justify-content:space-between;gap:20px;align-items:center;padding:24px 0}
a{color:inherit;text-underline-offset:5px}nav a{text-decoration:none}video{display:block;width:100%;max-height:75vh;background:#060606;aspect-ratio:16/9}
footer{font-size:13px;color:#aaa}footer a{color:#fff;white-space:nowrap}
@media(max-width:600px){footer{align-items:flex-start;flex-direction:column}nav{font-size:13px}video{margin-top:8vh}}
</style></head><body><main><nav><strong>OPC / Studio</strong><a href="./">返回工作台　↗</a></nav>
<video preload="metadata" playsinline controls aria-label="OPC / Studio 发布短片" src="film.mp4"></video>
<footer><span>产品演示片，含云端接力概念演示。点击回看，查看 TRAE 参与的两次真实任务。</span>
<a href="./">进入交互回看</a></footer></main></body></html>"""

def build(output, film=None):
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for name in ("index.html", "reveal.html", "phone.html", "THIRD-PARTY-NOTICES.txt", "LICENSE.txt"):
            data=(SITE/name).read_text(encoding="utf8")
            if film and name=="index.html":
                data=data.replace("<head>", '<head><meta name="opc-film" content="available">',1)
            archive.writestr(name,data)
        for file in sorted((SITE/"licenses").glob("*")):
            if file.is_file() and ("license" in file.name.lower() or "ofl" in file.name.lower() or file.name.endswith("-MIT.txt")):
                archive.write(file,file.relative_to(SITE).as_posix())
        if film:
            archive.writestr("film.html",FILM_PAGE)
            archive.write(film,"film.mp4",compress_type=zipfile.ZIP_STORED)
        archive.writestr("_headers","""/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'none'; media-src 'self'
""")

if __name__=="__main__":
    args=argparse.ArgumentParser()
    args.add_argument("output",type=Path)
    args.add_argument("--film",type=Path)
    opts=args.parse_args()
    build(opts.output,opts.film)
