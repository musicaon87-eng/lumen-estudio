"""Genera docs/contenido-lumen.html a partir del JSON exportado por scripts/export-content.ts."""
import json, sys, html
src, dst = sys.argv[1], sys.argv[2]
data = json.load(open(src))
E = lambda s: html.escape(str(s), quote=True)
VIS = {"tangente": "Simulador: la secante se convierte en tangente al acercar h a 0",
       "area": "Simulador: sumas de Riemann con n rectángulos",
       "ohm": "Simulador: circuito con cargas en movimiento (V y R ajustables)",
       "newton": "Simulador: bloque empujado con fuerza y masa ajustables",
       "estequiometria": "Paso a paso: el puente g → mol → mol → g",
       "recursion": "Paso a paso: la pila de llamadas de fact(4)",
       "serie-paralelo": "Simulador: resistencia equivalente en serie y paralelo"}
DIFF = {1: "Básico", 2: "Intermedio", 3: "Avanzado"}
total_topics = sum(len(s["topics"]) for s in data)
total_ex = sum(len(t["exercises"]) for s in data for t in s["topics"])
total_flash = sum(len(s["flash"]) for s in data)
hard = sum(1 for s in data for t in s["topics"] if t.get("hard"))

def exercise(e, i):
    if e["type"] == "choice":
        opts = "".join(f'<li class="{"ok" if o.get("correct") else ""}"><b>{E(o["text"])}</b><span>{E(o["why"])}</span></li>' for o in e["options"])
        return f'<div class="ex"><p class="q"><span class="n">{i}</span>{E(e["prompt"])}</p><ul class="opts">{opts}</ul></div>'
    mist = "".join(f'<li><b>Si responde {E(m["value"])}</b><span>{E(m["why"])}</span></li>' for m in e.get("commonMistakes", []))
    unit = f' {E(e["unit"])}' if e.get("unit") else ""
    return (f'<div class="ex"><p class="q"><span class="n">{i}</span>{E(e["prompt"])}</p>'
            f'<p class="ans">Respuesta: <b>{E(e["answer"])}{unit}</b></p>'
            f'<p class="small"><b>Pista:</b> {E(e["hint"])}</p><p class="small"><b>Por qué:</b> {E(e["why"])}</p>'
            + (f'<ul class="opts mist">{mist}</ul>' if mist else "") + '</div>')

def flash(q):
    if q["kind"] == "input":
        return f'<li><span>{E(q["prompt"])}</span><b>{E(q["answer"])}</b><em>{E(q["explain"])}</em></li>'
    return f'<li><span>{E(q["prompt"])}</span><b>{E(q["options"][q["correct"]])}</b><em>{E(q["explain"])}</em></li>'

