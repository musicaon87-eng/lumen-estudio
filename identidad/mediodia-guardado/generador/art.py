"""Pequeño motor de ilustración SVG (estilo pintado, mediodía)."""
import math, random

W, H = 860, 430

def r1(v): return f"{v:.1f}".rstrip('0').rstrip('.')

def hx(h): return [int(h[i:i+2], 16) for i in (1, 3, 5)]
def mix(a, b, t):
    A, B = hx(a), hx(b)
    return '#' + ''.join(f"{round(x + (y - x) * t):02x}" for x, y in zip(A, B))

def defs(sky_top, sky_bot, sun_glow="#FFF6D8"):
    return f'''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky_top}"></stop><stop offset="0.75" stop-color="{sky_bot}"></stop></linearGradient>
<radialGradient id="sunglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="{sun_glow}" stop-opacity="0.95"></stop><stop offset="0.35" stop-color="{sun_glow}" stop-opacity="0.35"></stop><stop offset="1" stop-color="{sun_glow}" stop-opacity="0"></stop></radialGradient>
<filter id="paint2" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="8" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap><feGaussianBlur in="d" stdDeviation="0.45"></feGaussianBlur></filter>
<filter id="paint" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter>
<filter id="rock" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.06" numOctaves="3" seed="9" result="n"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter>
<filter id="blur2"><feGaussianBlur stdDeviation="2"></feGaussianBlur></filter>
<filter id="blur6"><feGaussianBlur stdDeviation="6"></feGaussianBlur></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2"></feTurbulence><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0"></feColorMatrix></filter>
</defs>'''

def sky(sun=(640, 70), r=28):
    x, y = sun
    return (f'<rect width="{W}" height="{H}" fill="url(#sky)"></rect>'
            f'<circle cx="{x}" cy="{y}" r="{r*5}" fill="url(#sunglow)"></circle>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFF8E4"></circle>')

def cloud(x, y, s=1.0, seed=1, light="#FFFFFF", shade="#D9E6EA"):
    rnd = random.Random(seed)
    out = [f'<g transform="translate({r1(x)} {r1(y)}) scale({s})" opacity="0.95">',
           f'<ellipse cx="0" cy="14" rx="70" ry="12" fill="{shade}" filter="url(#blur2)"></ellipse>']
    for i in range(9):
        cx = rnd.uniform(-55, 55); cy = rnd.uniform(-14, 6) - (30 - abs(cx)) * 0.35
        rr = rnd.uniform(14, 26) * (1.2 - abs(cx) / 110)
        out.append(f'<circle cx="{r1(cx)}" cy="{r1(cy)}" r="{r1(rr)}" fill="{light}"></circle>')
    out.append(f'<ellipse cx="0" cy="8" rx="62" ry="9" fill="{shade}" opacity="0.6"></ellipse></g>')
    return ''.join(out)

def ridge(base, amp, n, seed, x0=-20, x1=W + 20, sharp=0.5):
    rnd = random.Random(seed)
    pts = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        y = base - amp * (0.35 + 0.65 * rnd.random()) * (1 if i % 2 else sharp)
        pts.append((x, y))
    return pts

def mountains(pts, top, bot, gid, snow=None, filt="rock", bottom=H):
    d = f"M{r1(pts[0][0])} {bottom} " + ' '.join(f"L{r1(x)} {r1(y)}" for x, y in pts) + f" L{r1(pts[-1][0])} {bottom} Z"
    s = (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"></stop><stop offset="1" stop-color="{bot}"></stop></linearGradient></defs>'
         f'<path d="{d}" fill="url(#{gid})" filter="url(#{filt})"></path>')
    if snow:
        for (x, y), (x2, y2) in zip(pts, pts[1:]):
            pass
        for i in range(1, len(pts) - 1, 2):
            x, y = pts[i]
            if y < snow:
                lx, ly = pts[i - 1]; rx, ry = pts[i + 1]
                t = 0.22
                s += (f'<path d="M{r1(x)} {r1(y)} L{r1(x + (rx - x) * t)} {r1(y + (ry - y) * t)} '
                      f'L{r1(x + (rx-x)*t*0.5)} {r1(y + (ry-y)*t*0.8)} L{r1(x)} {r1(y + (ly - y) * t * 0.9)} '
                      f'L{r1(x + (lx - x) * t)} {r1(y + (ly - y) * t)} Z" fill="#FBFDFC" opacity="0.92" filter="url(#rock)"></path>')
    return s

def haze(y, h, color, op=0.5):
    return (f'<defs><linearGradient id="hz{y}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{color}" stop-opacity="0"></stop>'
            f'<stop offset="1" stop-color="{color}" stop-opacity="{op}"></stop></linearGradient></defs><rect x="0" y="{y}" width="{W}" height="{h}" fill="url(#hz{y})"></rect>')

def lake(y, h, top, bot, refl_pts=None, refl_color="#6F8F7E"):
    s = (f'<defs><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"></stop><stop offset="1" stop-color="{bot}"></stop></linearGradient>'
         f'<clipPath id="lkc"><rect x="0" y="{y}" width="{W}" height="{h}"></rect></clipPath></defs>'
         f'<rect x="0" y="{y}" width="{W}" height="{h}" fill="url(#lk)"></rect>')
    if refl_pts:
        d = "M-20 0 " + ' '.join(f"L{r1(x)} {r1(y - yy)}" for x, yy in refl_pts) + f" L{W+20} 0 Z"
        s += f'<g clip-path="url(#lkc)"><path d="{d}" transform="translate(0 {y}) scale(1 0.45)" fill="{refl_color}" opacity="0.32" filter="url(#blur2)"></path></g>'
    rnd = random.Random(7)
    for i in range(40):
        x = rnd.uniform(0, W); yy = rnd.uniform(y + 4, y + h - 2); w = rnd.uniform(8, 34)
        s += f'<line x1="{r1(x)}" y1="{r1(yy)}" x2="{r1(x + w)}" y2="{r1(yy)}" stroke="#FFFFFF" stroke-width="{r1(rnd.uniform(0.8, 1.8))}" stroke-linecap="round" opacity="{r1(rnd.uniform(0.25, 0.6))}"></line>'
    return s

def meadow(d, top, bot, gid="mdw"):
    return (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"></stop><stop offset="1" stop-color="{bot}"></stop></linearGradient></defs>'
            f'<path d="{d}" fill="url(#{gid})"></path>')

