"""Ronda 6: montañas sin franjas, bosque legible, nubes pintadas, río ancho, pasto y flores nuevos."""
import math, random
from art import r1, mix, W, H

SUNX, SUNY = 600, 58

DEFS5 = (
    '<defs>'
    '<filter id="sb06" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="0.6"></feGaussianBlur></filter>'
    '<filter id="sb1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.1"></feGaussianBlur></filter>'
    '<filter id="sb2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"></feGaussianBlur></filter>'
    '<filter id="sb4" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4.5"></feGaussianBlur></filter>'
    '<filter id="cbody" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="8" result="n"></feTurbulence>'
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap><feGaussianBlur in="d" stdDeviation="0.7"></feGaussianBlur></filter>'
    '<radialGradient id="clr" cx="0.6" cy="0.38" r="0.62" fx="0.7" fy="0.22"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="0.5" stop-color="#F6F9FB"></stop><stop offset="0.82" stop-color="#DCE6EE"></stop><stop offset="1" stop-color="#C2D2E0"></stop></radialGradient>'
    '<radialGradient id="cll" cx="0.4" cy="0.38" r="0.62" fx="0.3" fy="0.22"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="0.5" stop-color="#F6F9FB"></stop><stop offset="0.82" stop-color="#DCE6EE"></stop><stop offset="1" stop-color="#C2D2E0"></stop></radialGradient>'
    '<linearGradient id="cbot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9BDD2" stop-opacity="0"></stop><stop offset="1" stop-color="#9DB3CB" stop-opacity="0.75"></stop></linearGradient>'
    '</defs>'
)


# ---------------------------------------------------------------- montañas
def _peaks(pts, win):
    ys = [p[1] for p in pts]
    out = []
    for i in range(1, len(pts) - 1):
        a, b = max(0, i - win), min(len(pts), i + win + 1)
        if ys[i] == min(ys[a:b]) and (not out or i - out[-1] > win):
            out.append(i)
    return out


def _face(pts, i, lo, hi, sun_left, bottom, rnd, depth=None):
    """Cara en sombra: cuña entre la cresta y una arista diagonal; sin bordes verticales."""
    px, py = pts[i]
    span = (bottom - py) * rnd.uniform(0.6, 0.85) if depth is None else depth
    d = 1 if sun_left else -1          # hacia dónde cae la sombra
    spur = []
    ph = rnd.uniform(0, 6.28)
    lean = rnd.uniform(0.4, 0.8) * span
    for k in range(13):
        t = k / 12
        spur.append((px + d * lean * t + math.sin(t * 6 + ph) * 3 * t, py + span * t))
    ridge = pts[i:hi + 1] if sun_left else list(reversed(pts[lo:i + 1]))
    # cierra de la punta de la arista al valle siguiendo una curva que sube
    end = ridge[-1]; last = spur[-1]
    back = [(last[0] + (end[0] - last[0]) * u, last[1] + (end[1] - last[1]) * u + math.sin(u * math.pi) * span * 0.18) for u in (0.33, 0.66)]
    poly = spur + back + list(reversed(ridge))
    return "M" + " L".join(f"{r1(x)} {r1(y)}" for x, y in poly) + " Z"


