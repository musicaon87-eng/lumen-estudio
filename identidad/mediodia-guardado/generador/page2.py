def tree_stages(accent, leaf, leaf2, trunk, line):
    # semilla, brote, arbolito, árbol (actual = 3)
    return f'''<svg width="196" height="64" viewBox="0 0 196 64" aria-hidden="true">
<line x1="4" y1="56" x2="192" y2="56" stroke="{line}" stroke-width="2" stroke-linecap="round"></line>
<ellipse cx="22" cy="53" rx="6" ry="4" fill="{trunk}"></ellipse>
<path d="M70 56 V44" stroke="{trunk}" stroke-width="2.4"></path><ellipse cx="64" cy="42" rx="6" ry="3.5" fill="{leaf2}" transform="rotate(-25 64 42)"></ellipse><ellipse cx="76" cy="40" rx="6" ry="3.5" fill="{leaf}" transform="rotate(25 76 40)"></ellipse>
<path d="M118 56 V34" stroke="{trunk}" stroke-width="3.2"></path><circle cx="118" cy="28" r="11" fill="{leaf2}"></circle><circle cx="123" cy="24" r="7" fill="{leaf}"></circle>
<circle cx="168" cy="30" r="25" fill="{accent}" opacity="0.14"></circle>
<path d="M168 56 V30" stroke="{trunk}" stroke-width="4.5"></path><circle cx="160" cy="24" r="12" fill="{leaf2}"></circle><circle cx="176" cy="22" r="12" fill="{leaf2}"></circle><circle cx="168" cy="13" r="12" fill="{leaf}"></circle><circle cx="173" cy="18" r="6" fill="#F3E4C3" opacity="0.5"></circle>
</svg>'''

