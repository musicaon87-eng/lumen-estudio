from base3 import *
from art5 import *
CSS = """.sway{animation:sway 7s ease-in-out infinite alternate}
@keyframes sway{0%{transform:rotate(-0.6deg)}100%{transform:rotate(0.8deg)}}
.flutter{animation:flut 2.4s ease-in-out infinite alternate}
@keyframes flut{0%{opacity:.3;transform:translate(0,0)}100%{opacity:.95;transform:translate(1.6px,-1.2px)}}
.gw{transform-box:fill-box;transform-origin:50% 100%;animation:gw 4.2s ease-in-out infinite alternate}
.gw1{animation-delay:-1.4s}.gw2{animation-delay:-2.8s}
@keyframes gw{0%{transform:skewX(-2.5deg)}100%{transform:skewX(3.5deg)}}
.drift{animation:drift 70s linear infinite alternate}
@keyframes drift{to{transform:translateX(70px)}}
.shim{animation:shim 3.2s ease-in-out infinite alternate}.shim2{animation-delay:-1.6s}
@keyframes shim{0%{opacity:.15}100%{opacity:.75}}
.swingg{animation:swing 5.5s ease-in-out infinite alternate}
@keyframes swing{0%{transform:rotate(-2.5deg)}100%{transform:rotate(3deg)}}
.lant{animation:swing 4.6s ease-in-out infinite alternate}
.leaf{animation:leaf 12s linear infinite}
@keyframes leaf{0%{transform:translate(0,0) rotate(0deg);opacity:0}10%{opacity:1}100%{transform:translate(-340px,190px) rotate(420deg);opacity:0}}
.mote{animation:mote 7s ease-in-out infinite}
@keyframes mote{0%{transform:translate(0,0);opacity:0}30%{opacity:.95}60%{opacity:.4}100%{transform:translate(14px,-40px);opacity:0}}
.tw{animation:tw 3.4s ease-in-out infinite alternate}
@keyframes tw{0%{opacity:.25}100%{opacity:1}}
.ff{animation:ff 6s ease-in-out infinite}
@keyframes ff{0%{opacity:0;transform:translate(0,0)}25%{opacity:1}50%{opacity:.2;transform:translate(6px,-5px)}75%{opacity:.9}100%{opacity:0;transform:translate(-4px,-10px)}}
.rainA{animation:rainfall 0.75s linear infinite}.rainB{animation:rainfall 1.05s linear infinite}.rainC{animation:rainfall 1.5s linear infinite}
@keyframes rainfall{from{transform:translate(0,0)}to{transform:translate(-60px,430px)}}
.spl{transform-box:fill-box;transform-origin:50% 100%;animation:spl 1.2s ease-out infinite}
@keyframes spl{0%{transform:scale(.2);opacity:0}12%{opacity:1}100%{transform:scale(1.15) translateY(-1px);opacity:0}}
.rip{transform-box:fill-box;transform-origin:center;animation:rip 1.8s ease-out infinite}
@keyframes rip{0%{transform:scale(.2);opacity:.8}100%{transform:scale(1.4);opacity:0}}
@media (prefers-reduced-motion: reduce){.sway,.flutter,.gw,.drift,.shim,.swingg,.lant,.leaf,.mote,.tw,.ff,.rainA,.rainB,.rainC,.rip,.spl{animation:none}}"""

TOD = {
 "mediodia": dict(sun=(600, 58), sky=['#3A8AC6', '#78B7DE', '#C6E2EC', '#EEF5EE'], glow="#FFF6D8", halo="#FFF1CF",
   far=("#CBD9DE", "#7F95A8"), snow="#F8FBFC", mid=("#93B09C", "#4E6E5E"), haze="#E8F2EE", lake=("#6FA7A6", "#A8CDC5"),
   hill=("#4A6E5A", "#9DBBA4"), rows=[("#5F8274", "#9DBCAB"), ("#476B5B", "#86A994"), ("#34574A", "#76A087")], cloud=None, grade=None),
 "amanecer": dict(treelight="#FFD9A6", sun=(520, 150), sky=['#2E4F8E', '#9A90C2', '#F2A98E', '#FBD8A0'], glow="#FFD9A0", halo="#FFC98F",
   far=("#EBC9C2", "#6E6A92"), snow="#FCE6D8", mid=("#7F9A8E", "#3C5361"), haze="#F3D6CC", lake=("#C3A3AE", "#7D98A9"),
   hill=("#3C5A55", "#C9B08E"), rows=[("#4F6A66", "#B9A58E"), ("#3C5752", "#A99778"), ("#2B4440", "#94825F")],
   cloud={"#FFFFFF": "#FFE7CF", "#F6F9FB": "#FAD3BF", "#DCE6EE": "#D9A6B0", "#C2D2E0": "#9A8CB0", "#E4ECF2": "#E9C1BC", "#A9BDD2": "#8C7FA8", "#9DB3CB": "#7D7299", "#B9CADB": "#9C8CB0"},
   grade=True),
}

