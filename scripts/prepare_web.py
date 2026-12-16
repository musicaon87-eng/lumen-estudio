"""Prepara la exportación estática de Lumen para publicarla como página web en claude.ai.

Uso (desde la carpeta del proyecto):
  NEXT_EXPORT=1 LUMEN_BASE_PATH=/zzlbase NEXT_DIST_DIR=.next-export npx next build
  python3 scripts/prepare_web.py .next-export <carpeta_destino>

El servidor de páginas no admite rutas con partes que empiecen por "_", así que
se renombra _next -> nx y se quitan archivos que la app no necesita.
"""
import json, os, shutil, sys

src, dst = sys.argv[1], sys.argv[2]
shutil.rmtree(dst, ignore_errors=True)
shutil.copytree(src, dst, ignore=shutil.ignore_patterns("cache", "server", "types", "diagnostics", "*.json", "CREDITOS.md"))
for p in ["404", "404.html", "_next/static/chunks/app/_not-found", "_next/static/chunks/pages"]:
    q = os.path.join(dst, p)
    shutil.rmtree(q, ignore_errors=True) if os.path.isdir(q) else (os.path.exists(q) and os.remove(q))
static = os.path.join(dst, "_next", "static")
for d in os.listdir(static):
    for f in ("_buildManifest.js", "_ssgManifest.js"):
        q = os.path.join(static, d, f)
        if os.path.exists(q):
            os.remove(q)
os.rename(os.path.join(dst, "_next"), os.path.join(dst, "nx"))
# La ruta base real del visor no se conoce al compilar: se compila con el marcador /zzlbase
# y aquí se convierte en una ruta calculada al cargar la página (self.__LB + <base href>).
import re
MARK = "/zzlbase"
JS_LIT = re.compile(r'"/zzlbase([^"]*)"')
for d, _, fs in os.walk(dst):
    for f in fs:
        if not f.endswith((".html", ".txt", ".js", ".css", ".mjs")):
            continue
        p = os.path.join(d, f)
        s = open(p, encoding="utf-8").read()
        o = s
        if f.endswith((".js", ".mjs")):
            s = JS_LIT.sub(lambda m: '(self.__LB+"' + m.group(1) + '")', s)
        elif f.endswith(".css"):
            s = s.replace(MARK + "/_next/static/media/", "../media/")
        else:
            s = s.replace(MARK + "/", "").replace('"' + MARK + '"', '"./"').replace('\\"' + MARK + '\\"', '\\"./\\"')
        s = s.replace("/_next/", "/nx/").replace("/_next/static", "/nx/static").replace('"_next/static', '"nx/static').replace('\\"_next/static', '\\"nx/static').replace("_next/static/", "nx/static/")
        if MARK in s:
            print("aviso: queda el marcador en", os.path.relpath(p, dst))
        if s != o:
            open(p, "w", encoding="utf-8").write(s)
BASE_JS = ('<script>(function(){var K=["ajustes","biblioteca","citas","cuaderno","cuestionario","estudio","examenes","inicio",'
           '"materias","perfil","registro","index.html"];var s=location.pathname.split("/");'
           'var i=-1;for(var j=0;j<s.length;j++){if(K.indexOf(s[j])>=0){i=j;break}}'
           'var b=(i<0?s.slice(0,-1):s.slice(0,i)).join("/");self.__LB=b;'
           'document.write(\'<base href="\'+b+\'/">\')})()</script>')
for d, _, fs in os.walk(dst):
    for f in fs:
        if f.endswith(".html"):
            p = os.path.join(d, f)
            s = open(p, encoding="utf-8").read()
            if "self.__LB=b" not in s:
                s = s.replace("<head>", "<head>" + BASE_JS, 1)
                open(p, "w", encoding="utf-8").write(s)
idx = os.path.join(dst, "index.html")
s = open(idx, encoding="utf-8").read()
meta = ('<meta name="claude:search" content="Lumen, app de estudio para estudiantes de ingeniería: materias con lecciones '
        'animadas, laboratorios interactivos, modo fácil, repasos flash, cuaderno, pomodoro y biblioteca con guías y tests. '
        'Diseño suave con ambiente cálido o frío y paletas de color."/>')
if "claude:search" not in s:
    i = s.index("</title>") + 8
    open(idx, "w", encoding="utf-8").write(s[:i] + meta + s[i:])
files = []
for d, _, fs in os.walk(dst):
    for f in fs:
        rel = os.path.relpath(os.path.join(d, f), dst)
        files.append({"as": rel, "path": os.path.abspath(os.path.join(d, f))})
files.sort(key=lambda x: (x["as"] != "index.html", x["as"]))
bad = [f["as"] for f in files if any(part.startswith("_") for part in f["as"].split("/"))]
json.dump(files, open(dst.rstrip("/") + ".files.json", "w"))
print(len(files), "archivos", "| rutas con _:", bad[:5])