def grass(x0, x1, y0, y1, n, greens, seed=3, hmin=6, hmax=16, wind=False):
    rnd = random.Random(seed); out = []
    if wind: return grass_wind(x0, x1, y0, y1, n, greens, seed, hmin, hmax)
    for i in range(n):
        x = rnd.uniform(x0, x1); y = rnd.uniform(y0, y1); h = rnd.uniform(hmin, hmax) * (0.6 + (y - y0) / max(1, y1 - y0) * 0.6)
        bend = rnd.uniform(-5, 5)
        out.append(f'<path d="M{r1(x)} {r1(y)} q{r1(bend*0.4)} {r1(-h*0.6)} {r1(bend)} {r1(-h)}" stroke="{rnd.choice(greens)}" stroke-width="{r1(rnd.uniform(0.9, 1.8))}" fill="none" stroke-linecap="round"></path>')
    return ''.join(out)

def flowers(x0, x1, y0, y1, n, colors, seed=5):
    rnd = random.Random(seed); out = []
    for i in range(n):
        x = rnd.uniform(x0, x1); y = rnd.uniform(y0, y1); c = rnd.choice(colors); s = rnd.uniform(1.6, 3.2)
        out.append(f'<g><circle cx="{r1(x-s)}" cy="{r1(y)}" r="{r1(s)}" fill="{c}"></circle><circle cx="{r1(x+s)}" cy="{r1(y)}" r="{r1(s)}" fill="{c}"></circle><circle cx="{r1(x)}" cy="{r1(y-s)}" r="{r1(s)}" fill="{c}"></circle><circle cx="{r1(x)}" cy="{r1(y+s)}" r="{r1(s)}" fill="{c}"></circle><circle cx="{r1(x)}" cy="{r1(y)}" r="{r1(s*0.7)}" fill="#F6D36B"></circle></g>')
    return ''.join(out)

def canopy(cx, cy, rx, ry, n, shade, mid, light, warm=None, seed=11, rmin=14, rmax=30):
    """Copa pintada: manchas superpuestas, sombra abajo-izquierda, luz arriba-derecha."""
    rnd = random.Random(seed); blobs = []
    for i in range(n):
        a = rnd.uniform(0, 2 * math.pi); d = math.sqrt(rnd.random())
        x = cx + math.cos(a) * rx * d; y = cy + math.sin(a) * ry * d
        r = rnd.uniform(rmin, rmax)
        light_k = ((x - cx) / rx * 0.5 - (y - cy) / ry * 0.8 + 1) / 2  # 0 sombra .. 1 luz
        blobs.append((light_k, x, y, r))
    blobs.sort()
    out = [f'<g filter="url(#paint)">', f'<ellipse cx="{r1(cx - rx*0.05)}" cy="{r1(cy + ry*0.12)}" rx="{r1(rx*1.02)}" ry="{r1(ry*0.95)}" fill="{shade}"></ellipse>']
    for k, x, y, r in blobs:
        if k < 0.4: c = mix(shade, mid, k / 0.4)
        elif k < 0.75: c = mix(mid, light, (k - 0.4) / 0.35)
        else: c = light
        if warm and rnd.random() < 0.12: c = mix(c, warm, 0.55)
        out.append(f'<circle cx="{r1(x)}" cy="{r1(y)}" r="{r1(r)}" fill="{c}"></circle>')
    for i in range(n // 3):  # toques de luz
        a = rnd.uniform(-2.4, -0.4); d = rnd.uniform(0.4, 0.95)
        x = cx + math.cos(a) * rx * d; y = cy + math.sin(a) * ry * d
        out.append(f'<circle cx="{r1(x)}" cy="{r1(y)}" r="{r1(rnd.uniform(5, 11))}" fill="{mix(light, "#FFF6D8", 0.35)}" opacity="0.85"></circle>')
    out.append('</g>')
    return ''.join(out)

def trunk(x, base, w, h, dark, light, branches=()):
    d = (f"M{r1(x - w*0.75)} {base} C{r1(x - w*0.45)} {r1(base - h*0.3)} {r1(x - w*0.42)} {r1(base - h*0.7)} {r1(x - w*0.25)} {r1(base - h)} "
         f"L{r1(x + w*0.25)} {r1(base - h)} C{r1(x + w*0.4)} {r1(base - h*0.7)} {r1(x + w*0.5)} {r1(base - h*0.3)} {r1(x + w*0.85)} {base} Z")
    s = (f'<defs><linearGradient id="tr{int(x)}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{dark}"></stop><stop offset="0.7" stop-color="{light}"></stop><stop offset="1" stop-color="{dark}"></stop></linearGradient></defs>'
         f'<path d="{d}" fill="url(#tr{int(x)})"></path>')
    for (bx, by, ex, ey, bw) in branches:
        s += f'<path d="M{bx} {by} Q{r1((bx+ex)/2)} {r1(min(by,ey)-12)} {ex} {ey}" stroke="{dark}" stroke-width="{bw}" fill="none" stroke-linecap="round"></path>'
    s += ''.join(f'<path d="M{r1(x - w*0.3 + i*w*0.2)} {r1(base - 6)} q2 {r1(-h*0.25)} -1 {r1(-h*0.5)}" stroke="{mix(dark,"#000000",0.25)}" stroke-width="1" fill="none" opacity="0.5"></path>' for i in range(4))
    return s

def shadow(cx, cy, rx, ry, op=0.22):
    return f'<ellipse cx="{r1(cx)}" cy="{r1(cy)}" rx="{r1(rx)}" ry="{r1(ry)}" fill="#1E3B34" opacity="{op}" filter="url(#blur6)"></ellipse>'

def pine(x, base, h, dark, light, seed=1):
    rnd = random.Random(seed); out = [f'<g filter="url(#paint)">', f'<rect x="{r1(x-2)}" y="{r1(base-h*0.18)}" width="4" height="{r1(h*0.18)}" fill="#5A4436"></rect>']
    tiers = 5
    for i in range(tiers):
        t = i / tiers; w = h * (0.42 - t * 0.3); y = base - h * 0.12 - h * t * 0.85
        out.append(f'<path d="M{r1(x - w)} {r1(y)} L{r1(x)} {r1(y - h*0.36)} L{r1(x + w)} {r1(y)} Q{r1(x)} {r1(y+5)} {r1(x - w)} {r1(y)} Z" fill="{dark}"></path>')
        out.append(f'<path d="M{r1(x)} {r1(y - h*0.36)} L{r1(x + w)} {r1(y)} Q{r1(x + w*0.5)} {r1(y+3)} {r1(x + w*0.1)} {r1(y+1)} Z" fill="{light}" opacity="0.85"></path>')
    out.append('</g>'); return ''.join(out)

def cabin(x, y, w=92, h=58, wall="#E2A866", wall2="#C98E52", roof="#C8643B", roof2="#9E4A2B", win="#F8E7B8", wood="#6E4A34"):
    return f'''<g>{shadow(x + w/2, y + h + 4, w*0.75, 7, 0.3)}
<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{wall}"></rect><rect x="{x + w*0.72}" y="{y}" width="{w*0.28}" height="{h}" fill="{wall2}"></rect>
{''.join(f'<line x1="{x}" y1="{y + 8 + i*9}" x2="{x+w}" y2="{y + 8 + i*9}" stroke="{wall2}" stroke-width="1" opacity="0.6"></line>' for i in range(int(h/9)))}
<polygon points="{x-10},{y+2} {x + w/2},{y - h*0.62} {x + w + 10},{y+2}" fill="{roof}"></polygon><polygon points="{x + w/2},{y - h*0.62} {x + w + 10},{y+2} {x + w/2 + 6},{y + 2}" fill="{roof2}"></polygon>
<rect x="{x + w*0.72}" y="{y - h*0.62}" width="9" height="{h*0.4}" fill="{roof2}"></rect>
<circle cx="{x + w*0.76}" cy="{y - h*0.75}" r="5" fill="#FFFFFF" opacity="0.6"></circle><circle cx="{x + w*0.8}" cy="{y - h*0.95}" r="7" fill="#FFFFFF" opacity="0.45"></circle><circle cx="{x + w*0.86}" cy="{y - h*1.2}" r="9" fill="#FFFFFF" opacity="0.3"></circle>
<rect x="{x + 10}" y="{y + 14}" width="17" height="15" rx="2" fill="{win}" stroke="{wood}" stroke-width="2"></rect><line x1="{x+18.5}" y1="{y+14}" x2="{x+18.5}" y2="{y+29}" stroke="{wood}" stroke-width="1.5"></line>
<rect x="{x + w - 30}" y="{y + 14}" width="17" height="15" rx="2" fill="{win}" stroke="{wood}" stroke-width="2"></rect>
<path d="M{x + w*0.4} {y+h} V{y + h - 24} a8 8 0 0 1 16 0 V{y+h} Z" fill="{wood}"></path>
<rect x="{x - 8}" y="{y + h - 2}" width="{w + 16}" height="4" fill="{wood}" opacity="0.6"></rect></g>'''

def stones(pts, c="#B9B3A4", c2="#8E8878"):
    return ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*0.42:.1f}" fill="{c}"></ellipse><ellipse cx="{x}" cy="{y + rx*0.15:.1f}" rx="{rx*0.9:.1f}" ry="{rx*0.25:.1f}" fill="{c2}" opacity="0.5"></ellipse>' for x, y, rx in pts)