TOD["mediodia2"] = dict(TOD["amanecer"], treelight="#FFF1D2", sun=(520, 104), sky=['#2C5A9C', '#86A6D8', '#BCC6DC', '#EAD6C2'], glow="#FFEBC8", halo="#FFE4BC",
  cloud={"#FFFFFF": "#FFFBF4", "#F6F9FB": "#F6EEE8", "#DCE6EE": "#D7D3E0", "#C2D2E0": "#A8AAC6", "#E4ECF2": "#ECE4E4", "#A9BDD2": "#9C9CC0", "#9DB3CB": "#8E8EB6", "#B9CADB": "#A6A6C6"},
  swap={'fill="#FFE3C8"': 'fill="#FFF8EE"', 'stroke="#FFD6C0"': 'stroke="#FFFFFF"', '#FFE2A8': '#FFF2D0', 'fill="#FFD9A0" opacity="0.35"': 'fill="#FFF0CC" opacity="0.3"',
        'stop-color="#FFB77A" stop-opacity="0.4"': 'stop-color="#FFD9A8" stop-opacity="0.28"', '#FFB77A': '#FFD9A8',
        'stop-color="#7072AE" stop-opacity="0.3"': 'stop-color="#7A86B8" stop-opacity="0.2"', 'stop-color="#4E4F86" stop-opacity="0.5"': 'stop-color="#5A6496" stop-opacity="0.36"'})
TOD["atardecer"] = dict(TOD["amanecer"], treelight="#FFB867", softcloud=True, sun=(520, 152), sky=['#3A3060', '#C45E6C', '#F2874C', '#FDC066'], glow="#FFB067", halo="#FF9450",
  far=("#AE7478", "#4A3050"), snow="#F6AE84", mid=("#575A58", "#2C2A36"), haze="#F0A884", lake=("#F29C62", "#6A5270"),
  hill=("#2F403F", "#D08A5E"), rows=[("#3A4744", "#C98A5E"), ("#2C3836", "#B87A50"), ("#1F2B2A", "#A86A44")],
  soft_edge="#E9906A", cloud={"#FFFFFF": "#FFDA9C", "#F6F9FB": "#FAAC68", "#DCE6EE": "#EE9468", "#C2D2E0": "#8A5468", "#E4ECF2": "#EC9670", "#A9BDD2": "#8A5668", "#9DB3CB": "#744660", "#B9CADB": "#9A5E6E"},
  swap={'fill="#FFE3C8"': 'fill="#FFC890"', 'stroke="#FFD6C0"': 'stroke="#FFB48A"', '#FFE2A8': '#FFC36E', 'fill="#FFD9A0" opacity="0.35"': 'fill="#FF9E5A" opacity="0.5"',
        '#FBE4DA': '#F2B49C', 'stop-color="#FFB77A" stop-opacity="0.4"': 'stop-color="#FF8A45" stop-opacity="0.5"', '#FFB77A': '#FF8A45',
        'stop-color="#7072AE" stop-opacity="0.3"': 'stop-color="#6E4A5E" stop-opacity="0.34"', 'stop-color="#4E4F86" stop-opacity="0.5"': 'stop-color="#4A2E46" stop-opacity="0.54"',
        '#6E6FA8': '#6E4A5E', 'fill="#FFF8E4"': 'fill="#FFE09A"',
        '<rect x="0" y="230" width="860" height="200" fill="url(#dawncool)"': '<rect x="0" y="110" width="860" height="320" fill="url(#dawncool)"'})

TOD["noche"] = dict(TOD["amanecer"], treelight="#DCE2FF", night=True, softcloud=True, soft_edge="#4A5088", colorgrade=("#34407E", 0.4), sun=(498, 76), sky=['#060A1E', '#101A44', '#1E2C62', '#33467E'], glow="#D8DEFF", halo="#8E9CDA",
  far=("#7380AE", "#232A54"), snow="#D8DEF6", mid=("#1C2240", "#0C1026"), haze="#303C6E", lake=("#263264", "#0C102A"),
  hill=("#14182E", "#465084"), rows=[("#181C36", "#465080"), ("#12162E", "#3C4472"), ("#0C1024", "#323A64")],
  cloud={"#FFFFFF": "#B0B6E0", "#F6F9FB": "#858DC2", "#DCE6EE": "#58609A", "#C2D2E0": "#343B74", "#E4ECF2": "#646CA4", "#A9BDD2": "#242B5E", "#9DB3CB": "#1A2050", "#B9CADB": "#283066"},
  swap={'stop-color="#6E6FA8" stop-opacity="0"': 'stop-color="#18185A" stop-opacity="0.4"', 'fill="#FFE3C8"': 'fill="#9EA4D4"', 'stroke="#FFD6C0"': 'stroke="#A2A8DA"', '#FFE2A8': '#E4E8FF', 'fill="#FFD9A0" opacity="0.35"': 'fill="#CDD2FF" opacity="0.22"',
        '#FBE4DA': '#7C84C4', 'stop-color="#FFB77A" stop-opacity="0.4"': 'stop-color="#A2AAE8" stop-opacity="0.16"', '#FFB77A': '#A2AAE8',
        'stop-color="#7072AE" stop-opacity="0.3"': 'stop-color="#1A1E5C" stop-opacity="0.5"', 'stop-color="#4E4F86" stop-opacity="0.5"': 'stop-color="#0A0C32" stop-opacity="0.74"',
        '#6E6FA8': '#18185A', '#78B0AE': '#4E5A9E', '#4D8C91': '#2C3472',
        '<rect x="0" y="230" width="860" height="200" fill="url(#dawncool)"': '<rect x="0" y="0" width="860" height="430" fill="url(#dawncool)"'})