def mountains4(pts, lit, shade, gid, snow_line=None, bottom=H, blur=None, seed=1, snow="#F8FBFC"):
    rnd = random.Random(seed)
    d = f"M{r1(pts[0][0])} {bottom} " + ' '.join(f"L{r1(x)} {r1(y)}" for x, y in pts) + f" L{r1(pts[-1][0])} {bottom} Z"
    s = (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{lit}"></stop><stop offset="1" stop-color="{mix(lit, shade, 0.4)}"></stop></linearGradient>'
         f'<linearGradient id="{gid}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{shade}" stop-opacity="0.6"></stop><stop offset="0.55" stop-color="{shade}" stop-opacity="0.32"></stop><stop offset="1" stop-color="{shade}" stop-opacity="0.08"></stop></linearGradient>'
         f'<clipPath id="{gid}c"><path d="{d}"></path></clipPath></defs>')
    g = f'<g{" filter=\"url(#" + blur + ")\"" if blur else ""}><path d="{d}" fill="url(#{gid})"></path><g clip-path="url(#{gid}c)">'
    if snow_line:
        ph1, ph2 = rnd.uniform(0, 6), rnd.uniform(0, 6)
        low = []
        for k, (x, y) in enumerate(pts):
            sl = snow_line + 9 * math.sin(x / 31 + ph1) + 5 * math.sin(x / 11 + ph2)
            if k % 4 == 0: sl += rnd.uniform(0, 16)      # lenguas de nieve en las canaletas
            low.append((x, max(y, sl)))
        sd = "M" + " L".join(f"{r1(x)} {r1(y)}" for x, y in pts) + " L" + " L".join(f"{r1(x)} {r1(y)}" for x, y in reversed(low)) + " Z"
        g += f'<path d="{sd}" fill="{snow}" filter="url(#sb06)"></path>'
    # caras en sombra (picos grandes y secundarios), con bordes suaves: sin franjas verticales
    big = _peaks(pts, 9)
    small = [i for i in _peaks(pts, 3) if all(abs(i - b) > 3 for b in big)]
    faces = []
    for group, dep in ((big, None), (small, "s")):
        for i in group:
            sun_left = SUNX < pts[i][0]
            lo = i;
            while lo > 0 and pts[lo - 1][1] >= pts[lo][1]: lo -= 1
            hi = i
            while hi < len(pts) - 1 and pts[hi + 1][1] >= pts[hi][1]: hi += 1
            depth = None if dep is None else rnd.uniform(40, 80)
            faces.append(f'<path d="{_face(pts, i, lo, hi, sun_left, bottom, rnd, depth)}" fill="url(#{gid}s)"{"" if dep is None else " opacity=\"0.55\""}></path>')
    g += '<g filter="url(#sb2)">' + ''.join(faces) + '</g>'
    # vetas diagonales muy suaves dentro de la roca
    vt = []
    for k in range(0, len(pts), 3):
        x, y = pts[k]
        dx = rnd.uniform(10, 24) * (-1 if x > SUNX else 1)
        vt.append(f'<path d="M{r1(x)} {r1(y + 6)} q{r1(dx * 0.4)} {r1(rnd.uniform(10, 18))} {r1(dx)} {r1(rnd.uniform(26, 44))}" stroke="{shade}" stroke-width="{r1(rnd.uniform(1.2, 2.4))}" fill="none" stroke-linecap="round" opacity="0.18"></path>')
    g += '<g filter="url(#sb1)">' + ''.join(vt) + '</g>'
    g += '</g></g>'
    return s + g


def ridge_y(pts, x):
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        if xa <= x <= xb:
            return ya + (yb - ya) * (x - xa) / max(0.01, xb - xa)
    return pts[-1][1]


# ---------------------------------------------------------------- árboles
def conifer(x, base, h, dark, lit, rnd, tiers=None, trunk=True, lit_op=0.6):
    """Abeto: ramas en pisos que caen, borde dentado, lado del sol más claro."""
    n = tiers or max(4, int(h / 6))
    top = base - h
    wmax = h * rnd.uniform(0.27, 0.34)
    stem_bot = base - h * 0.08
    left, right = [(x, top)], [(x, top)]
    for k in range(1, n + 1):
        t = k / n
        y = top + (stem_bot - top) * t
        w = wmax * (0.18 + 0.82 * t ** 0.85) * rnd.uniform(0.85, 1.12)
        droop = h / n * 0.35
        notch = h / n * 0.45
        left += [(x - w, y + droop * 0.4), (x - w * 0.42, y - notch * 0.1 + (notch if k < n else 0) * 0)]
        right += [(x + w * rnd.uniform(0.9, 1.08), y + droop * 0.4), (x + w * 0.42, y - notch * 0.1)]
    left[-1] = (left[-1][0], stem_bot); right[-1] = (right[-1][0], stem_bot)
    poly = left + list(reversed(right))
    out = ''
    if trunk:
        out += f'<rect x="{r1(x - max(0.8, h * 0.025))}" y="{r1(stem_bot - 1)}" width="{r1(max(1.6, h * 0.05))}" height="{r1(base - stem_bot + 1)}" fill="#4A3A30"></rect>'
    out += '<path d="M' + ' L'.join(f"{r1(a)} {r1(b)}" for a, b in poly) + f' Z" fill="{dark}"></path>'
    side = right if x < SUNX + 200 else left
    half = [(x, top)] + side[1:] + [(x, stem_bot)]
    out += '<path d="M' + ' L'.join(f"{r1(a)} {r1(b)}" for a, b in half) + f' Z" fill="{lit}" opacity="{lit_op}"></path>'
    return out