def mushroom(x, y, s=1.0):
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-2" y="-8" width="4" height="9" rx="2" fill="#F3E6CF"></rect><path d="M-9 -7 Q0 -19 9 -7 Z" fill="#C94F42"></path><circle cx="-3" cy="-11" r="1.4" fill="#FFF"></circle><circle cx="3" cy="-12" r="1.1" fill="#FFF"></circle></g>'

def lantern(x, y, l=22, c="#F6D58A"):
    return f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y + l}" stroke="#5A4436" stroke-width="1.2"></line><rect x="{x-6}" y="{y + l}" width="12" height="16" rx="4" fill="{c}" stroke="#7A5A3C" stroke-width="1.4"></rect><rect x="{x-7}" y="{y + l - 2}" width="14" height="3" rx="1" fill="#7A5A3C"></rect>'

def birds(pts, c="#2E3A36"):
    return ''.join(f'<path d="M{x} {y} q{s*4} {-s*4} {s*8} 0 q{s*4} {-s*4} {s*8} 0" stroke="{c}" stroke-width="1.3" fill="none" opacity="0.6"></path>' for x, y, s in pts)

def bridge(x, y, w=120, c="#8A5A3C", c2="#6E4A34"):
    return (f'<path d="M{x} {y} Q{x + w/2} {y - 34} {x + w} {y}" stroke="{c}" stroke-width="6" fill="none"></path>'
            f'<path d="M{x} {y - 14} Q{x + w/2} {y - 46} {x + w} {y - 14}" stroke="{c2}" stroke-width="3" fill="none"></path>'
            + ''.join(f'<line x1="{x + w*i/8:.1f}" y1="{y - 14 - 32*math.sin(math.pi*i/8)*0.98:.1f}" x2="{x + w*i/8:.1f}" y2="{y - 32*math.sin(math.pi*i/8)*0.98 + 2:.1f}" stroke="{c2}" stroke-width="2"></line>' for i in range(1, 8)))

def grain():
    return f'<rect width="{W}" height="{H}" filter="url(#grain)" opacity="1"></rect>'

def willow(x, base, h, dark, mid, light, seed=5):
    rnd = random.Random(seed)
    s = trunk(x, base, 34, h * 0.75, "#4E3628", "#86644A", branches=[(x - 6, base - h*0.6, x - 70, base - h*0.82, 6), (x + 6, base - h*0.62, x + 76, base - h*0.8, 6)])
    s += canopy(x, base - h * 0.85, 120, 52, 60, dark, mid, light, None, seed=seed, rmin=12, rmax=24)
    out = ['<g filter="url(#paint)">']
    for i in range(70):
        sx = x + rnd.uniform(-125, 125); sy = base - h * 0.85 + rnd.uniform(-10, 40); L = rnd.uniform(50, 120)
        c = rnd.choice([dark, mid, mid, light])
        out.append(f'<path d="M{r1(sx)} {r1(sy)} q{r1(rnd.uniform(-8,8))} {r1(L*0.5)} {r1(rnd.uniform(-6,6))} {r1(L)}" stroke="{c}" stroke-width="{r1(rnd.uniform(2,4))}" fill="none" stroke-linecap="round" opacity="0.9"></path>')
    out.append('</g>')
    return s + ''.join(out)