def page(c):
    D, B = c['display'], c['body']
    sw = ''.join(f'''<div style="display: flex; flex-direction: column; gap: 6px"><div style="height: 56px; border-radius: 12px; background: {h}; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18)"></div><div style="font-size: 12px; font-weight: 600; color: {c['pInk']}">{n}</div><div style="font-size: 11.5px; color: {c['pDim']}; font-family: ui-monospace, monospace">{h}</div></div>''' for n, h in c['swatches'])
    why = ''.join(f'<li style="margin: 0 0 7px">{w}</li>' for w in c['why'])
    k = c['ui']
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>{c['name']} · identidad</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{c['fonts']}&amp;display=swap">
<style>
body{{margin:0}}
{c.get('css','')}
</style>
</helmet>
<div style="width: 1280px; height: 920px; display: flex; font-family: {B}; background: {c['pBg']}; overflow: hidden">
<div style="width: 860px; height: 920px; display: flex; flex-direction: column; background: {k['page']}; color: {k['ink']}">
<nav style="height: 62px; flex: none; padding: 0 26px; display: flex; align-items: center; justify-content: space-between; background: {k['card']}; border-bottom: 1px solid {k['line']}">
<div style="display: flex; align-items: center; gap: 10px">{c['logoSmall']}<span style="font-family: {D}; font-size: 23px; font-weight: {c['dWeight']}; letter-spacing: -0.01em">{c['name']}</span></div>
<div style="display: flex; align-items: center; gap: 22px; font-size: 14px; color: {k['dim']}">
<span style="color: {k['ink']}; font-weight: 600">Inicio</span><span>Materias</span><span>Cuaderno</span><span>Estudiar</span>
<span style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 999px; background: {k['accentSoft']}; color: {k['accentDeep']}; font-weight: 600; font-size: 13px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>{c.get('chip', 'Mediodía')}</span>
</div>
</nav>
<div style="position: relative; height: 430px; flex: none; overflow: hidden">
<svg viewBox="0 0 860 430" width="860" height="430" style="display: block" role="img" aria-label="{c['alt']}">
{c['scene']}
</svg>
<div style="position: absolute; {c['titleBox']}">
<p style="margin: 0 0 8px; font-size: 14px; font-weight: 700; letter-spacing: 0.02em; color: {c['heroSub']}">{c.get('greet', 'Buenas tardes, Ada')}</p>
<h1 style="margin: 0; font-family: {D}; font-weight: {c['dWeight']}; font-size: {c['h1Size']}px; line-height: 1.0; letter-spacing: -0.02em; color: {c['heroInk']}; text-shadow: 0 1px 18px {c['halo']}">{c['title']}</h1>
<p style="display: inline-block; margin: 14px 0 0; max-width: {c.get('subMax', 380)}px; padding: 7px 12px; border-radius: 12px; background: {c.get('subBg', 'rgba(238,245,240,0.78)')}; backdrop-filter: blur(6px); font-size: 15px; line-height: 1.45; font-weight: 500; color: {c['heroSub']}">{c['sub']}</p>
</div>
</div>
<div style="flex: 1; padding: 20px 26px; display: flex; flex-direction: column; gap: 16px">
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px">
<div style="background: {k['card']}; border: 1px solid {k['line']}; border-radius: {c['radius']}px; padding: 16px 18px">
<p style="margin: 0; font-size: 12px; font-weight: 700; color: {k['accentDeep']}">Cita del día</p>
<p style="margin: 8px 0 6px; font-family: {D}; font-size: 18px; line-height: 1.25">«La sabiduría es hija de la experiencia.»</p>
<p style="margin: 0; font-size: 12.5px; color: {k['dim']}">Leonardo da Vinci</p>
</div>
<div style="background: {k['card']}; border: 1px solid {k['line']}; border-radius: {c['radius']}px; padding: 16px 18px">
<p style="margin: 0; font-size: 12px; font-weight: 700; color: {k['accentDeep']}">Próximo examen</p>
<p style="margin: 8px 0 2px; font-family: {D}; font-weight: {c['dWeight']}; font-size: 21px">Parcial de Cálculo</p>
<p style="margin: 0; font-size: 13px; color: {k['dim']}">En 7 días · 4 temas</p>
</div>
<div style="background: {k['card']}; border: 1px solid {k['line']}; border-radius: {c['radius']}px; padding: 14px 16px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><p style="margin: 0; font-size: 12px; font-weight: 700; color: {k['accentDeep']}">Tu árbol</p><p style="margin: 0; font-size: 12px; color: {k['dim']}">12 pomodoros</p></div>
{tree_stages(k['accent'], k['leaf'], k['leaf2'], k['trunk'], k['line'])}
<p style="margin: 2px 0 0; font-size: 12.5px; color: {k['dim']}">3 pomodoros más y le sale una rama nueva</p>
</div>
</div>
<div style="background: {k['card']}; border: 1px solid {k['line']}; border-radius: {c['radius']}px; padding: 16px 20px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><h2 style="margin: 0; font-family: {D}; font-weight: {c['dWeight']}; font-size: 23px">Tu avance</h2><span style="font-size: 13px; color: {k['accentDeep']}; font-weight: 600">Ver materias</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px">
<div><div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600"><span>Cálculo</span><span>37 %</span></div><div style="margin: 8px 0 6px; height: 8px; border-radius: 99px; background: {k['line']}"><div style="width: 37%; height: 8px; border-radius: 99px; background: {k['accent']}"></div></div><div style="font-size: 12.5px; color: {k['dim']}">Sigue: La derivada</div></div>
<div><div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600"><span>Física</span><span>40 %</span></div><div style="margin: 8px 0 6px; height: 8px; border-radius: 99px; background: {k['line']}"><div style="width: 40%; height: 8px; border-radius: 99px; background: {k['accent']}"></div></div><div style="font-size: 12.5px; color: {k['dim']}">Sigue: Leyes de Newton</div></div>
<div><div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: 600"><span>Circuitos</span><span>50 %</span></div><div style="margin: 8px 0 6px; height: 8px; border-radius: 99px; background: {k['line']}"><div style="width: 50%; height: 8px; border-radius: 99px; background: {k['accent']}"></div></div><div style="font-size: 12.5px; color: {k['dim']}">Sigue: Ley de Ohm</div></div>
</div>
</div>
<div style="display: flex; gap: 12px">
<span style="display: inline-flex; align-items: center; gap: 8px; height: 46px; padding: 0 22px; border-radius: {c['btnRadius']}px; background: {k['accentDeep']}; color: {k['onAccent']}; font-weight: 700; font-size: 15px">Empezar un pomodoro</span>
<span style="display: inline-flex; align-items: center; height: 46px; padding: 0 22px; border-radius: {c['btnRadius']}px; border: 1.5px solid {k['line']}; background: {k['card']}; font-weight: 600; font-size: 15px">Repaso Flash</span>
</div>
</div>
</div>
<aside style="width: 420px; height: 920px; box-sizing: border-box; padding: 32px 32px 26px; display: flex; flex-direction: column; gap: 20px; color: {c['pInk']}">
<div style="display: flex; align-items: center; gap: 16px">{c['logoBig']}<div><p style="margin: 0; font-family: {D}; font-weight: {c['dWeight']}; font-size: 42px; line-height: 1; letter-spacing: -0.02em">{c['name']}</p><p style="margin: 6px 0 0; font-size: 14px; color: {c['pDim']}">{c['tagline']}</p></div></div>
<p style="margin: 0; font-size: 14px; line-height: 1.55">{c['concept']}</p>
<div><p style="margin: 0 0 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: {c['pDim']}">PALETA</p><div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px">{sw}</div></div>
<div><p style="margin: 0 0 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: {c['pDim']}">TIPOGRAFÍA</p>
<div style="display: flex; gap: 16px; align-items: flex-end"><span style="font-family: {D}; font-weight: {c['dWeight']}; font-size: 62px; line-height: 0.9">Aa</span><div><p style="margin: 0; font-size: 15px; font-weight: 700">{c['dName']}</p><p style="margin: 2px 0 0; font-size: 13px; color: {c['pDim']}">títulos · {c['dWhy']}</p></div></div>
<div style="display: flex; gap: 16px; align-items: flex-end; margin-top: 10px"><span style="font-size: 32px; font-weight: 500; line-height: 1; width: 62px; text-align: center">Aa</span><div><p style="margin: 0; font-size: 15px; font-weight: 700">{c['bName']}</p><p style="margin: 2px 0 0; font-size: 13px; color: {c['pDim']}">texto · {c['bWhy']}</p></div></div></div>
<div><p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: {c['pDim']}">POR QUÉ FUNCIONA</p><ul style="margin: 0; padding-left: 18px; font-size: 13.5px; line-height: 1.5">{why}</ul></div>
</aside>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":920}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