def night_sky(far_pts, stage, SX, SY, rain=False):
    rs = random.Random(808)
    ridge = "M-40 0 L" + " L".join(f"{r1(x)} {r1(y)}" for x, y in far_pts) + " L900 0 Z"
    out = (f'<defs><mask id="skym" maskUnits="userSpaceOnUse" x="0" y="0" width="860" height="430"><path d="{ridge}" fill="#FFFFFF"></path></mask>'
           f'<radialGradient id="moonglow"><stop offset="0" stop-color="#E6E0FF" stop-opacity="0.6"></stop><stop offset="0.22" stop-color="#B8ACF0" stop-opacity="0.22"></stop><stop offset="1" stop-color="#B8ACF0" stop-opacity="0"></stop></radialGradient>'
           f'<radialGradient id="moonbody" cx="0.4" cy="0.36" r="0.66"><stop offset="0" stop-color="#FFFEF8"></stop><stop offset="0.55" stop-color="#F6F3EA"></stop><stop offset="0.85" stop-color="#E4E0DA"></stop><stop offset="1" stop-color="#CFCBD8"></stop></radialGradient>'
           f'<clipPath id="moonclip"><circle cx="{SX}" cy="{SY}" r="24"></circle></clipPath>'
           f'<linearGradient id="milky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8A8F0" stop-opacity="0"></stop><stop offset="0.5" stop-color="#C8B8FF" stop-opacity="0.22"></stop><stop offset="1" stop-color="#B8A8F0" stop-opacity="0"></stop></linearGradient></defs>')
    out += '<g mask="url(#skym)">'
    # vía láctea tenue en diagonal
    if not rain: out += '<g filter="url(#sb4)"><path d="M-20 40 Q260 120 520 190 T900 250 L900 290 Q640 230 480 220 T-20 90 Z" fill="url(#milky)"></path></g>'
    avoid = [(270, 84, 60, 30), (60, 128, 45, 20), (700, 118, 95, 55), (150, 210, 60, 18), (470, 196, 50, 16), (SX, SY, 44, 44)]
    if stage == 2: avoid.append((720, 140, 230, 140))
    def ok(x, y): return all(abs(x - ax) > aw or abs(y - ay) > ah for ax, ay, aw, ah in avoid)
    stars = []; n = 0
    while n < (70 if rain else 190):
        if rs.random() < 0.35:   # más densas en la vía láctea
            t = rs.random(); x = -20 + t * 920; y = 60 + t * 190 + rs.gauss(0, 18)
        else:
            x = rs.uniform(0, 860); y = rs.uniform(4, 250) ** 1.0
        if not ok(x, y): continue
        n += 1
        r = rs.choice([0.45, 0.55, 0.65, 0.8, 1.0, 1.2])
        col = rs.choice(["#FFFFFF", "#FFFFFF", "#E6E0FF", "#DCE6FF", "#FFF2DC"])
        tw = f' class="tw" style="animation-delay: -{rs.uniform(0, 3.4):.1f}s"' if rs.random() < 0.4 else ''
        stars.append(f'<circle cx="{r1(x)}" cy="{r1(y)}" r="{r}" fill="{col}" opacity="{r1(rs.uniform(0.55, 1))}"{tw}></circle>')
    out += ''.join(stars)
    # algunas estrellas brillantes con destello en cruz
    k = 0
    while k < (3 if rain else 9):
        x = rs.uniform(20, 840); y = rs.uniform(10, 200)
        if not ok(x, y): continue
        k += 1; L = rs.uniform(4, 7)
        out += (f'<g class="tw" style="animation-delay: -{rs.uniform(0, 3.4):.1f}s"><circle cx="{r1(x)}" cy="{r1(y)}" r="3.2" fill="#E6E0FF" opacity="0.35" filter="url(#sb1)"></circle>'
                f'<path d="M{r1(x - L)} {r1(y)} L{r1(x + L)} {r1(y)} M{r1(x)} {r1(y - L)} L{r1(x)} {r1(y + L)}" stroke="#FFFFFF" stroke-width="0.6" stroke-linecap="round" opacity="0.85"></path>'
                f'<circle cx="{r1(x)}" cy="{r1(y)}" r="1.3" fill="#FFFFFF"></circle></g>')
    # luna: resplandor en capas, cuerpo con relieve suave, mares, cráteres y borde iluminado
    out += f'<g opacity="{0.9 if rain else 1}">'
    out += f'<circle cx="{SX}" cy="{SY}" r="190" fill="url(#moonglow)"></circle><circle cx="{SX}" cy="{SY}" r="40" fill="#EEE8FF" opacity="0.22" filter="url(#sb4)"></circle>'
    out += f'<circle cx="{SX}" cy="{SY}" r="24" fill="url(#moonbody)"></circle>'
    rm = random.Random(31)
    maria = [(-8, -6, 8), (6, -9, 5.5), (9, 4, 7), (-2, 9, 5), (-13, 5, 3.6), (2, -1, 3.4)]
    out += f'<g clip-path="url(#moonclip)"><g filter="url(#sb1)" opacity="0.5">' + ''.join(f'<path d="{blob(SX + dx, SY + dy, r, rm, 9)}" fill="#B9B4C4"></path>' for dx, dy, r in maria) + '</g>'
    for _ in range(9):
        cx, cy, cr = SX + rm.uniform(-17, 17), SY + rm.uniform(-17, 17), rm.uniform(0.9, 2.2)
        out += f'<circle cx="{r1(cx)}" cy="{r1(cy)}" r="{r1(cr)}" fill="#C4BFCE" opacity="0.5"></circle><path d="M{r1(cx - cr)} {r1(cy)} A{r1(cr)} {r1(cr)} 0 0 1 {r1(cx + cr)} {r1(cy)}" stroke="#FFFFFF" stroke-width="0.5" fill="none" opacity="0.6"></path>'
    out += f'<circle cx="{SX + 9}" cy="{SY + 9}" r="25" fill="#8C80B8" opacity="0.2" filter="url(#sb2)"></circle></g>'
    out += f'<circle cx="{SX}" cy="{SY}" r="24" fill="none" stroke="#FFFFFF" stroke-width="0.9" opacity="0.55"></circle>'
    out += '</g></g>'
    return out