subjects_html = []
for s in data:
    topics = []
    for i, t in enumerate(s["topics"], 1):
        tags = [f'<span class="tag">{DIFF[t["difficulty"]]}</span>', f'<span class="tag">{t["minutes"]} min</span>']
        if t.get("hard"): tags.append('<span class="tag hard">Tema difícil · explicación profunda activa</span>')
        if t.get("drawing"): tags.append('<span class="tag draw">Dibujo paso a paso + «Dibujar conmigo»</span>')
        if t.get("visual"): tags.append(f'<span class="tag vis">{E(VIS[t["visual"]])}</span>')
        body = [f'<p class="sum">{E(t["summary"])}</p>', f'<div class="tags">{"".join(tags)}</div>']
        if t.get("keyFormula"): body.append(f'<p class="formula">{E(t["keyFormula"])}</p>')
        body.append('<h4>Teoría</h4>' + "".join(f"<p>{E(p)}</p>" for p in t["theory"]))
        if t.get("example"):
            ex = t["example"]
            steps = "".join(f"<li>{E(x)}</li>" for x in ex["steps"])
            body.append(f'<div class="example"><h4>Ejemplo práctico: {E(ex["title"])}</h4><p>{E(ex["situation"])}</p><ol>{steps}</ol><p class="res"><b>Resultado:</b> {E(ex["result"])}</p></div>')
        if t.get("lesson"):
            sc = "".join(f'<li><b>{E(x["title"])}</b> <span class="kw">{" · ".join(E(k) for k in x["keywords"])}</span><br><span class="say">«{E(x["say"])}»</span></li>' for x in t["lesson"])
            body.append(f'<div class="lesson"><h4>Lección animada · {len(t["lesson"])} escenas (guion narrado)</h4><ol>{sc}</ol></div>')
        if t.get("deep"):
            d = t["deep"]
            body.append('<div class="deep"><h4>Explicación profunda</h4>'
                        f'<p><b class="c1">¿De dónde sale?</b> {E(d["origin"])}</p>'
                        f'<p><b class="c2">¿Por qué funciona?</b> {E(d["why"])}</p>'
                        f'<p><b class="c3">¿Para qué sirve?</b> {E(d["useFor"])}</p>'
                        + (f'<p class="formula small">{E(d["formula"])}</p>' if d.get("formula") else "") + '</div>')
        if t.get("drawingSteps"):
            steps = "".join(f'<li><b>{E(st["title"])}</b> {E(st["explanation"])}'
                            + (f' <span class="meta">Medida: {E(st["measure"])}</span>' if st.get("measure") else "")
                            + (f' <span class="meta">Herramienta: {E(st["tool"])}</span>' if st.get("tool") else "") + '</li>' for st in t["drawingSteps"])
            body.append(f'<h4>Dibujo paso a paso: {E(t["drawingTitle"])}</h4><ol class="steps">{steps}</ol>')
        vids = "".join(f'<li>{E(v["title"])} <span class="meta">{E(v["channel"])} · {E(v["duration"])}</span></li>' for v in t["videos"])
        body.append(f'<h4>Videos sugeridos</h4><ul class="vids">{vids}</ul>')
        body.append('<h4>Ejercicios con retroalimentación</h4>' + "".join(exercise(e, k) for k, e in enumerate(t["exercises"], 1)))
        topics.append(f'<article class="topic" id="{E(t["id"])}"><h3><span class="num">{i}</span>{E(t["title"])}</h3>{"".join(body)}</article>')
    toc = "".join(f'<li><a href="#{E(t["id"])}">{E(t["title"])}</a>{" ·  difícil" if t.get("hard") else ""}</li>' for t in s["topics"])
    fl = "".join(flash(q) for q in s["flash"])
    arit = '<p class="small">En Cálculo, cada Repaso empieza además con 3–4 operaciones generadas al azar (sumas, restas, multiplicaciones y divisiones, respuesta escrita).</p>' if s["id"] == "calculo" else ""
    subjects_html.append(f'''<section class="subject" id="{E(s["id"])}" style="--sub:{E(s["accent"])}">
<header class="shead"><p class="kicker">{len(s["topics"])} temas</p><h2>{E(s["name"])}</h2><p class="tagline">{E(s["tagline"])}</p><ol class="toc">{toc}</ol></header>
{"".join(topics)}
<details class="flash"><summary>Repasos Flash de {E(s["name"])} · {len(s["flash"])} preguntas</summary>{arit}<ul>{fl}</ul></details>
</section>''')

nav = "".join(f'<a href="#{E(s["id"])}" style="--sub:{E(s["accent"])}">{E(s["name"])}</a>' for s in data)
bars = "".join(f'<div class="bar"><span>{E(s["name"])}</span><i style="width:{len(s["topics"])/5*100:.0f}%;background:{E(s["accent"])}"></i><b>{len(s["topics"])}</b></div>' for s in data)

page = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lumen · Contenido de todas las materias</title>
<meta name="claude:search" content="Catálogo completo del contenido de Lumen, una app de estudio para ingeniería: las 7 materias, sus 32 temas, la teoría, la explicación profunda de cada tema difícil (de dónde sale, por qué funciona, para qué sirve), los dibujos técnicos paso a paso, los videos sugeridos, los ejercicios con su retroalimentación y las preguntas de Repaso Flash. Estética pastel tipo cuaderno de estudio.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#F8F4EF,#1E1E1E);--card:light-dark(#FFFCFA,#292826);--ink:light-dark(#2C2A28,#ECE7DF);--dim:light-dark(#6B6560,#B2ABA2);--line:light-dark(#E8E2DA,#3D3A37);--acc:light-dark(#4E7566,#A3C7B6);--soft:light-dark(#E4EEE9,#2D3D36);--terra:light-dark(#A86A5C,#E8B4A8);--terrasoft:light-dark(#F7E9E5,#46302C);--lav:light-dark(#7A6A90,#C8BCE4);--sky:light-dark(#4D6E84,#AAC6D8)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 Inter,system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3,h4{{font-family:Lora,Georgia,serif;font-weight:600;line-height:1.15;margin:0}}
a{{color:var(--acc)}}
.wrap{{max-width:880px;margin:0 auto;padding:0 20px}}
.hero{{padding-top:48px;padding-bottom:28px}}
.hero h1{{font-size:clamp(34px,6vw,50px)}}
.hero p.lead{{font-size:18px;color:var(--dim);max-width:62ch;margin:14px 0 0}}
.stats{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:26px 0}}
.stats div{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;text-align:center}}
.stats b{{display:block;font-family:Lora,serif;font-size:30px}}.stats span{{font-size:13px;color:var(--dim)}}
.bars{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px}}
.bar{{display:grid;grid-template-columns:9.5em 1fr 1.5em;align-items:center;gap:10px;font-size:14px;padding:3px 0}}
.bar i{{height:10px;border-radius:99px}}.bar b{{text-align:right}}
nav.subs{{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}}
nav.subs .wrap{{display:flex;gap:8px;overflow-x:auto;padding-top:10px;padding-bottom:10px}}
nav.subs a{{flex:none;text-decoration:none;color:var(--ink);font-size:14px;padding:7px 13px;border-radius:99px;border:1px solid var(--line);background:var(--card)}}
nav.subs a::before{{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--sub);margin-right:7px}}
html{{scroll-padding-top:72px}}
.subject{{padding:36px 0 8px}}
.shead{{border-left:6px solid var(--sub);padding:4px 0 4px 18px;margin-bottom:18px}}
.shead h2{{font-size:clamp(30px,5vw,40px)}}.kicker{{margin:0;font-size:13px;color:var(--dim)}}.tagline{{margin:4px 0 10px;color:var(--dim)}}
.toc{{margin:0;padding-left:1.2em;columns:2;column-gap:28px;font-size:15px}}
.topic{{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px;margin:16px 0}}
.topic h3{{font-size:24px;display:flex;gap:12px;align-items:center}}
.num{{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:color-mix(in srgb,var(--sub) 30%,transparent);font-family:Inter,sans-serif;font-size:15px}}
.topic h4{{font-size:18px;margin:20px 0 6px}}.topic p{{margin:6px 0}}
.sum{{color:var(--dim);font-size:17px}}
.tags{{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}}
.tag{{font-size:12.5px;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--ink) 7%,transparent)}}
.tag.hard{{background:var(--terrasoft);color:var(--terra)}}.tag.draw{{background:var(--soft);color:var(--acc)}}.tag.vis{{background:color-mix(in srgb,var(--sky) 16%,transparent);color:var(--sky)}}
.formula{{font-family:Lora,serif;font-size:19px;text-align:center;background:var(--soft);color:var(--acc);border-radius:14px;padding:10px 14px;margin:12px 0}}
.formula.small{{font-size:16px}}
.deep{{border:1px solid color-mix(in srgb,var(--lav) 40%,transparent);background:color-mix(in srgb,var(--lav) 9%,transparent);border-radius:16px;padding:4px 16px 12px;margin-top:16px}}
.c1{{color:var(--acc)}}.c2{{color:var(--lav)}}.c3{{color:var(--terra)}}
.example{{border:1px solid color-mix(in srgb,var(--terra) 40%,transparent);background:var(--terrasoft);border-radius:16px;padding:4px 16px 10px;margin-top:16px}}.example ol{{padding-left:1.3em}}.res{{color:var(--acc)}}
.lesson{{border:1px solid var(--line);border-radius:16px;padding:4px 16px 10px;margin-top:16px}}.lesson ol{{padding-left:1.3em}}.lesson li{{margin:8px 0}}.kw{{font-size:12.5px;color:var(--acc);background:var(--soft);border-radius:99px;padding:1px 8px}}.say{{color:var(--dim);font-size:14.5px}}
.steps{{padding-left:1.3em}}.steps li{{margin:6px 0}}
.meta{{display:inline-block;font-size:12.5px;color:var(--dim);background:color-mix(in srgb,var(--ink) 6%,transparent);border-radius:8px;padding:0 7px;margin-left:4px}}
.vids{{padding-left:1.2em;margin:4px 0}}
.ex{{border-top:1px dashed var(--line);padding:12px 0 4px}}
.q{{font-weight:600}}.q .n{{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:color-mix(in srgb,var(--ink) 8%,transparent);font-size:12px;margin-right:8px}}
.opts{{list-style:none;padding:0;margin:6px 0;display:grid;gap:6px}}
.opts li{{border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-size:14.5px}}
.opts li b{{display:block;font-weight:500}}.opts li span{{color:var(--dim)}}
.opts li.ok{{border-color:var(--acc);background:var(--soft)}}.opts li.ok b::after{{content:" ✓ correcta";color:var(--acc);font-size:13px}}
.mist li{{border-style:dashed}}
.ans{{color:var(--acc)}}.small{{font-size:14.5px;color:var(--dim)}}
details.flash{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 18px;margin:16px 0 0}}
details.flash summary{{cursor:pointer;font-weight:600;min-height:28px}}
details.flash ul{{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px}}
details.flash li{{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:2px 12px;font-size:14.5px;border-top:1px solid var(--line);padding-top:6px}}
details.flash li b{{color:var(--acc)}}details.flash li em{{grid-column:1/-1;color:var(--dim);font-style:normal;font-size:13.5px}}
footer{{color:var(--dim);font-size:14px;padding:40px 0 60px}}
@media(max-width:600px){{.stats{{grid-template-columns:repeat(2,minmax(0,1fr))}}.toc{{columns:1}}.bar{{grid-template-columns:7.5em 1fr 1.5em}}.topic{{padding:18px}}}}
</style></head><body>
<div class="wrap hero">
<h1>Todo lo que enseña Lumen</h1>
<p class="lead">Las 7 materias y sus {total_topics} temas, tal como aparecen en la app: teoría, un ejemplo práctico, el guion de la lección animada, la explicación profunda de los temas difíciles, dibujos paso a paso, videos sugeridos, ejercicios con su retroalimentación y las preguntas de Repaso Flash.</p>
<div class="stats"><div><b>7</b><span>materias</span></div><div><b>{total_topics}</b><span>temas</span></div><div><b>{total_ex}</b><span>ejercicios</span></div><div><b>{total_flash}</b><span>preguntas Flash</span></div></div>
<div class="bars">{bars}</div>
<p class="small">{hard} temas están marcados como difíciles: en ellos la explicación profunda se abre sola. Los videos son búsquedas sugeridas en YouTube (contenido de ejemplo del MVP).</p>
</div>
<nav class="subs"><div class="wrap">{nav}</div></nav>
<main class="wrap">{"".join(subjects_html)}</main>
<footer class="wrap">Generado automáticamente desde los datos de la app (src/lib/data). Si cambias el contenido de la app, vuelve a generar esta página.</footer>
</body></html>'''
open(dst, "w").write(page)
print("ok", len(page) // 1024, "KB")