def observatory(x, y, c="#E9E2D2", c2="#B9B09C", dome="#CFC8B8"):
    return f'''<g><rect x="{x}" y="{y}" width="40" height="34" fill="{c}"></rect><rect x="{x+28}" y="{y}" width="12" height="34" fill="{c2}"></rect><path d="M{x-3} {y+1} A23 23 0 0 1 {x+43} {y+1} Z" fill="{dome}"></path><rect x="{x+16}" y="{y-20}" width="6" height="16" fill="{c2}" transform="rotate(-25 {x+19} {y-12})"></rect><rect x="{x+44}" y="{y+12}" width="34" height="22" fill="{c}"></rect><polygon points="{x+41},{y+13} {x+61},{y} {x+81},{y+13}" fill="{c2}"></polygon></g>'''

def swing(x, y, l=80, c="#6E4A34"):
    return f'<line x1="{x-12}" y1="{y}" x2="{x-12}" y2="{y+l}" stroke="{c}" stroke-width="1.6"></line><line x1="{x+12}" y1="{y}" x2="{x+12}" y2="{y+l}" stroke="{c}" stroke-width="1.6"></line><rect x="{x-17}" y="{y+l}" width="34" height="5" rx="2" fill="#8A5A3C"></rect>'

def boat(x, y, c="#C8643B", c2="#8E4630"):
    return f'<path d="M{x-30} {y} Q{x} {y+16} {x+30} {y} Z" fill="{c}"></path><path d="M{x-30} {y} L{x+30} {y}" stroke="{c2}" stroke-width="2.5"></path><line x1="{x-6}" y1="{y+2}" x2="{x-28}" y2="{y+14}" stroke="#7A5A48" stroke-width="2"></line><ellipse cx="{x}" cy="{y+14}" rx="40" ry="3" fill="#FFFFFF" opacity="0.35"></ellipse>'

def bunny(x, y, s=1.0, scarf="#E8665A"):
    return f'''<g transform="translate({x} {y}) scale({s})">{shadow(0, 2, 14, 3, 0.3)}<ellipse cx="0" cy="-12" rx="11" ry="13" fill="#FBFBF7"></ellipse><ellipse cx="4" cy="-10" rx="6" ry="9" fill="#E9ECE6"></ellipse><circle cx="0" cy="-28" r="9" fill="#FBFBF7"></circle><ellipse cx="-4" cy="-44" rx="3" ry="10" fill="#FBFBF7"></ellipse><ellipse cx="4" cy="-45" rx="3" ry="11" fill="#FBFBF7"></ellipse><ellipse cx="4" cy="-45" rx="1.4" ry="7" fill="#F3C6C0"></ellipse><circle cx="3" cy="-29" r="1.3" fill="#233B36"></circle><circle cx="6" cy="-26" r="1.6" fill="#F3B6A6"></circle><path d="M-9 -20 Q0 -16 9 -20 L9 -16 Q0 -12 -9 -16 Z" fill="{scarf}"></path><line x1="8" y1="-14" x2="58" y2="-48" stroke="#7A5A48" stroke-width="2"></line><line x1="58" y1="-48" x2="66" y2="18" stroke="#233B36" stroke-width="0.7" opacity="0.6"></line><circle cx="66" cy="18" r="3" fill="{scarf}"></circle></g>'''

# ---------- Ronda 3: más realismo ----------
def peaks(base, amp, n, seed, x0=-30, x1=W + 30, rough=0.25):
    """Cresta con picos y sub-picos (para sombrear caras)."""
    rnd = random.Random(seed); pts = []
    xs = [x0 + (x1 - x0) * i / n for i in range(n + 1)]
    for i, x in enumerate(xs):
        if i % 2: y = base - amp * (0.55 + 0.45 * rnd.random())
        else: y = base - amp * (0.12 + 0.25 * rnd.random())
        pts.append((x + rnd.uniform(-8, 8), y))
    out = []
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        out.append((xa, ya))
        for k in range(1, 7):
            t = k / 7
            out.append((xa + (xb - xa) * t + rnd.uniform(-3, 3), ya + (yb - ya) * t + rnd.uniform(-1, 1) * amp * 0.07 + (rnd.uniform(-1, 1) * 3)))
    out.append(pts[-1])
    return out, pts

def mountains2(detail, main, lit, shade, gid, snow_line=None, snow="#FBFDFC", snow_sh="#C9DCE6", bottom=H, haze_col=None):
    d = f"M{r1(detail[0][0])} {bottom} " + ' '.join(f"L{r1(x)} {r1(y)}" for x, y in detail) + f" L{r1(detail[-1][0])} {bottom} Z"
    s = (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{lit}"></stop><stop offset="1" stop-color="{mix(lit, shade, 0.35)}"></stop></linearGradient>'
         f'<clipPath id="{gid}c"><path d="{d}"></path></clipPath></defs><path d="{d}" fill="url(#{gid})" filter="url(#rock)"></path><g clip-path="url(#{gid}c)">')
    # caras en sombra: del pico hacia la izquierda (luz desde arriba a la derecha)
    for i in range(1, len(main) - 1, 2):
        px, py = main[i]; lx, ly = main[i - 1]
        s += f'<path d="M{r1(px)} {r1(py)} L{r1(lx)} {r1(ly)} L{r1(lx + (px-lx)*0.2)} {bottom} L{r1(px + 6)} {bottom} Z" fill="{shade}" opacity="0.55" filter="url(#rock)"></path>'
        # vetas
        rnd = random.Random(int(px))
        rx2, ry2 = main[i + 1]
        for k in range(9):
            t = rnd.uniform(0.1, 0.8); x1_ = px + (rx2 - px) * t * 0.7; y1_ = py + (ry2 - py) * t * 0.7
            s += f'<path d="M{r1(x1_)} {r1(y1_)} l{r1(rnd.uniform(-2,4))} {r1(rnd.uniform(10,26))}" stroke="#FFFFFF" stroke-width="0.9" opacity="0.22"></path>'
        for k in range(12):
            t = rnd.uniform(0.15, 0.85); x0 = px + (lx - px) * t * 0.6; y0 = py + (ly - py) * t * 0.6
            s += f'<path d="M{r1(x0)} {r1(y0)} l{r1(rnd.uniform(-6,2))} {r1(rnd.uniform(14,34))}" stroke="{mix(shade,"#000000",0.15)}" stroke-width="1.2" opacity="0.35"></path>'
        if snow_line and py < snow_line:
            rx, ry = main[i + 1]; dh = (snow_line - py)
            sx_l = px + (lx - px) * min(0.9, dh / max(1, ly - py)) * 0.5
            sx_r = px + (rx - px) * min(0.9, dh / max(1, ry - py)) * 0.5
            yb = py + dh * 0.55
            s += (f'<path d="M{r1(px)} {r1(py)} L{r1(sx_r)} {r1(yb)} L{r1(px + (sx_r-px)*0.55)} {r1(yb - 6)} L{r1(px + (sx_r-px)*0.3)} {r1(yb + 4)} L{r1(px)} {r1(yb - 3)} Z" fill="{snow}" filter="url(#rock)"></path>'
                  f'<path d="M{r1(px)} {r1(py)} L{r1(px)} {r1(yb - 3)} L{r1(px - (px-sx_l)*0.4)} {r1(yb + 5)} L{r1(sx_l)} {r1(yb)} Z" fill="{snow_sh}" filter="url(#rock)"></path>')
    s += '</g>'
    # línea de cresta iluminada
    s += '<path d="' + 'M' + ' L'.join(f"{r1(x)} {r1(y)}" for x, y in detail) + f'" stroke="{mix(lit, "#FFFFFF", 0.45)}" stroke-width="1.1" fill="none" opacity="0.55" filter="url(#rock)"></path>'
    if haze_col:
        s += haze(int(min(y for _, y in detail)), int(bottom - min(y for _, y in detail)), haze_col, 0.35)
    return s