def broadleaf(x, base, h, dark, lit, rnd):
    r = h * 0.3
    out = f'<rect x="{r1(x - 0.8)}" y="{r1(base - h * 0.3)}" width="1.6" height="{r1(h * 0.3)}" fill="#4A3A30"></rect>'
    for k in range(7):
        cx = x + rnd.uniform(-r * 0.9, r * 0.9); cy = base - h * 0.55 + rnd.uniform(-r * 0.7, r * 0.5)
        out += f'<ellipse cx="{r1(cx)}" cy="{r1(cy)}" rx="{r1(r * rnd.uniform(0.45, 0.7))}" ry="{r1(r * rnd.uniform(0.4, 0.6))}" fill="{dark}"></ellipse>'
    for k in range(3):
        out += f'<ellipse cx="{r1(x + r * rnd.uniform(0, 0.6))}" cy="{r1(base - h * 0.7 + rnd.uniform(-r*0.3, r*0.2))}" rx="{r1(r * 0.35)}" ry="{r1(r * 0.28)}" fill="{lit}" opacity="0.6"></ellipse>'
    return out


def forest_rows(x0, x1, rows, seed=1):
    """rows: (y_base, hmin, hmax, paso, oscuro, luz, prob_frondoso). Árboles en grupos de alturas distintas."""
    rnd = random.Random(seed); out = []
    for yb, hmin, hmax, step, dk, lt, pb in rows:
        x = x0; ph = rnd.uniform(0, 6)
        # masa del bosque detrás de los árboles sueltos, con borde superior irregular
        mp = [(xx, yb - hmin * (0.55 + 0.45 * math.sin(xx / 23 + ph) * math.sin(xx / 9 + ph))) for xx in range(int(x0), int(x1) + 6, 6)]
        out.append(f'<path d="M{x0} {yb + 2} ' + ' '.join(f"L{r1(a)} {r1(b)}" for a, b in mp) + f' L{x1} {yb + 2} Z" fill="{mix(dk, "#000000", 0.08)}"></path>')
        while x < x1:
            swell = 0.5 + 0.5 * math.sin(x / 47 + ph) * math.sin(x / 19 + ph * 2)   # zonas más altas y más bajas
            h = (hmin + (hmax - hmin) * (0.25 + 0.75 * swell)) * rnd.uniform(0.75, 1.25)
            y = yb + rnd.uniform(-2.5, 2.5)
            c = mix(dk, lt, rnd.uniform(0, 0.18))
            if rnd.random() < pb:
                out.append(broadleaf(x, y, h * 0.85, mix(c, "#6E8A50", 0.3), lt, rnd))
            else:
                out.append(conifer(x, y, h, c, lt, rnd, trunk=h > 14))
            x += step * rnd.uniform(0.6, 1.6)
    return ''.join(out)


def hill_trees(pts, x0, x1, y_max, n, dk, lt, seed=4):
    """Bosque sobre las laderas verdes: arbolitos que se leen como bosque, no como textura."""
    rnd = random.Random(seed); items = []
    for _ in range(n):
        x = rnd.uniform(x0, x1); ry = ridge_y(pts, x)
        if y_max - ry < 18: continue
        y = rnd.uniform(ry + 14, y_max)
        t = (y - ry) / max(1, y_max - ry)
        items.append((y, x, 4 + 5 * t + rnd.uniform(0, 2)))
    items.sort()
    return ''.join(conifer(x, y, h, mix(dk, "#8FAE9C", 0.35 * (1 - (y - 230) / 90)), lt, rnd, tiers=4, trunk=False, lit_op=0.45) for y, x, h in items)


