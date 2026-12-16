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
@media (prefers-reduced-motion: reduce){.sway,.flutter,.gw,.drift,.shim,.swingg,.lant,.leaf,.mote,.tw,.ff{animation:none}}"""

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

TOD["noche"] = dict(TOD["amanecer"], treelight="#D6E4FF", night=True, softcloud=True, soft_edge="#5C6A92", sun=(498, 76), sky=['#060B22', '#121E48', '#22356A', '#3A5288'], glow="#D2DEF6", halo="#8EA4D6",
  far=("#7584AA", "#252F52"), snow="#D4DEF2", mid=("#1E3240", "#0C1822"), haze="#2E4470", lake=("#24406E", "#0E1C38"),
  hill=("#122530", "#3E6078"), rows=[("#142632", "#3E5C76"), ("#0F1E2A", "#34506A"), ("#0A1620", "#2A445C")],
  cloud={"#FFFFFF": "#B4C2E0", "#F6F9FB": "#8A99BE", "#DCE6EE": "#6A79A0", "#C2D2E0": "#3A4870", "#E4ECF2": "#6A78A0", "#A9BDD2": "#26325A", "#9DB3CB": "#1C2850", "#B9CADB": "#2A3862"},
  swap={'stop-color="#6E6FA8" stop-opacity="0"': 'stop-color="#16245A" stop-opacity="0.4"', 'fill="#FFE3C8"': 'fill="#9AAAD0"', 'stroke="#FFD6C0"': 'stroke="#9AAAD0"', '#FFE2A8': '#E2EAFF', 'fill="#FFD9A0" opacity="0.35"': 'fill="#C9D6F2" opacity="0.22"',
        '#FBE4DA': '#7E92C2', 'stop-color="#FFB77A" stop-opacity="0.4"': 'stop-color="#8FB4E0" stop-opacity="0.2"', '#FFB77A': '#8FB4E0',
        'stop-color="#7072AE" stop-opacity="0.3"': 'stop-color="#18285E" stop-opacity="0.48"', 'stop-color="#4E4F86" stop-opacity="0.5"': 'stop-color="#0A1434" stop-opacity="0.7"',
        '#6E6FA8': '#16245A', '#78B0AE': '#48689E', '#4D8C91': '#2A4472',
        '<rect x="0" y="230" width="860" height="200" fill="url(#dawncool)"': '<rect x="0" y="0" width="860" height="430" fill="url(#dawncool)"'})

def scene(stage=2, tod="mediodia"):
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
        rs = random.Random(808)
        st = ''.join(f'<circle cx="{r1(rs.uniform(0, 860))}" cy="{r1(rs.uniform(4, 230) ** 1.0)}" r="{r1(rs.choice([0.5, 0.6, 0.7, 0.9, 1.1]))}" fill="#F4F2FF"{" class=\"tw\" style=\"animation-delay: -" + str(round(rs.uniform(0, 3.4), 1)) + "s\"" if rs.random() < 0.35 else ""} opacity="{r1(rs.uniform(0.5, 1))}"></circle>' for _ in range(110))
        s += f'<g>{st}</g>'
        s += f'<rect width="860" height="430" fill="url(#sky)"></rect>'
        s += (f'<defs><radialGradient id="moonglow"><stop offset="0" stop-color="#DCE6FF" stop-opacity="0.55"></stop><stop offset="0.25" stop-color="#B8C8F0" stop-opacity="0.22"></stop><stop offset="1" stop-color="#B8C8F0" stop-opacity="0"></stop></radialGradient>'
              f'<radialGradient id="moonbody" cx="0.42" cy="0.38" r="0.62"><stop offset="0" stop-color="#FFFDF4"></stop><stop offset="0.7" stop-color="#F1EEDF"></stop><stop offset="1" stop-color="#D4D2C6"></stop></radialGradient>'
              f'<clipPath id="moonclip"><circle cx="{SX}" cy="{SY}" r="21"></circle></clipPath></defs>')
        s += f'<circle cx="{SX}" cy="{SY}" r="170" fill="url(#moonglow)"></circle><circle cx="{SX}" cy="{SY}" r="38" fill="#E8EEFF" opacity="0.18" filter="url(#sb4)"></circle>'
        s += f'<circle cx="{SX}" cy="{SY}" r="21" fill="url(#moonbody)"></circle>'
        rm = random.Random(31)
        maria = [(-7, -5, 7.5, 5), (5, -8, 5, 3.6), (8, 4, 6.5, 4.6), (-3, 8, 4.8, 3.2), (-11, 5, 3.2, 2.4)]
        s += f'<g clip-path="url(#moonclip)" filter="url(#sb06)">' + ''.join(f'<path d="{blob(SX + dx, SY + dy, (rx + ry) / 2, rm, 9)}" fill="#BDBAA8" opacity="0.5" transform="translate(0 0)"></path>' for dx, dy, rx, ry in maria)
        s += ''.join(f'<circle cx="{r1(SX + rm.uniform(-15, 15))}" cy="{r1(SY + rm.uniform(-15, 15))}" r="{r1(rm.uniform(0.8, 1.8))}" fill="none" stroke="#C8C5B4" stroke-width="0.6" opacity="0.7"></circle>' for _ in range(7))
        s += f'<circle cx="{SX + 7}" cy="{SY + 7}" r="22" fill="#9AA4C8" opacity="0.22"></circle></g>'
        s += f'<circle cx="{SX}" cy="{SY}" r="21" fill="none" stroke="#FFFFFF" stroke-width="0.8" opacity="0.5"></circle>'
    else:
        s += sky((SX, SY), 24 if not P["grade"] else 22) + rays(SX, SY, 8, c=P["glow"], op=0.16)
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
    if not P.get("night"):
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
    for i in range(0 if P.get('night') else 34):
        x = rp.uniform(20, 840); y = rp.uniform(250, 410); sz = rp.choice([2, 2, 3]); dur = rp.uniform(5, 9); dl = -rp.uniform(0, 9)
        s += f'<rect class="mote" x="{x:.1f}" y="{y:.1f}" width="{sz}" height="{sz}" fill="#FFF7C8" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"></rect>'
    if P["grade"]:
        # gradación de color: sombras frías de madrugada y luz rasante cálida desde el sol
        s += f'<defs><radialGradient id="dawnlight" gradientUnits="userSpaceOnUse" cx="{SX}" cy="{SY + 40}" r="520"><stop offset="0" stop-color="#FFB77A" stop-opacity="0.4"></stop><stop offset="0.6" stop-color="#FFB77A" stop-opacity="0.1"></stop><stop offset="1" stop-color="#FFB77A" stop-opacity="0"></stop></radialGradient>'
        s += '<linearGradient id="dawncool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E6FA8" stop-opacity="0"></stop><stop offset="0.45" stop-color="#7072AE" stop-opacity="0.3"></stop><stop offset="1" stop-color="#4E4F86" stop-opacity="0.5"></stop></linearGradient></defs>'
        s += '<rect x="0" y="230" width="860" height="200" fill="url(#dawncool)" style="mix-blend-mode: multiply"></rect>'
        s += '<rect x="0" y="0" width="860" height="430" fill="url(#dawnlight)" style="mix-blend-mode: screen"></rect>'
    s += tree_light(stage, P.get("treelight", "#FFF3C4"), (SX, SY))
    if P.get("night"):
        # faroles encendidos (por encima de la gradación) y pocas luciérnagas pequeñas
        s += '<defs><radialGradient id="farol"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.75"></stop><stop offset="0.4" stop-color="#FFB24E" stop-opacity="0.25"></stop><stop offset="1" stop-color="#FFB24E" stop-opacity="0"></stop></radialGradient>'
        s += '<radialGradient id="lucie"><stop offset="0" stop-color="#F4FFB0" stop-opacity="1"></stop><stop offset="0.35" stop-color="#E2F57A" stop-opacity="0.55"></stop><stop offset="1" stop-color="#E2F57A" stop-opacity="0"></stop></radialGradient></defs>'
        if stage == 2:
            s += ''.join(f'<g class="lant" style="transform-origin: {x}px {y}px; animation-delay: {d}s"><circle cx="{x}" cy="{y + l + 8}" r="34" fill="url(#farol)"></circle>{lantern(x, y, l, "#FFD98A")}<circle cx="{x}" cy="{y + l + 8}" r="3.2" fill="#FFF4C8"></circle></g>' for x, y, l, d in [(612, 214, 18, -1), (842, 214, 16, -2), (800, 236, 22, -3)])
            s += '<ellipse cx="740" cy="420" rx="120" ry="14" fill="#FFC86A" opacity="0.10" filter="url(#sb4)"></ellipse>'
        rf = random.Random(4242)
        for i in range(11):
            x = rf.uniform(30, 840); y = rf.uniform(330, 410); dl = -rf.uniform(0, 6); dur = rf.uniform(5, 8)
            s += f'<g class="ff" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"><circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="url(#lucie)"></circle><circle cx="{x:.1f}" cy="{y:.1f}" r="0.9" fill="#FBFFD8"></circle></g>'
    s += watercolor() + grain()
    for a, b in P.get('swap', {}).items(): s = s.replace(a, b)
    return s.replace('<filter id="blur2">', '<filter id="blur05"><feGaussianBlur stdDeviation="0.6"></feGaussianBlur></filter><filter id="cloudsoft" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap><feGaussianBlur in="d" stdDeviation="1.1"></feGaussianBlur></filter><filter id="blur2">', 1)