def forest_band(y0, y1, x0, x1, n, dark, light, seed=1, hmin=10, hmax=22):
    rnd = random.Random(seed); items = []
    for i in range(n):
        x = rnd.uniform(x0, x1); y = rnd.uniform(y0, y1); h = rnd.uniform(hmin, hmax) * (0.7 + (y - y0) / max(1, y1 - y0) * 0.6)
        items.append((y, x, h))
    items.sort()
    out = ['<g filter="url(#paint)">']
    for y, x, h in items:
        w = h * 0.32
        out.append(f'<path d="M{r1(x - w)} {r1(y)} L{r1(x)} {r1(y - h)} L{r1(x + w)} {r1(y)} Z" fill="{dark}"></path><path d="M{r1(x)} {r1(y - h)} L{r1(x + w)} {r1(y)} L{r1(x + w*0.2)} {r1(y)} Z" fill="{light}" opacity="0.7"></path>')
    out.append('</g>')
    return ''.join(out)

def rays(x, y, n=6, c="#FFF6D8", op=0.16, seed=2):
    rnd = random.Random(seed); out = [f'<g filter="url(#blur6)" opacity="{op}">']
    for i in range(n):
        a = math.radians(95 + rnd.uniform(-35, 35)); L = rnd.uniform(260, 420); w = rnd.uniform(14, 30)
        ex, ey = x + math.cos(a) * L, y + math.sin(a) * L
        nx, ny = -math.sin(a) * w, math.cos(a) * w
        out.append(f'<path d="M{r1(x)} {r1(y)} L{r1(ex + nx)} {r1(ey + ny)} L{r1(ex - nx)} {r1(ey - ny)} Z" fill="{c}"></path>')
    out.append('</g>'); return ''.join(out)