RAIN = {"amanecer": ("#6C6890", "#8E88AE", "#D8D2EA"), "mediodia2": ("#687890", "#8A98AE", "#E2E8F2"), "mediodia": ("#687890", "#8A98AE", "#E2E8F2"),
        "atardecer": ("#7A5C6C", "#9A7682", "#F2D2C4"), "noche": ("#161A38", "#2A3058", "#AEB6E0")}

def rain_overlay(tod, C):
    tint, cloud, drop = RAIN[tod]
    rr = random.Random(77)
    s = f'<rect x="0" y="0" width="860" height="430" fill="#7C8290" opacity="0.07" style="mix-blend-mode: saturation"></rect>'
    s += f'<rect x="0" y="0" width="860" height="430" fill="{tint}" opacity="0.1" style="mix-blend-mode: multiply"></rect>'
    # neblina de lluvia sobre el valle
    s += f'<defs><linearGradient id="rainhaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{cloud}" stop-opacity="0"></stop><stop offset="0.6" stop-color="{cloud}" stop-opacity="0.14"></stop><stop offset="1" stop-color="{cloud}" stop-opacity="0.05"></stop></linearGradient></defs><rect x="0" y="150" width="860" height="200" fill="url(#rainhaze)"></rect>'
    # ondas de las gotas en el lago y el río
    rp = []
    for i in range(16):
        x, y = rr.uniform(10, 850), rr.uniform(320, 354)
        rp.append((x, y, rr.uniform(3, 6)))
    for i in range(8):
        cx, y, w = C[rr.randint(10, len(C) - 2)]
        rp.append((cx + rr.uniform(-0.6, 0.6) * w, y, rr.uniform(2.5, 4.5)))
    s += ''.join(f'<ellipse class="rip" style="animation-delay: -{rr.uniform(0, 1.8):.2f}s" cx="{r1(x)}" cy="{r1(y)}" rx="{r1(r)}" ry="{r1(r * 0.32)}" fill="none" stroke="{drop}" stroke-width="0.6" opacity="0.6"></ellipse>' for x, y, r in rp)
    return s

SKYFX = {"amanecer": ("#FFC9A0", "#2C3C7E", "#FFE0CC", "#9C8CC4"), "mediodia2": ("#FFF0D2", "#1E4488", "#FFFFFF", "#AFC0DE"),
         "atardecer": ("#FFAE5C", "#2A2056", "#FFD49A", "#B05E78")}

def sky_detail(tod, SX, SY):
    if tod not in SKYFX: return ''
    glow, cool, lit, shade = SKYFX[tod]
    rs = random.Random(321)
    far = 860 if SX < 430 else 0
    s = (f'<defs><radialGradient id="skyglow" gradientUnits="userSpaceOnUse" cx="{SX}" cy="{SY + 30}" r="520" gradientTransform="translate({SX} {SY + 30}) scale(1 0.42) translate({-SX} {-(SY + 30)})">'
         f'<stop offset="0" stop-color="{glow}" stop-opacity="0.55"></stop><stop offset="0.45" stop-color="{glow}" stop-opacity="0.18"></stop><stop offset="1" stop-color="{glow}" stop-opacity="0"></stop></radialGradient>'
         f'<radialGradient id="skycool" gradientUnits="userSpaceOnUse" cx="{far}" cy="0" r="560"><stop offset="0" stop-color="{cool}" stop-opacity="0.38"></stop><stop offset="1" stop-color="{cool}" stop-opacity="0"></stop></radialGradient>'
         f'<filter id="skytex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.02" numOctaves="3" seed="21"></feTurbulence>'
         f'<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.10 -0.02"></feColorMatrix></filter></defs>')
    s += '<rect x="0" y="0" width="860" height="300" fill="url(#skycool)"></rect>'
    s += '<rect x="0" y="0" width="860" height="320" fill="url(#skyglow)"></rect>'
    s += '<rect x="0" y="0" width="860" height="300" filter="url(#skytex)"></rect>'
    # velos de nubes altas: base en sombra y borde superior iluminado hacia el sol
    w = []
    for i in range(9):
        x = rs.uniform(-40, 880); y = rs.uniform(30, 190); L = rs.uniform(90, 220); h = rs.uniform(4, 8)
        k = max(0.25, 1 - abs(x - SX) / 600)
        w.append(f'<ellipse cx="{r1(x)}" cy="{r1(y)}" rx="{r1(L / 2)}" ry="{r1(h)}" fill="{shade}" opacity="{r1(0.22 + 0.1 * rs.random())}"></ellipse>'
                 f'<ellipse cx="{r1(x + (6 if SX > x else -6))}" cy="{r1(y - h * 0.45)}" rx="{r1(L * 0.42)}" ry="{r1(h * 0.55)}" fill="{lit}" opacity="{r1(0.3 + 0.35 * k)}"></ellipse>')
    s += '<g class="drift" style="animation-duration: 140s" filter="url(#sb2)">' + ''.join(w) + '</g>'
    return s

def rain_clouds(tod):
    tint, cloud, drop = RAIN[tod]
    rr = random.Random(55)
    # algunos bancos de nubes de lluvia arriba; el cielo sigue viéndose
    s = '<g class="drift" style="animation-duration: 120s" filter="url(#sb4)">' + ''.join(f'<ellipse cx="{r1(rr.uniform(-60, 920))}" cy="{r1(rr.uniform(-20, 40))}" rx="{r1(rr.uniform(70, 140))}" ry="{r1(rr.uniform(14, 26))}" fill="{cloud if i % 3 else tint}" opacity="{r1(rr.uniform(0.3, 0.5))}"></ellipse>' for i in range(11)) + '</g>'
    return s

