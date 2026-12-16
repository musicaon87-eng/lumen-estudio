from mirador import scene, CSS
from base3 import logo
from common import UI
from page2 import page
c = dict(name="Cumbre", tagline="Mirador · sube un tema a la vez", scene=scene(2), css=CSS,
 alt="Mirador frente a una cordillera nevada, nubes suaves, bosque y lago en el valle, y un gran árbol con columpio y faroles que se mecen con el viento",
 fonts="family=Playfair+Display:wght@700;800&family=Source+Sans+3:wght@400;500;600;700",
 display="'Playfair Display', Georgia, serif", body="'Source Sans 3', system-ui, sans-serif", dWeight=800, h1Size=56,
 titleBox="left: 44px; top: 40px; max-width: 400px", title="Sube un tema<br>a la vez.", sub="Desde el mirador se ve toda la cordillera: tu meta del semestre.", subMax=380,
 heroInk="#13221C", heroSub="#24403A", halo="#EAF3EE", radius=10, btnRadius=8, ui=dict(UI, accent="#C97A2E", accentDeep="#1E3B34", accentSoft="#F3E4C3"),
 logoSmall=logo(30), logoBig=logo(64), pBg="#14251F", pInk="#F5EEDF", pDim="#BEC5B6",
 concept="El mirador, ahora con viento suave: la copa del árbol se mece, el pasto ondula, las nubes avanzan y el lago destella. El árbol crece con cada pomodoro hasta llenar la colina.",
 swatches=[("Pino profundo","#1E3B34"),("Pergamino","#F3E4C3"),("Brasa","#C97A2E"),("Cresta","#56796A"),("Lago","#6FA7A6"),("Nieve","#F4F7F3")],
 dName="Playfair Display", dWhy="serif clásica, académica, de alto contraste", bName="Source Sans 3", bWhy="sobria y muy legible en textos largos",
 why=["El movimiento es lento y suave: da vida sin distraer de lo que estudias.","La profundidad (cordillera, bosque, lago, colina) da sensación de logro.","Brasa solo en el progreso: se nota el avance sin distraer."])
open('project/Mirador.dc.html', 'w').write(page(c))

STAGES = [("Etapa1", "1 · La colina espera", "0 pomodoros", "Todavía no hay árbol: la colina está lista para tu primera sesión.", 0, 0),
          ("Etapa2", "2 · Tu árbol está creciendo", "15 pomodoros", "Un arbolito con tutor: ya tiene ramas y sus primeras hojas.", 1, 38),
          ("Etapa3", "3 · Tu árbol, completo", "40 pomodoros", "Copa llena, columpio y faroles: lo construiste estudiando.", 2, 100)]
def stage_board(fname, title, count, text, st, pct, tod='mediodia', rain=False):
    html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&amp;family=Source+Sans+3:wght@400;600;700&amp;display=swap">
<style>
body{{margin:0}}
{CSS}
</style>
</helmet>
<div style="width: 1280px; height: 740px; display: flex; flex-direction: column; background: #14251F; font-family: 'Source Sans 3', system-ui, sans-serif; color: #F5EEDF">
<svg viewBox="0 0 860 430" width="1280" height="640" style="display: block" role="img" aria-label="{title}: {text}">
{scene(st, tod, rain)}
</svg>
<div style="flex: 1; display: flex; align-items: center; gap: 28px; padding: 0 40px">
<p style="margin: 0; font-family: 'Playfair Display', Georgia, serif; font-weight: 800; font-size: 32px; white-space: nowrap">{title}</p>
<p style="margin: 0; flex: 1; font-size: 16px; line-height: 1.4; color: #C9D0C2">{text}</p>
<div style="width: 220px; flex: none"><div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 700"><span>{count}</span><span>{pct} %</span></div><div style="margin-top: 8px; height: 8px; border-radius: 99px; background: #2E4A40"><div style="width: {pct}%; height: 8px; border-radius: 99px; background: #C97A2E"></div></div></div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":740}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
    open(f'project/{fname}.dc.html', 'w').write(html)

for a in STAGES: stage_board(*a)
