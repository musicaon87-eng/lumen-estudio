from base3 import *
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
@media (prefers-reduced-motion: reduce){.sway,.flutter,.gw,.drift,.shim,.swingg,.lant,.leaf,.mote{animation:none}}"""

def scene(stage=2):
    far_pts = ridge_fbm(262, 165, 101, peaks_n=6)
    mid_pts = ridge_fbm(305, 78, 102, peaks_n=8, rough=0.22)
    far_svg = mountains3(far_pts, "#C9D8DC", "#8399AA", "fa", snow_line=172, bottom=330, blur="blur05")
    mid_svg = mountains3(mid_pts, "#8BAA97", "#50705F", "mi", bottom=330)
    s = defs("#3E8FC9", "#EEF5EE").replace('<stop offset="0" stop-color="#3E8FC9"></stop><stop offset="0.75" stop-color="#EEF5EE"></stop>', '<stop offset="0" stop-color="#3E8FC9"></stop><stop offset="0.4" stop-color="#7DBBE0"></stop><stop offset="0.72" stop-color="#C9E5EE"></stop><stop offset="0.9" stop-color="#EEF5EE"></stop>')
    s += '<defs><radialGradient id="warmhalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.75"></stop><stop offset="1" stop-color="#FFF1CF" stop-opacity="0"></stop></radialGradient></defs><circle cx="600" cy="58" r="230" fill="url(#warmhalo)"></circle>'
    s += sky((600, 58), 24) + rays(600, 58, 8, op=0.18)
    s += '<g class="drift">' + cloud_streak(150, 112, 220, 201) + cloud_streak(460, 150, 160, 202, 0.6) + cloud_streak(760, 92, 170, 203, 0.65) + '</g>'
    s += '<g class="drift" style="animation-duration: 90s">' + cloud3(170, 92, 95, 46, 301) + cloud3(470, 62, 58, 28, 302) + cloud3(800, 140, 70, 34, 303) + cloud3(350, 168, 40, 18, 304, alpha=0.85) + '</g>'
    s += birds([(300, 120, 1), (322, 110, 0.8), (340, 124, 0.7)])
    s += far_svg
    s += haze(196, 130, "#E8F2EE", 0.5)
    s += mid_svg
    s += f'<g filter="url(#paint2)">{forest_band(284, 318, -20, 880, 300, "#3B5E4C", "#6E9480", seed=103, hmin=7, hmax=15)}</g>'
    s += haze(296, 24, "#E8F2EE", 0.55)
    s += lake2(314, 44, "#6FA7A6", "#A8CDC5", refl_svg=far_svg + mid_svg)
    rnd = random.Random(5)
    for k in (0, 1):
        s += f'<g class="shim{" shim2" if k else ""}">' + ''.join(f'<line x1="{r1(x)}" y1="{r1(y)}" x2="{r1(x + w)}" y2="{r1(y)}" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"></line>' for x, y, w in [(rnd.uniform(0, 860), rnd.uniform(318, 356), rnd.uniform(10, 40)) for _ in range(18)]) + '</g>'
    s += meadow("M-10 430 L-10 360 Q140 344 300 352 Q420 357 520 348 Q700 332 880 338 V430 Z", "#80A75E", "#4C7640", "gfl")
    # río angosto y con curvas que baja del lago
    import math as _m
    L, R = [], []
    for i in range(41):
        t = i / 40; y = 352 + t * 80
        cx = 400 + 34 * _m.sin(t * _m.pi * 3.2) * (0.4 + t) - 18 * t
        w = 5 + 18 * t ** 1.3
        L.append((cx - w, y)); R.append((cx + w, y))
    d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in L) + " L" + " L".join(f"{x:.1f} {y:.1f}" for x, y in reversed(R)) + " Z"
    s += '<defs><linearGradient id="rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBC4"></stop><stop offset="1" stop-color="#5E9C9A"></stop></linearGradient></defs>'
    s += f'<path d="{d}" fill="#3E5F3A" opacity="0.55" transform="translate(0 1.5)"></path><path d="{d}" fill="url(#rio)"></path>'
    mid = "M" + " L".join(f"{(a[0]+b[0])/2:.1f} {a[1]:.1f}" for a, b in zip(L, R))
    s += f'<path d="{mid}" stroke="#FFFFFF" stroke-width="1.1" fill="none" stroke-dasharray="6 9" opacity="0.6" class="shim"></path>'
    s += stones([(L[30][0] - 4, 414, 5), (R[36][0] + 3, 422, 6), (R[22][0] + 2, 400, 4)], "#A9A497", "#7D786C")
    s += '<g filter="url(#paint2)">' + ''.join(pine(x, b, h, "#2B4A40", "#5E8A70", seed=i) for i, (x, b, h) in enumerate([(30, 364, 70), (64, 360, 88), (100, 364, 62), (250, 366, 54)])) + '</g>'
    s += meadow_mottle(352, 428, 26, 9, ['#9CC070', '#5E8A4E', '#A9C77A', '#4F7A44'])
    s += grass(0, 860, 352, 430, 520, GR, seed=104, hmin=5, hmax=14, wind=True)
    s += '<defs><radialGradient id="sunpatch"><stop offset="0" stop-color="#E9F2B0" stop-opacity="0.55"></stop><stop offset="1" stop-color="#E9F2B0" stop-opacity="0"></stop></radialGradient></defs><ellipse cx="640" cy="372" rx="150" ry="30" fill="url(#sunpatch)"></ellipse>'
    s += grass(470, 860, 344, 430, 520, GR, seed=105, hmin=5, hmax=14, wind=True)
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
    s += flowers(470, 860, 372, 428, 50, FLOW, seed=106) + flowers(0, 330, 380, 428, 30, FLOW, seed=107)
    s += stones([(540, 418, 12), (566, 424, 7), (840, 416, 10)])
    s += grass(470, 860, 400, 430, 220, GR, seed=108, hmin=9, hmax=20, wind=True) + grass(0, 340, 400, 430, 140, GR, seed=109, hmin=9, hmax=20, wind=True)
    rp = random.Random(77)
    if stage == 2:
        for i in range(16):
            x = rp.uniform(560, 860); y = rp.uniform(70, 260); dur = rp.uniform(9, 15); dl = -rp.uniform(0, 15)
            col = rp.choice(["#7FA86F", "#A6C77D", "#C9A54E", "#5E8A4E"])
            s += f'<g class="leaf" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"><ellipse cx="{x:.1f}" cy="{y:.1f}" rx="3.6" ry="1.7" fill="{col}" transform="rotate({int(rp.uniform(0,180))} {x:.1f} {y:.1f})"></ellipse></g>'
    for i in range(34):
        x = rp.uniform(20, 840); y = rp.uniform(250, 410); sz = rp.choice([2, 2, 3]); dur = rp.uniform(5, 9); dl = -rp.uniform(0, 9)
        s += f'<rect class="mote" x="{x:.1f}" y="{y:.1f}" width="{sz}" height="{sz}" fill="#FFF7C8" style="animation-duration: {dur:.1f}s; animation-delay: {dl:.1f}s"></rect>'
    s += watercolor() + grain()
    return s.replace('<filter id="blur2">', '<filter id="blur05"><feGaussianBlur stdDeviation="0.6"></feGaussianBlur></filter><filter id="cloudsoft" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap><feGaussianBlur in="d" stdDeviation="1.1"></feGaussianBlur></filter><filter id="blur2">', 1)