def rain_ground(tod, C, stage):
    drop = RAIN[tod][2]
    rr = random.Random(202); out = ''
    # charcos que reflejan el cielo, con ondas
    puds = [(180, 396, 26, 4.5), (300, 414, 34, 5.5), (560, 404, 30, 5), (650, 424, 40, 6)]
    for x, y, rx, ry in puds:
        out += f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{drop}" opacity="0.13" filter="url(#sb06)"></ellipse><ellipse cx="{x}" cy="{y + ry * 0.25}" rx="{rx * 0.85}" ry="{ry * 0.4}" fill="#2E3E3A" opacity="0.1" filter="url(#sb06)"></ellipse>'
        for j in range(2):
            out += f'<ellipse class="rip" style="animation-delay: -{rr.uniform(0, 1.8):.2f}s" cx="{r1(x + rr.uniform(-rx * 0.5, rx * 0.5))}" cy="{y}" rx="{r1(rx * 0.35)}" ry="{r1(ry * 0.4)}" fill="none" stroke="{drop}" stroke-width="0.45" opacity="0.5"></ellipse>'
    # salpicaduras: corona y gotitas que saltan, más grandes adelante
    n = 0
    while n < 46:
        x, y = rr.uniform(5, 855), rr.uniform(352, 430)
        if in_river(C, x, y, 4): continue
        if stage == 2 and 690 < x < 820 and y > 380: continue
        n += 1
        s = 0.45 + (y - 352) / 78 * 0.75
        sk = rr.uniform(-0.6, 0.6)
        c = (f'<path d="M{r1(x - 0.6 * s)} {r1(y)} q{r1(-1.2 * s)} {r1(-1.4 * s)} {r1(-2.2 * s + sk)} {r1(-2.4 * s)} M{r1(x + 0.6 * s)} {r1(y)} q{r1(1.2 * s)} {r1(-1.2 * s)} {r1(2.0 * s + sk)} {r1(-2.1 * s)}" stroke="{drop}" stroke-width="{r1(0.3 * s + 0.15)}" fill="none" stroke-linecap="round"></path>'
             f'<circle cx="{r1(x - 2.6 * s + sk)}" cy="{r1(y - 3.6 * s)}" r="{r1(0.32 * s + 0.1)}" fill="{drop}"></circle><circle cx="{r1(x + 2.1 * s + sk)}" cy="{r1(y - 4.2 * s)}" r="{r1(0.28 * s + 0.1)}" fill="{drop}"></circle>')
        out += f'<g class="spl" style="animation-delay: -{rr.uniform(0, 1.2):.2f}s; animation-duration: {rr.uniform(0.8, 1.3):.2f}s" opacity="{r1(0.35 + 0.3 * (y - 352) / 78)}">{c}</g>'
    return out

def rain_drops(tod, lights=()):
    drop = RAIN[tod][2]
    rr = random.Random(99); out = ''
    for lx, ly, rad, col in lights:
        lines = []
        for i in range(int(rad / 2.2)):
            a = rr.uniform(0, 6.283); d = rad * rr.random() ** 0.7
            x, y = lx + d * math.cos(a), ly + d * math.sin(a) * 0.9; L = rr.uniform(6, 12)
            lines.append(f'M{r1(x)} {r1(y)} l{r1(-L * 0.14)} {r1(L)}')
        out += f'<g class="tw"><path d="{" ".join(lines)}" stroke="{col}" stroke-width="0.9" stroke-linecap="round" opacity="0.85" fill="none"></path></g>'
    # cortinas de lluvia lejanas (bandas diagonales tenues)
    sheets = ''.join(f'<path d="M{r1(x)} 0 l{r1(-60)} 430 l{r1(w)} 0 l60 -430 Z" fill="{drop}" opacity="{r1(rr.uniform(0.04, 0.08))}"></path>' for x, w in [(rr.uniform(0, 860), rr.uniform(40, 110)) for _ in range(5)])
    out += f'<g filter="url(#sb4)">{sheets}</g>'
    for cls, n, L0, w, op in (("rainC", 110, 7, 0.45, 0.3), ("rainB", 120, 12, 0.65, 0.42), ("rainA", 80, 19, 0.85, 0.55)):
        tails, heads = [], []
        for i in range(n):
            x, y = rr.uniform(-100, 960), rr.uniform(0, 430)
            L = L0 * rr.uniform(0.7, 1.3); k = -0.14 + rr.uniform(-0.03, 0.03)
            for dx, dy in ((0, 0), (60, -430)):
                tails.append(f'M{r1(x + dx)} {r1(y + dy)} l{r1(L * k)} {r1(L)}')
                heads.append(f'M{r1(x + dx + L * k * 0.65)} {r1(y + dy + L * 0.65)} l{r1(L * k * 0.35)} {r1(L * 0.35)}')
        out += (f'<g class="{cls}"><path d="{" ".join(tails)}" stroke="{drop}" stroke-width="{w}" stroke-linecap="round" opacity="{op * 0.45}" fill="none"></path>'
                f'<path d="{" ".join(heads)}" stroke="{drop}" stroke-width="{w * 1.25}" stroke-linecap="round" opacity="{min(1, op * 1.5)}" fill="none"></path></g>')
    return out

def scene(stage=2, tod="mediodia", rain=False):
    P = TOD[tod]
    import art5; art5.SUNX, art5.SUNY = P["sun"]
    SX, SY = P["sun"]
    far_pts = ridge_fbm(262, 165, 101, peaks_n=6)
    mid_pts = ridge_fbm(305, 78, 102, peaks_n=8, rough=0.22)
    far_svg = mountains4(far_pts, *P["far"], "fa", snow_line=168, bottom=330, blur="blur05", seed=11, snow=P["snow"])
    mid_svg = mountains4(mid_pts, *P["mid"], "mi", bottom=330, seed=12)
    s = defs("#3E8FC9", "#EEF5EE").replace('<stop offset="0" stop-color="#3E8FC9"></stop><stop offset="0.75" stop-color="#EEF5EE"></stop>', ''.join(f'<stop offset="{o}" stop-color="{c}"></stop>' for o, c in zip((0, 0.38, 0.7, 0.9) if not P["grade"] else (0, 0.24, 0.46, 0.62), P["sky"])))
    s = s.replace('stop-color="#FFF6D8"', f'stop-color="{P["glow"]}"')
    s += DEFS5
    s += f'<defs><radialGradient id="warmhalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{P["halo"]}" stop-opacity="0.75"></stop><stop offset="1" stop-color="{P["halo"]}" stop-opacity="0"></stop></radialGradient></defs><circle cx="{SX}" cy="{SY}" r="{260 if P["grade"] else 230}" fill="url(#warmhalo)"></circle>'
    if P.get("night"):
        s += f'<rect width="860" height="430" fill="url(#sky)"></rect>'
    else:
        s += sky((SX, SY), 24 if not P["grade"] else 22) + rays(SX, SY, 8, c=P["glow"], op=0.16)
        s += sky_detail(tod, SX, SY)
    cl = '<g class="drift">' + cirrus(190, 34, 230, 401, 0.5) + cirrus(730, 26, 180, 402, 0.4) + '</g>'
    cl += '<g class="drift" style="animation-duration: 95s">' + cloud4(150, 210, 90, 26, 511, alpha=0.8, flat=0.6) + cloud4(470, 196, 70, 20, 512, alpha=0.75, flat=0.6) + '</g>'
    cl += '<g class="drift" style="animation-duration: 80s">' + (cloud4(505, 132, 160, 66, 501) if not P['grade'] else cloud4(700, 118, 140, 58, 501)) + cloud4(270, 84, 84, 32, 502, alpha=0.95) + cloud4(790, 150, 110, 44, 503) + cloud4(60, 128, 60, 22, 504, alpha=0.9) + '</g>'
    if P["cloud"]:
        cl = cl.replace('fill="#FFFFFF"', 'fill="#FFE3C8"').replace('stroke="#FFFFFF"', 'stroke="#FFD6C0"')
        cl = cl.replace('url(#clr)', 'url(#clrA)').replace('url(#cll)', 'url(#cllA)').replace('url(#cbot)', 'url(#cbotA)')
        dA = DEFS5.split('<radialGradient id="clr"')[1].split('</defs>')[0]
        dA = '<defs><radialGradient id="clr"' + dA + '</defs>'
        for a, b in P["cloud"].items(): dA = dA.replace(a, b)
        dA = dA.replace('id="clr"', 'id="clrA"').replace('id="cll"', 'id="cllA"').replace('id="cbot"', 'id="cbotA"')
        cl = dA + cl.replace('fill="#E4ECF2"', 'fill="#E9C1BC"').replace('fill="#B9CADB"', 'fill="#9C8CB0"')
    if P.get("softcloud"):
        # círculos internos menos marcados: el borde de cada masa casi del mismo tono que su centro
        cl = cl.replace('<stop offset="0.82" stop-color="' + P["cloud"]["#DCE6EE"] + '">', '<stop offset="0.9" stop-color="' + P["cloud"]["#DCE6EE"] + '">')
        cl = cl.replace('<stop offset="1" stop-color="' + P["cloud"]["#C2D2E0"] + '">', '<stop offset="1" stop-color="' + P["soft_edge"] + '">')
    s += cl
    if rain:
        s += rain_clouds(tod)
    if not P.get("night") and not rain:
            s += birds([(330, 150, 1), (350, 140, 0.8), (366, 153, 0.7)])
    s += far_svg
    s += haze(196, 130, P["haze"], 0.45)
    s += mid_svg
    s += f'<g filter="url(#sb06)">{hill_trees(mid_pts, -20, 880, 300, 900, *P["hill"], seed=104)}</g>'
    s += haze(286, 30, P["haze"], 0.35)
    s += f'<g filter="url(#sb06)">{forest_rows(-20, 880, [(300, 5, 17, 5, *P["rows"][0], 0.1), (308, 6, 22, 6, *P["rows"][1], 0.14), (316, 7, 28, 7, *P["rows"][2], 0.18)], seed=105)}</g>'
    s += '<rect x="0" y="313" width="860" height="4" fill="#2C4A3E" opacity="0.55" filter="url(#sb06)"></rect>'
    s += lake2(316, 42, *P["lake"], refl_svg=far_svg + mid_svg)
    s += '<defs><linearGradient id="frefl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E5044" stop-opacity="0.55"></stop><stop offset="1" stop-color="#2E5044" stop-opacity="0"></stop></linearGradient></defs><rect x="0" y="316" width="860" height="16" fill="url(#frefl)" filter="url(#sb1)"></rect>'
    if P["grade"]:
        # reflejo dorado del sol en el lago y neblina de la mañana
        rg = random.Random(12)
        for k in (0, 1):
            s += f'<g class="shim{" shim2" if k else ""}">' + ''.join(f'<line x1="{r1(x - w / 2)}" y1="{r1(y)}" x2="{r1(x + w / 2)}" y2="{r1(y)}" stroke="#FFE2A8" stroke-width="1.3" stroke-linecap="round" opacity="0.85"></line>' for x, y, w in [(SX + rg.gauss(0, 6 + (yy - 318) * 0.5), yy, rg.uniform(6, 22) * (0.6 + (yy - 318) / 40)) for yy in [rg.uniform(318, 356) for _ in range(14)]]) + '</g>'
        s += f'<ellipse cx="{SX}" cy="336" rx="60" ry="22" fill="#FFD9A0" opacity="0.35" filter="url(#sb4)"></ellipse>'
        s += '<g class="drift" style="animation-duration: 60s" filter="url(#sb4)">' + ''.join(f'<ellipse cx="{r1(x)}" cy="{r1(y)}" rx="{r1(rx)}" ry="{r1(ry)}" fill="#FBE4DA" opacity="{r1(op)}"></ellipse>' for x, y, rx, ry, op in [(rg.uniform(-40, 900), rg.uniform(306, 330), rg.uniform(60, 150), rg.uniform(5, 10), rg.uniform(0.35, 0.65)) for _ in range(14)]) + '</g>'
    rnd = random.Random(5)
    for k in (0, 1):
        s += f'<g class="shim{" shim2" if k else ""}">' + ''.join(f'<line x1="{r1(x)}" y1="{r1(y)}" x2="{r1(x + w)}" y2="{r1(y)}" stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round" opacity="0.6"></line>' for x, y, w in [(rnd.uniform(0, 860), rnd.uniform(324, 352), rnd.uniform(8, 22)) for _ in range(9)]) + '</g>'
    s += meadow("M-10 430 L-10 360 Q140 344 300 352 Q420 357 520 348 Q700 332 880 338 V430 Z", "#80A75E", "#4C7640", "gfl")
    C = river_geom()
    sk = lambda x, y: in_river(C, x, y)
    s += river(C, top=P['lake'][1])
    s += f'<ellipse cx="{r1(C[2][0])}" cy="{r1(C[2][1] + 1)}" rx="34" ry="5" fill="{P["lake"][1]}" opacity="0.8" filter="url(#sb2)"></ellipse>'
    s += stones([(C[30][0] - C[30][2] - 3, C[30][1] + 2, 5), (C[50][0] + C[50][2] + 4, C[50][1] + 2, 7), (C[20][0] + C[20][2] + 2, C[20][1], 4)], "#A9A497", "#7D786C")
    pr = random.Random(31)
    s += ''.join(f'<ellipse cx="{x + 6}" cy="{b}" rx="{h * 0.22}" ry="3" fill="#2E4A30" opacity="0.35" filter="url(#sb1)"></ellipse>' for x, b, h in [(30, 364, 70), (64, 360, 88), (100, 364, 62), (250, 366, 54)])
    s += '<g filter="url(#sb06)">' + ''.join(conifer(x, b, h, "#284438", "#5E8A70", pr, lit_op=0.55) for x, b, h in [(64, 360, 88), (30, 364, 70), (100, 364, 62), (250, 366, 54)]) + '</g>'
    s += meadow_mottle(352, 428, 26, 9, ['#9CC070', '#5E8A4E', '#A9C77A', '#4F7A44'])
    s += grass5(0, 860, 350, 430, 2200, 104, 3, 9, skip=sk)
    s += '<defs><radialGradient id="sunpatch"><stop offset="0" stop-color="#E9F2B0" stop-opacity="0.55"></stop><stop offset="1" stop-color="#E9F2B0" stop-opacity="0"></stop></radialGradient></defs><ellipse cx="640" cy="372" rx="150" ry="30" fill="url(#sunpatch)"></ellipse>'
    s += grass5(470, 860, 342, 430, 900, 105, 3, 10, skip=sk, lit_bias=0.15)
    if stage == 1:
        s += '<line x1="762" y1="426" x2="770" y2="330" stroke="#B48A5E" stroke-width="3"></line><path d="M756 360 L770 352" stroke="#C9A27A" stroke-width="2"></path>'
        s += tree2(752, 426, 0.42, seed=7)
        s += '<ellipse cx="752" cy="426" rx="26" ry="5" fill="#6E4A34" opacity="0.35"></ellipse>'
    elif stage == 2:
        s += tree2(752, 426, 0.95, seed=7)
        s += f'<g class="swingg" style="transform-origin: 676px 226px">{swing(676, 226, 150)}</g>'
        s += ''.join(f'<g class="lant" style="transform-origin: {x}px {y}px; animation-delay: {d}s">{lantern(x, y, l)}</g>' for x, y, l, d in [(612, 214, 18, -1), (842, 214, 16, -2), (800, 236, 22, -3)])
        s += mushroom(800, 424, 1.1) + mushroom(818, 427, 0.8)
    else:
        s += '<ellipse cx="752" cy="424" rx="16" ry="4" fill="#6E4A34" opacity="0.45"></ellipse>'
    s += meadow_flowers(450, 860, 366, 428, 24, 106, skip=sk, smin=2, smax=5.2) + meadow_flowers(0, 380, 370, 428, 16, 107, skip=sk, smin=2, smax=5.2)
    s += stones([(540, 418, 12), (566, 424, 7), (840, 416, 10)])
    s += grass5(440, 860, 406, 432, 600, 108, 7, 15, skip=sk) + grass5(0, 380, 406, 432, 420, 109, 7, 15, skip=sk)
    rp = random.Random(77)
    if stage == 2:
        for i in range(16):
            x = rp.uniform(560, 860); y = rp.uniform(70, 260); dur = rp.uniform(9, 15); dl = -rp.uniform(0, 15)
            col = rp.choice(["#7FA86F", "#A6C77D", "#C9A54E", "#5E8A4E"])
            s += f'<g class="leaf" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"><ellipse cx="{x:.1f}" cy="{y:.1f}" rx="3.6" ry="1.7" fill="{col}" transform="rotate({int(rp.uniform(0,180))} {x:.1f} {y:.1f})"></ellipse></g>'
    for i in range(0 if (P.get('night') or rain) else 34):
        x = rp.uniform(20, 840); y = rp.uniform(250, 410); sz = rp.choice([2, 2, 3]); dur = rp.uniform(5, 9); dl = -rp.uniform(0, 9)
        s += f'<rect class="mote" x="{x:.1f}" y="{y:.1f}" width="{sz}" height="{sz}" fill="#FFF7C8" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"></rect>'
    if P["grade"]:
        # gradación de color: sombras frías de madrugada y luz rasante cálida desde el sol
        s += f'<defs><radialGradient id="dawnlight" gradientUnits="userSpaceOnUse" cx="{SX}" cy="{SY + 40}" r="520"><stop offset="0" stop-color="#FFB77A" stop-opacity="0.4"></stop><stop offset="0.6" stop-color="#FFB77A" stop-opacity="0.1"></stop><stop offset="1" stop-color="#FFB77A" stop-opacity="0"></stop></radialGradient>'
        s += '<linearGradient id="dawncool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E6FA8" stop-opacity="0"></stop><stop offset="0.45" stop-color="#7072AE" stop-opacity="0.3"></stop><stop offset="1" stop-color="#4E4F86" stop-opacity="0.5"></stop></linearGradient></defs>'
        s += '<rect x="0" y="230" width="860" height="200" fill="url(#dawncool)" style="mix-blend-mode: multiply"></rect>'
        s += '<rect x="0" y="0" width="860" height="430" fill="url(#dawnlight)" style="mix-blend-mode: screen"></rect>'
        if P.get("colorgrade"):
            # integra árbol, pasto y flores con el color de la noche: mismo tono, menos verde, un poco más oscuro abajo
            cg, co = P["colorgrade"]
            s += f'<rect x="0" y="0" width="860" height="430" fill="{cg}" opacity="{co}" style="mix-blend-mode: color"></rect>'
            s += '<defs><linearGradient id="fgdark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1E48" stop-opacity="0.16"></stop><stop offset="0.7" stop-color="#1A1E48" stop-opacity="0.26"></stop><stop offset="1" stop-color="#1A1E48" stop-opacity="0.45"></stop></linearGradient></defs>'
            s += '<rect x="0" y="0" width="860" height="430" fill="url(#fgdark)" style="mix-blend-mode: multiply"></rect>'
    if P.get("night"):
        s += night_sky(far_pts, stage, SX, SY, rain)
    s += tree_light(stage, P.get("treelight", "#FFF3C4"), (SX, SY))
    if rain:
        s += rain_overlay(tod, C)
    if P.get("night"):
        # faroles encendidos (por encima de la gradación) y pocas luciérnagas pequeñas
        s += '<defs><radialGradient id="farol"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.75"></stop><stop offset="0.4" stop-color="#FFB24E" stop-opacity="0.25"></stop><stop offset="1" stop-color="#FFB24E" stop-opacity="0"></stop></radialGradient>'
        s += '<radialGradient id="lucie"><stop offset="0" stop-color="#FFFBD6" stop-opacity="1"></stop><stop offset="0.35" stop-color="#FFF1A0" stop-opacity="0.55"></stop><stop offset="1" stop-color="#FFEB8A" stop-opacity="0"></stop></radialGradient></defs>'
        if stage == 2:
            s += ''.join(f'<g class="lant" style="transform-origin: {x}px {y}px; animation-delay: {d}s"><circle cx="{x}" cy="{y + l + 8}" r="34" fill="url(#farol)"></circle>{lantern(x, y, l, "#FFD98A")}<circle cx="{x}" cy="{y + l + 8}" r="3.2" fill="#FFF4C8"></circle></g>' for x, y, l, d in [(612, 214, 18, -1), (842, 214, 16, -2), (800, 236, 22, -3)])
            s += '<ellipse cx="740" cy="420" rx="120" ry="14" fill="#FFC86A" opacity="0.10" filter="url(#sb4)"></ellipse>'
        rf = random.Random(4242)
        if rain: rf = None
        # esparcidas al azar con distancia mínima: sin filas ni líneas
        pts = []; tries = 0
        while rf and len(pts) < 13 and tries < 4000:
            tries += 1
            x = rf.uniform(15, 845); y = 250 + (rf.random() ** 0.8) * 170
            if all((x - px) ** 2 + ((y - py) * 1.6) ** 2 > 62 ** 2 for px, py in pts): pts.append((x, y))
        for x, y in pts:
            dl = -rf.uniform(0, 6); dur = rf.uniform(5, 8)
            s += f'<g class="ff" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"><circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="url(#lucie)"></circle><circle cx="{x:.1f}" cy="{y:.1f}" r="0.9" fill="#FFFDE8"></circle></g>'
    if rain:
        lights = [(SX, SY, 110, "#FFFFFF" if not P.get("night") else "#E6E8FF")]
        if stage == 2: lights += [(x, y + l + 8, 34, "#FFE0A0" if P.get("night") else "#FFF4D8") for x, y, l in [(612, 214, 18), (842, 214, 16), (800, 236, 22)]]
        s += rain_ground(tod, C, stage) + rain_drops(tod, lights)
    s += watercolor() + grain()
    for a, b in P.get('swap', {}).items(): s = s.replace(a, b)
    return s.replace('<filter id="blur2">', '<filter id="blur05"><feGaussianBlur stdDeviation="0.6"></feGaussianBlur></filter><filter id="cloudsoft" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap><feGaussianBlur in="d" stdDeviation="1.1"></feGaussianBlur></filter><filter id="blur2">', 1)