# ---------------------------------------------------------------- nubes
def cloud4(x, y, w, h, seed, alpha=1.0, flat=1.0):
    """Cúmulo pintado: cuerpo sin huecos, cimas en coliflor iluminadas, base plana azulada y halo suave."""
    rnd = random.Random(seed)
    grad = "clr" if SUNX > x else "cll"
    lumps = []
    nb = int(w / 13) + 4
    for i in range(nb):
        bx = x - w / 2 + w * i / (nb - 1) + rnd.uniform(-4, 4)
        t = 1 - abs(bx - x) / (w / 2 + 1)
        r = h * (0.22 + 0.2 * t) * rnd.uniform(0.85, 1.15)
        lumps.append((bx, y - r * 0.55, r))
    for k in range(int(5 + w / 18)):
        bx = x + rnd.gauss(0, w * 0.2)
        t = max(0, 1 - abs(bx - x) / (w / 2))
        r = h * (0.22 + 0.3 * t) * rnd.uniform(0.75, 1.1)
        lumps.append((bx, y - r * 0.5 - h * (0.2 + 0.5 * t) * rnd.uniform(0.6, 1.0) * flat, r))
    lumps.sort(key=lambda l: l[1])          # las de arriba primero, las bajas delante
    cid = f"cu{seed}"
    circ = ''.join(f'<ellipse cx="{r1(a)}" cy="{r1(b)}" rx="{r1(r)}" ry="{r1(r * 0.92)}"></ellipse>' for a, b, r in lumps)
    s = f'<defs><clipPath id="{cid}">{circ}<rect x="{r1(x - w * 0.42)}" y="{r1(y - h * 0.45)}" width="{r1(w * 0.84)}" height="{r1(h * 0.45)}"></rect></clipPath></defs>'
    s += f'<g opacity="{alpha}">'
    s += f'<g filter="url(#sb4)" opacity="0.55" fill="#FFFFFF">{circ}</g>'            # halo
    s += f'<g filter="url(#cbody)"><g clip-path="url(#{cid})"><rect x="{r1(x - w)}" y="{r1(y - h * 2)}" width="{r1(w * 2)}" height="{r1(h * 2 + 2)}" fill="#E4ECF2"></rect>'
    s += ''.join(f'<ellipse cx="{r1(a)}" cy="{r1(b)}" rx="{r1(r)}" ry="{r1(r * 0.92)}" fill="url(#{grad})"></ellipse>' for a, b, r in lumps)
    s += f'<rect x="{r1(x - w)}" y="{r1(y - h * 0.42)}" width="{r1(w * 2)}" height="{r1(h * 0.42 + 2)}" fill="url(#cbot)"></rect></g></g>'
    s += f'<ellipse cx="{r1(x)}" cy="{r1(y + 1)}" rx="{r1(w * 0.46)}" ry="{r1(h * 0.07 + 1)}" fill="#B9CADB" opacity="0.5" filter="url(#sb2)"></ellipse>'
    s += '</g>'
    return s


def cirrus(x, y, w, seed, op=0.45):
    rnd = random.Random(seed); out = [f'<g filter="url(#sb2)" opacity="{op}" fill="none" stroke="#FFFFFF" stroke-linecap="round">']
    for k in range(5):
        xx = x + rnd.uniform(-w * 0.3, w * 0.3); yy = y + rnd.uniform(-6, 6); L = w * rnd.uniform(0.35, 0.7)
        out.append(f'<path d="M{r1(xx - L / 2)} {r1(yy)} q{r1(L * 0.5)} {r1(rnd.uniform(-7, -2))} {r1(L)} {r1(rnd.uniform(-3, 3))}" stroke-width="{r1(rnd.uniform(2, 5))}"></path>')
    out.append('</g>')
    return ''.join(out)


# ---------------------------------------------------------------- río
def river_geom(y0=338, y1=434, n=64):
    C = []
    for i in range(n + 1):
        t = i / n; y = y0 + t * (y1 - y0)
        cx = 408 + 42 * math.sin(t * math.pi * 2.5 + 0.2) * (0.3 + t) - 34 * t
        w = 6 + 34 * t ** 1.25 + 22 * math.exp(-t * 14)   # desembocadura que se abre hacia el lago
        C.append((cx, y, w))
    return C