def tree2(x, base, scale, seed=7, warm="#D9A74A"):
    """Árbol más realista: tronco con corteza y raíces, ramas, copa en varias masas, luz moteada."""
    s = scale; rnd = random.Random(seed)
    out = [shadow(x + 10 * s, base - 2, 190 * s, 14 * s, 0.38)]
    # sombra moteada en el piso
    for i in range(18):
        out.append(f'<ellipse cx="{r1(x + rnd.uniform(-160, 180) * s)}" cy="{r1(base - 2 + rnd.uniform(-6, 6) * s)}" rx="{r1(rnd.uniform(8, 20) * s)}" ry="{r1(rnd.uniform(2, 4) * s)}" fill="#1E3B34" opacity="0.18"></ellipse>')
    tw = 58 * s; th = 250 * s
    out.append(f'<defs><linearGradient id="bk{seed}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B2A20"></stop><stop offset="0.55" stop-color="#7D5B42"></stop><stop offset="0.8" stop-color="#9A7656"></stop><stop offset="1" stop-color="#4A3427"></stop></linearGradient></defs>')
    # raíces
    out.append(f'<path d="M{r1(x - tw*1.6)} {base} C{r1(x - tw*0.9)} {r1(base - 6*s)} {r1(x - tw*0.7)} {r1(base - 26*s)} {r1(x - tw*0.45)} {r1(base - 60*s)} L{r1(x + tw*0.45)} {r1(base - 60*s)} C{r1(x + tw*0.7)} {r1(base - 24*s)} {r1(x + tw*1.0)} {r1(base - 6*s)} {r1(x + tw*1.7)} {base} Z" fill="url(#bk{seed})"></path>')
    out.append(f'<path d="M{r1(x - tw*0.48)} {r1(base - 40*s)} C{r1(x - tw*0.42)} {r1(base - th*0.5)} {r1(x - tw*0.36)} {r1(base - th*0.8)} {r1(x - tw*0.22)} {r1(base - th)} L{r1(x + tw*0.24)} {r1(base - th)} C{r1(x + tw*0.36)} {r1(base - th*0.8)} {r1(x + tw*0.44)} {r1(base - th*0.5)} {r1(x + tw*0.5)} {r1(base - 40*s)} Z" fill="url(#bk{seed})"></path>')
    for i in range(14):  # corteza
        bx = x + rnd.uniform(-tw * 0.38, tw * 0.38); by = base - rnd.uniform(30, th * 0.9)
        out.append(f'<path d="M{r1(bx)} {r1(by)} q{r1(rnd.uniform(-2,2))} {r1(-rnd.uniform(10,26)*s)} {r1(rnd.uniform(-3,3))} {r1(-rnd.uniform(22,46)*s)}" stroke="#2E2018" stroke-width="{r1(rnd.uniform(0.8,1.8))}" fill="none" opacity="0.45"></path>')
    out.append(f'<ellipse cx="{r1(x + tw*0.05)}" cy="{r1(base - th*0.55)}" rx="{r1(5*s)}" ry="{r1(8*s)}" fill="#2E2018" opacity="0.5"></ellipse>')
    # ramas y copa: se mecen con el viento (pivote en lo alto del tronco)
    out.append(f'<g class="sway" style="transform-origin: {r1(x)}px {r1(base - th*0.75)}px">')
    for (dx1, dy1, dx2, dy2, w) in [(-10, -0.78, -120, -1.02, 11), (12, -0.82, 130, -1.05, 10), (-4, -0.9, -40, -1.2, 8), (6, -0.92, 60, -1.22, 8), (-14, -0.7, -170, -0.82, 7), (14, -0.74, 175, -0.86, 7)]:
        x1, y1 = x + dx1 * s, base + dy1 * th; x2, y2 = x + dx2 * s, base + dy2 * th
        out.append(f'<path d="M{r1(x1)} {r1(y1)} Q{r1((x1 + x2) / 2)} {r1(min(y1, y2) - 14 * s)} {r1(x2)} {r1(y2)}" stroke="#4A3427" stroke-width="{r1(w * s)}" fill="none" stroke-linecap="round"></path>')
    # copa: varias masas, de atrás (sombra) hacia adelante (luz)
    cy = base - th * 1.12
    masses = [(-150, 30, 95, 70, "#24412F", "#3F6B47", "#78A160"), (150, 25, 100, 72, "#24412F", "#3F6B47", "#78A160"),
              (-70, -40, 115, 80, "#2B4A36", "#4E7B52", "#91B86C"), (80, -48, 120, 82, "#2B4A36", "#4E7B52", "#96BC70"),
              (0, -95, 110, 70, "#2F5139", "#56855A", "#A6C77D"), (-10, 20, 120, 60, "#2B4A36", "#4E7B52", "#8CB46A")]
    for i, (dx, dy, rx, ry, a, b, c) in enumerate(masses):
        out.append(canopy2(x + dx * s, cy + dy * s, rx * s, ry * s, int(62 * s + 20), a, b, c, warm, seed=seed * 10 + i, rmin=9 * s + 4, rmax=22 * s + 6))
    # hojitas sueltas para textura
    out.append('<g filter="url(#paint)">')
    for i in range(160):
        a = rnd.uniform(0, 2 * math.pi); d = math.sqrt(rnd.random())
        lx = x + math.cos(a) * 230 * s * d; ly = cy - 10 * s + math.sin(a) * 140 * s * d
        k = ((lx - x) / (230 * s) * 0.4 - (ly - cy) / (140 * s) * 0.8 + 1) / 2
        col = mix("#2F5139", "#B5D08A", max(0, min(1, k)))
        out.append(f'<ellipse cx="{r1(lx)}" cy="{r1(ly)}" rx="{r1(rnd.uniform(2.5, 5) * s + 1)}" ry="{r1(rnd.uniform(1.4, 2.6) * s + 0.6)}" fill="{col}" transform="rotate({int(rnd.uniform(0, 180))} {r1(lx)} {r1(ly)})"></ellipse>')
    out.append('</g>')
    # luz de borde del sol (arriba a la derecha) y hojas que titilan
    out.append(f'<g class="flutter" opacity="0.85">')
    for i in range(14):
        a2 = rnd.uniform(-1.9, -0.2); d2 = rnd.uniform(0.75, 1.0)
        lx = x + math.cos(a2) * 225 * s * d2; ly = cy - 10 * s + math.sin(a2) * 140 * s * d2
        out.append(f'<circle cx="{r1(lx)}" cy="{r1(ly)}" r="{r1(rnd.uniform(2, 4.5) * s + 1)}" fill="#D9E8A6" opacity="0.7"></circle>')
    out.append('</g></g>')
    return ''.join(out)

def lake2(y, h, top, bot, refl_svg="", seed=7):
    s = (f'<defs><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"></stop><stop offset="1" stop-color="{bot}"></stop></linearGradient>'
         f'<clipPath id="lkc"><rect x="0" y="{y}" width="{W}" height="{h}"></rect></clipPath></defs>'
         f'<rect x="0" y="{y}" width="{W}" height="{h}" fill="url(#lk)"></rect>')
    if refl_svg:
        s += f'<g clip-path="url(#lkc)"><g transform="translate(0 {2*y}) scale(1 -1)" opacity="0.38" filter="url(#blur2)">{refl_svg}</g></g>'
    rnd = random.Random(seed)
    for i in range(70):
        x = rnd.uniform(0, W); yy = rnd.uniform(y + 3, y + h - 2); w = rnd.uniform(6, 40) * (0.5 + (yy - y) / h)
        s += f'<line x1="{r1(x)}" y1="{r1(yy)}" x2="{r1(x + w)}" y2="{r1(yy)}" stroke="#FFFFFF" stroke-width="{r1(rnd.uniform(0.6, 1.6))}" stroke-linecap="round" opacity="{r1(rnd.uniform(0.2, 0.55))}"></line>'
    s += f'<rect x="0" y="{y}" width="{W}" height="2" fill="#FFFFFF" opacity="0.35"></rect>'
    return s

def grass_layer(d, top, bot, gid, blades, greens, box, seed):
    x0, x1, y0, y1 = box
    return meadow(d, top, bot, gid) + grass(x0, x1, y0, y1, blades, greens, seed=seed, hmin=5, hmax=14)

def grass_wind(x0, x1, y0, y1, n, greens, seed=3, hmin=6, hmax=16):
    """Pasto en 3 grupos con fases distintas para que la onda del viento no sea uniforme."""
    rnd = random.Random(seed); groups = [[], [], []]
    for i in range(n):
        x = rnd.uniform(x0, x1); y = rnd.uniform(y0, y1); h = rnd.uniform(hmin, hmax) * (0.6 + (y - y0) / max(1, y1 - y0) * 0.6)
        bend = rnd.uniform(-5, 5)
        groups[int(x / 120) % 3].append(f'<path d="M{r1(x)} {r1(y)} q{r1(bend*0.4)} {r1(-h*0.6)} {r1(bend)} {r1(-h)}" stroke="{rnd.choice(greens)}" stroke-width="{r1(rnd.uniform(0.9, 1.8))}" fill="none" stroke-linecap="round"></path>')
    return ''.join(f'<g class="gw gw{k}">' + ''.join(g) + '</g>' for k, g in enumerate(groups))

def blob(cx, cy, r, rnd, pts=13):
    """Mancha orgánica (borde irregular suavizado), no un círculo."""
    ps = []
    for i in range(pts):
        ang = 2 * math.pi * i / pts + rnd.uniform(-0.12, 0.12)
        rr = r * rnd.uniform(0.72, 1.18)
        ps.append((cx + math.cos(ang) * rr, cy + math.sin(ang) * rr * 0.86))
    d = ""
    for i in range(pts):
        x0, y0 = ps[i]; x1, y1 = ps[(i + 1) % pts]
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2
        d += (f"M{r1(mx)} {r1(my)}" if i == 0 else "") + f" Q{r1(x1)} {r1(y1)} {r1((x1 + ps[(i+2)%pts][0]) / 2)} {r1((y1 + ps[(i+2)%pts][1]) / 2)}"
    return d + " Z"

def canopy2(cx, cy, rx, ry, n, shade, mid, light, warm=None, seed=11, rmin=14, rmax=30):
    rnd = random.Random(seed); blobs = []
    for i in range(int(n * 1.5)):
        a = rnd.uniform(0, 2 * math.pi); d = math.sqrt(rnd.random())
        x = cx + math.cos(a) * rx * d; y = cy + math.sin(a) * ry * d
        r = rnd.uniform(rmin, rmax) * 0.8
        k = ((x - cx) / rx * 0.45 - (y - cy) / ry * 0.85 + 1) / 2 + rnd.uniform(-0.08, 0.08)
        blobs.append((k, x, y, r))
    blobs.sort()
    out = ['<g filter="url(#paint2)">', f'<path d="{blob(cx, cy + ry*0.1, max(rx, ry)*0.95, rnd, 18)}" transform="translate(0 0) scale(1 1)" fill="{shade}"></path>']
    for k, x, y, r in blobs:
        k = max(0, min(1, k))
        c = mix(shade, mid, k / 0.45) if k < 0.45 else mix(mid, light, (k - 0.45) / 0.55)
        if warm and rnd.random() < 0.05: c = mix(c, warm, 0.3)
        out.append(f'<path d="{blob(x, y, r, rnd)}" fill="{c}"></path>')
        # hojitas que rompen el borde
        for j in range(3):
            aa = rnd.uniform(0, 2 * math.pi); lx = x + math.cos(aa) * r * 1.05; ly = y + math.sin(aa) * r * 0.9
            out.append(f'<ellipse cx="{r1(lx)}" cy="{r1(ly)}" rx="{r1(rnd.uniform(2.2, 4.2))}" ry="{r1(rnd.uniform(1.2, 2.2))}" fill="{c}" transform="rotate({int(rnd.uniform(0,180))} {r1(lx)} {r1(ly)})"></ellipse>')
    for i in range(n // 5):  # toques de luz pequeños, no círculos grandes
        a = rnd.uniform(-2.5, -0.3); d = rnd.uniform(0.35, 0.95)
        x = cx + math.cos(a) * rx * d; y = cy + math.sin(a) * ry * d
        out.append(f'<path d="{blob(x, y, rnd.uniform(3, 7), rnd, 9)}" fill="{mix(light, "#F4F7C8", 0.3)}" opacity="0.55"></path>')
    out.append('</g>')
    return ''.join(out)

# ---------- Ronda 4b: montañas naturales, nubes orgánicas, texturas ----------
def ridge_fbm(base, amp, seed, peaks_n=5, x0=-40, x1=W + 40, n=160, rough=0.18):
    rnd = random.Random(seed)
    cs = [(rnd.uniform(x0, x1), rnd.uniform(0.55, 1.0) * amp, rnd.uniform(60, 150)) for _ in range(peaks_n)]
    # ruido fractal 1D por suma de senos
    comps = [(rnd.uniform(0, 6.28), 2 ** k * rnd.uniform(0.8, 1.2), amp * rough / (1.6 ** k)) for k in range(1, 8)]
    pts = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        env = max(h * math.exp(-((x - c) / w) ** 2 * 1.3) for c, h, w in cs)
        nz = sum(a * math.sin(x / 140 * f + ph) for ph, f, a in comps)
        pts.append((x, base - env - nz - amp * 0.12))
    return pts

def mountains3(pts, lit, shade, gid, snow_line=None, bottom=H, blur=None):
    d = f"M{r1(pts[0][0])} {bottom} " + ' '.join(f"L{r1(x)} {r1(y)}" for x, y in pts) + f" L{r1(pts[-1][0])} {bottom} Z"
    s = (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{lit}"></stop><stop offset="1" stop-color="{mix(lit, shade, 0.45)}"></stop></linearGradient>'
         f'<linearGradient id="{gid}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{shade}" stop-opacity="0.75"></stop><stop offset="1" stop-color="{shade}" stop-opacity="0"></stop></linearGradient>'
         f'<clipPath id="{gid}c"><path d="{d}"></path></clipPath></defs>')
    g = f'<g{" filter=\"url(#" + blur + ")\"" if blur else ""}><path d="{d}" fill="url(#{gid})"></path><g clip-path="url(#{gid}c)">'
    # sombra por ladera: segmentos que suben hacia la derecha miran a la izquierda (lejos del sol)
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        slope = (ya - yb) / max(0.1, xb - xa)
        if slope > 0.15:
            depth = 60 + slope * 70
            op = min(0.95, 0.35 + slope * 0.4)
            g += f'<path d="M{r1(xa)} {r1(ya)} L{r1(xb)} {r1(yb)} L{r1(xb + 6)} {r1(yb + depth)} L{r1(xa + 6)} {r1(ya + depth)} Z" fill="url(#{gid}s)" opacity="{r1(op)}"></path>'
    rnd = random.Random(len(pts))
    for i in range(0, len(pts), 3):  # vetas siguiendo la pendiente
        x, y = pts[i]
        g += f'<path d="M{r1(x)} {r1(y + 4)} q{r1(rnd.uniform(-6, 6))} {r1(rnd.uniform(10, 20))} {r1(rnd.uniform(-10, 10))} {r1(rnd.uniform(24, 46))}" stroke="{mix(shade, "#000000", 0.1)}" stroke-width="{r1(rnd.uniform(0.6, 1.4))}" fill="none" opacity="0.28"></path>'
    if snow_line:
        for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
            if ya < snow_line and yb < snow_line:
                dep = (snow_line - min(ya, yb)) * rnd.uniform(0.35, 0.7)
                slope = (ya - yb) / max(0.1, xb - xa)
                col = "#C8DAE6" if slope > 0.1 else "#FAFCFB"
                g += f'<path d="M{r1(xa)} {r1(ya)} L{r1(xb)} {r1(yb)} L{r1(xb + rnd.uniform(-3,3))} {r1(yb + dep * rnd.uniform(0.5, 1))} L{r1(xa)} {r1(ya + dep * rnd.uniform(0.3, 0.9))} Z" fill="{col}" opacity="0.95"></path>'
    g += '</g>'
    g += '<path d="M' + ' L'.join(f"{r1(x)} {r1(y)}" for x, y in pts) + f'" stroke="{mix(lit, "#FFFFFF", 0.5)}" stroke-width="0.9" fill="none" opacity="0.5"></path></g>'
    return s + g

def cloud2(x, y, s=1.0, seed=1):
    rnd = random.Random(seed)
    out = [f'<g transform="translate({r1(x)} {r1(y)}) scale({s})" filter="url(#cloudsoft)">']
    out.append(f'<path d="{blob(0, 10, 58, rnd, 16)}" fill="#C9D9E2" transform="scale(1.4 0.45)"></path>')
    for i in range(14):
        cx = rnd.gauss(0, 34); cy = -abs(rnd.gauss(0, 12)) - (40 - min(40, abs(cx))) * 0.35
        out.append(f'<path d="{blob(cx, cy, rnd.uniform(12, 24) * (1.15 - abs(cx) / 120), rnd, 11)}" fill="{mix("#E9F1F5", "#FFFFFF", rnd.uniform(0.3, 1))}"></path>')
    out.append(f'<path d="{blob(0, 6, 46, rnd, 14)}" fill="#D7E4EB" opacity="0.7" transform="scale(1.3 0.3) translate(0 20)"></path>')
    out.append('</g>')
    return ''.join(out)

def wisps(items):
    return ''.join(f'<path d="M{r1(x)} {r1(y)} q{r1(L*0.3)} {r1(-6*s)} {r1(L*0.6)} 0 t{r1(L*0.4)} {r1(-3*s)}" stroke="#FFFFFF" stroke-width="{r1(5*s)}" fill="none" stroke-linecap="round" opacity="0.55" filter="url(#blur2)"></path>' for x, y, L, s in items)

def meadow_mottle(y0, y1, n, seed, cols):
    rnd = random.Random(seed)
    return '<g filter="url(#blur6)" opacity="0.5">' + ''.join(f'<ellipse cx="{r1(rnd.uniform(0, W))}" cy="{r1(rnd.uniform(y0, y1))}" rx="{r1(rnd.uniform(30, 90))}" ry="{r1(rnd.uniform(6, 14))}" fill="{rnd.choice(cols)}"></ellipse>' for _ in range(n)) + '</g>'

def watercolor():
    return (f'<filter id="wc" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="12"></feTurbulence>'
            f'<feColorMatrix values="0 0 0 0 0.98  0 0 0 0 0.97  0 0 0 0 0.9  0 0 0 0.10 -0.02"></feColorMatrix></filter><rect width="{W}" height="{H}" filter="url(#wc)"></rect>')

def cloud3(x, y, w, h, seed, sun=(600, 58), alpha=1.0):
    """Cúmulo natural: muchas masas pequeñas, cima iluminada, panza gris azulada, base casi plana."""
    rnd = random.Random(seed); gid = f"cg{seed}"; cid = f"cc{seed}"
    s = (f'<defs><linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="0" y1="{r1(y - h)}" x2="0" y2="{r1(y + h*0.15)}">'
         f'<stop offset="0" stop-color="#FFFFFF"></stop><stop offset="0.55" stop-color="#F3F7FA"></stop><stop offset="0.85" stop-color="#C9D8E6"></stop><stop offset="1" stop-color="#A9BCD3"></stop></linearGradient>'
         f'<clipPath id="{cid}"><rect x="{r1(x - w)}" y="{r1(y - h*1.6)}" width="{r1(w*2)}" height="{r1(h*1.6 + h*0.12)}"></rect></clipPath></defs>')
    blobs = []
    for i in range(int(26 + w / 6)):
        bx = rnd.gauss(0, w * 0.38); edge = 1 - min(1, abs(bx) / w)
        by = -rnd.uniform(0, h) * (0.35 + edge * 0.75)
        br = rnd.uniform(0.18, 0.34) * h * (0.6 + edge * 0.7)
        blobs.append((x + bx, y + by, br))
    out = [s, f'<g filter="url(#cloudsoft)" opacity="{alpha}"><g clip-path="url(#{cid})">']
    for bx, by, br in sorted(blobs, key=lambda b: -b[1]):
        out.append(f'<path d="{blob(bx, by, br, rnd, 10)}" fill="url(#{gid})"></path>')
    # luz del sol en el borde superior (hacia el sol)
    dx = 1 if sun[0] > x else -1
    for bx, by, br in sorted(blobs, key=lambda b: b[1])[:10]:
        out.append(f'<path d="{blob(bx + dx * br * 0.25, by - br * 0.3, br * 0.55, rnd, 9)}" fill="#FFFFFF" opacity="0.9"></path>')
    out.append('</g>')
    # base suave con jirones
    out.append(f'<path d="{blob(x, y + h*0.06, w*0.75, rnd, 16)}" fill="#B7C8DA" opacity="0.55" transform="translate({r1(x*(1-1))} 0)" style="transform-box: fill-box; transform-origin: center; transform: scaleY(0.12)"></path>')
    out.append('</g>')
    return ''.join(out)

def cloud_streak(x, y, w, seed, op=0.75):
    """Nube alargada y deshilachada (como franjas a contraluz)."""
    rnd = random.Random(seed); out = [f'<g filter="url(#cloudsoft)" opacity="{op}">']
    for i in range(int(w / 9)):
        bx = x + rnd.uniform(-w / 2, w / 2); t = 1 - abs(bx - x) / (w / 2)
        by = y + rnd.uniform(-4, 3) * t; br = rnd.uniform(4, 10) * (0.4 + t)
        out.append(f'<path d="{blob(bx, by, br, rnd, 9)}" fill="{mix("#FFFFFF", "#C4D6E6", rnd.uniform(0, 0.35))}" transform="translate(0 0)"></path>')
    out.append(f'<path d="M{r1(x - w/2)} {r1(y + 5)} Q{r1(x)} {r1(y + 9)} {r1(x + w/2)} {r1(y + 5)}" stroke="#B8CBDD" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"></path></g>')
    return ''.join(out)