def in_river(C, x, y, pad=2):
    if y < C[0][1] - 1: return False
    for cx, cy, w in C:
        if abs(cy - y) <= (C[1][1] - C[0][1]) / 2 + 0.01:
            return abs(x - cx) < w + pad
    return False


def river(C, seed=9, top="#A3CFCA"):
    rnd = random.Random(seed)
    def band(a, b):
        L = [(cx + a * w, y) for cx, y, w in C]; R = [(cx + b * w, y) for cx, y, w in C]
        return "M" + " L".join(f"{r1(x)} {r1(y)}" for x, y in L) + " L" + " L".join(f"{r1(x)} {r1(y)}" for x, y in reversed(R)) + " Z"
    full = band(-1, 1)
    s = ('<defs><linearGradient id="rio5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"></stop><stop offset="0.12" stop-color="#A3CFCA"></stop><stop offset="0.5" stop-color="#78B0AE"></stop><stop offset="1" stop-color="#4D8C91"></stop></linearGradient>'
         f'<clipPath id="rioc"><path d="{full}"></path></clipPath>'
         f'<linearGradient id="riofade" gradientUnits="userSpaceOnUse" x1="0" y1="{r1(C[0][1])}" x2="0" y2="{r1(C[0][1] + 20)}"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"></stop><stop offset="1" stop-color="#FFFFFF" stop-opacity="1"></stop></linearGradient>'
         f'<mask id="riomask" maskUnits="userSpaceOnUse" x="0" y="0" width="860" height="430"><rect x="0" y="0" width="860" height="430" fill="url(#riofade)"></rect></mask></defs><g mask="url(#riomask)">')
    # orilla: tierra húmeda y borde de arena
    bank = "M" + " L".join(f"{r1(cx - w - 3 - 2 * (y - 346) / 88)} {r1(y)}" for cx, y, w in C) + " L" + " L".join(f"{r1(cx + w + 3 + 2 * (y - 346) / 88)} {r1(y)}" for cx, y, w in reversed(C)) + " Z"
    s += f'<path d="{bank}" fill="#5B6B3E" opacity="0.75" filter="url(#sb06)"></path>'
    s += f'<path d="{band(-1.06, 1.06)}" fill="#C9C19E" opacity="0.8"></path>'
    s += f'<path d="{full}" fill="url(#rio5)"></path>'
    s += f'<g clip-path="url(#rioc)">'
    s += f'<path d="{band(-0.55, -0.05)}" fill="#E6F3F0" opacity="0.28" filter="url(#sb2)"></path>'   # cielo reflejado
    s += f'<path d="{band(0.65, 1.0)}" fill="#3F6E62" opacity="0.35" filter="url(#sb2)"></path>'      # sombra de la orilla
    rip = [[], []]
    for k in range(46):
        i = rnd.randint(3, len(C) - 2); cx, y, w = C[i]
        xx = cx + rnd.uniform(-0.7, 0.7) * w; L = w * rnd.uniform(0.15, 0.4)
        rip[k % 2].append(f'<path d="M{r1(xx - L / 2)} {r1(y)} q{r1(L / 2)} {r1(-1.2 - w * 0.03)} {r1(L)} 0" stroke="#FFFFFF" stroke-width="{r1(0.6 + w * 0.02)}" fill="none" stroke-linecap="round" opacity="{r1(rnd.uniform(0.35, 0.75))}"></path>')
    s += f'<g class="shim">{"".join(rip[0])}</g><g class="shim shim2">{"".join(rip[1])}</g></g></g>'
    return s


# ---------------------------------------------------------------- pasto y flores
G_DARK = ["#3E6634", "#466F3A", "#4E7A3E"]
G_MID = ["#5C8746", "#6F9A55", "#7BA45C"]
G_LIT = ["#9CC070", "#AFCB7E", "#C2D58C"]


def grass5(x0, x1, y0, y1, n, seed, hmin, hmax, skip=None, lit_bias=0.0):
    """Hojas afiladas en matas que se abren en abanico, base oscura y puntas con sol."""
    rnd = random.Random(seed); groups = [[], [], []]
    made = 0
    while made < n:
        cx = rnd.uniform(x0, x1); cy = rnd.uniform(y0, y1)
        if skip and skip(cx, cy): continue
        t = (cy - y0) / max(1, y1 - y0)
        k = rnd.randint(3, 7)
        for j in range(k):
            x = cx + rnd.uniform(-3, 3) * (0.5 + t); y = cy + rnd.uniform(-1, 1)
            h = rnd.uniform(hmin, hmax) * (0.55 + 0.7 * t) * (1.1 if j == k // 2 else rnd.uniform(0.7, 1))
            w = (0.45 + 0.9 * t) * rnd.uniform(0.8, 1.2)
            fan = (j - (k - 1) / 2) / max(1, k) * 1.4
            bend = (fan + rnd.uniform(-0.25, 0.25)) * h * 0.55
            r = rnd.random() + lit_bias
            col = rnd.choice(G_LIT if r > 0.78 else G_MID if r > 0.35 else G_DARK)
            groups[int(x / 110) % 3].append(
                f'<path d="M{r1(x - w)} {r1(y)} Q{r1(x - w * 0.5 + bend * 0.3)} {r1(y - h * 0.55)} {r1(x + bend)} {r1(y - h)} Q{r1(x + w * 0.5 + bend * 0.3)} {r1(y - h * 0.55)} {r1(x + w)} {r1(y)} Z" fill="{col}"></path>')
            made += 1
    return ''.join(f'<g class="gw gw{k}">' + ''.join(g) + '</g>' for k, g in enumerate(groups))


def _stem(x, y, L, lean):
    return f'<path d="M{r1(x)} {r1(y)} q{r1(lean * 0.3)} {r1(L * 0.5)} {r1(lean)} {r1(L)}" stroke="#4E7A3E" stroke-width="{r1(0.5 + L * 0.04)}" fill="none"></path>'


def flower(x, y, s, kind, rnd):
    lean = rnd.uniform(-2, 2) * s / 3
    out = _stem(x, y, s * 3.2, lean)
    if kind == "daisy":
        n = 7; pet = []
        for k in range(n):
            a = 360 / n * k + rnd.uniform(-8, 8)
            pet.append(f'<ellipse cx="{r1(x)}" cy="{r1(y - s * 0.62)}" rx="{r1(s * 0.32)}" ry="{r1(s * 0.62)}" transform="rotate({int(a)} {r1(x)} {r1(y)})"></ellipse>')
        out += f'<g fill="#FBF8EF" transform="translate(0 0) scale(1 1)"><g transform="matrix(1 0 0 0.72 0 {r1(y * 0.28)})">{"".join(pet)}</g></g>'
        out += f'<ellipse cx="{r1(x)}" cy="{r1(y)}" rx="{r1(s * 0.32)}" ry="{r1(s * 0.26)}" fill="#E9B83E"></ellipse>'
    elif kind == "poppy":
        c = rnd.choice(["#E8665A", "#E0574C", "#EE7B5E"])
        out += f'<path d="M{r1(x - s)} {r1(y)} Q{r1(x - s * 1.1)} {r1(y - s * 1.2)} {r1(x)} {r1(y - s * 0.9)} Q{r1(x + s * 1.1)} {r1(y - s * 1.2)} {r1(x + s)} {r1(y)} Q{r1(x)} {r1(y + s * 0.55)} {r1(x - s)} {r1(y)} Z" fill="{c}"></path>'
        out += f'<path d="M{r1(x - s * 0.5)} {r1(y - s * 0.75)} Q{r1(x)} {r1(y - s * 1.05)} {r1(x + s * 0.55)} {r1(y - s * 0.7)}" stroke="#F6A38F" stroke-width="{r1(s * 0.25)}" fill="none" opacity="0.8"></path>'
        out += f'<circle cx="{r1(x)}" cy="{r1(y - s * 0.2)}" r="{r1(s * 0.22)}" fill="#3A2A26"></circle>'
    elif kind == "lav":
        c = rnd.choice(["#A98FD8", "#B9A4E2", "#9C86CC"])
        for k in range(5):
            out += f'<ellipse cx="{r1(x + lean * 0.1 + (k % 2 - 0.5) * s * 0.35)}" cy="{r1(y - k * s * 0.55)}" rx="{r1(s * 0.32)}" ry="{r1(s * 0.42)}" fill="{c}" opacity="{r1(0.75 + k * 0.05)}"></ellipse>'
    elif kind == "pink":
        c = rnd.choice(["#F3B6A6", "#F2A7B4", "#F6C3B6"])
        for k in range(5):
            a = 2 * math.pi * k / 5 + rnd.uniform(-0.2, 0.2)
            out += f'<circle cx="{r1(x + math.cos(a) * s * 0.55)}" cy="{r1(y + math.sin(a) * s * 0.4)}" r="{r1(s * 0.45)}" fill="{c}"></circle>'
        out += f'<circle cx="{r1(x)}" cy="{r1(y)}" r="{r1(s * 0.25)}" fill="#F2C94C"></circle>'
    else:  # botones amarillos
        for k in range(3):
            out += f'<circle cx="{r1(x + rnd.uniform(-s, s))}" cy="{r1(y + rnd.uniform(-s * 0.6, s * 0.3))}" r="{r1(s * 0.38)}" fill="{rnd.choice(["#F2C94C", "#F5D66B"])}"></circle>'
    return out


def meadow_flowers(x0, x1, y0, y1, patches, seed, skip=None, smin=1.4, smax=3.8):
    rnd = random.Random(seed); items = []
    kinds = ["daisy", "daisy", "poppy", "lav", "pink", "btn"]
    for _ in range(patches):
        px = rnd.uniform(x0, x1); py = rnd.uniform(y0, y1); kind = rnd.choice(kinds)
        for _ in range(rnd.randint(3, 8)):
            x = px + rnd.gauss(0, 14); y = py + rnd.gauss(0, 4)
            if not (y0 - 4 < y < y1 + 2) or (skip and skip(x, y)): continue
            t = (y - y0) / max(1, y1 - y0)
            items.append((y, x, (smin + (smax - smin) * t) * rnd.uniform(0.8, 1.15), kind if rnd.random() > 0.2 else rnd.choice(kinds)))
    items.sort()
    return ''.join(flower(x, y, s, k, rnd) for y, x, s, k in items)


def tree_light(stage, light, sun, seed=5):
    """Brillos en la copa del lado de la luz: borde luminoso suave y destellos que titilan (se mecen con la copa)."""
    if stage == 0: return ''
    x, base = 752, 426
    s = 0.95 if stage == 2 else 0.42
    th = 250 * s; cx, cy = x, base - th * 1.12 - 10 * s; rx, ry = 225 * s, 135 * s
    ang = math.atan2(sun[1] - cy, sun[0] - cx)
    rnd = random.Random(seed)
    out = [f'<g class="sway" style="transform-origin: {r1(x)}px {r1(base - th * 0.75)}px">']
    rim = []
    for i in range(16):
        a = ang + rnd.uniform(-1.15, 1.15); d = rnd.uniform(0.78, 0.98)
        rim.append(f'<circle cx="{r1(cx + math.cos(a) * rx * d)}" cy="{r1(cy + math.sin(a) * ry * d)}" r="{r1(rnd.uniform(5, 11) * s + 2)}" fill="{light}"></circle>')
    out.append(f'<g filter="url(#sb2)" opacity="0.2" style="mix-blend-mode: screen">{"".join(rim)}</g>')
    for i in range(30):   # repartidas por toda la copa, no solo en el borde
        a = rnd.uniform(0, 2 * math.pi); d = math.sqrt(rnd.random()) * 0.95
        px, py = cx + math.cos(a) * rx * d, cy + math.sin(a) * ry * d
        r = rnd.uniform(0.7, 1.7) * (0.6 + 0.6 * s)
        out.append(f'<g class="tw" style="animation-delay: -{rnd.uniform(0, 3.4):.1f}s"><circle cx="{r1(px)}" cy="{r1(py)}" r="{r1(r * 3.2)}" fill="{light}" opacity="0.3" filter="url(#sb1)"></circle><circle cx="{r1(px)}" cy="{r1(py)}" r="{r1(r)}" fill="#FFFFFF" opacity="0.9"></circle></g>')
    out.append('</g>')
    return ''.join(out)
