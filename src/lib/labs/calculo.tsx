import type { TopicLab } from "./types";
import { Axes, C, Label, SOFT, fmt, path, px, type Sc } from "./svg";

const FUNCS = [
  { name: "x²", f: (x: number) => x * x, d: (x: number) => 2 * x, sc: { ox: 160, oy: 165, sx: 40, sy: 14 } },
  { name: "x³/3", f: (x: number) => (x * x * x) / 3, d: (x: number) => x * x, sc: { ox: 160, oy: 100, sx: 40, sy: 12 } },
  { name: "sen x", f: (x: number) => Math.sin(x), d: (x: number) => Math.cos(x), sc: { ox: 160, oy: 100, sx: 40, sy: 45 } },
];

export const CALCULO_LABS: Record<string, TopicLab> = {
  "calc-limites": {
    title: "Acércate al punto",
    hint: "Achica la distancia d y mira cómo ambos lados se acercan al mismo valor.",
    vars: [
      { key: "a", label: "Punto a", min: 1, max: 3, step: 0.5, value: 2 },
      { key: "d", label: "Distancia al punto (d)", min: 0.01, max: 1.5, step: 0.01, value: 1 },
    ],
    formula: (v) => [{ s: `lím x→${fmt(v.a)}`, c: "accent", label: "x se acerca a a" }, { s: ` (x² − ${fmt(v.a * v.a)})/(x − ${fmt(v.a)})`, c: "sky", label: "la función" }, { s: ` = ${fmt(2 * v.a)}`, c: "terra", label: "límite = 2a" }],
    outputs: (v) => [
      { label: `f(${fmt(v.a - v.d)}) por la izquierda`, value: fmt(2 * v.a - v.d, 3), c: "accent" },
      { label: `f(${fmt(v.a + v.d)}) por la derecha`, value: fmt(2 * v.a + v.d, 3), c: "lavender" },
      { label: "Límite", value: fmt(2 * v.a), c: "terra" },
    ],
    render: (v) => {
      const s: Sc = { ox: 30, oy: 170, sx: 55, sy: 20 };
      const [hx, hy] = px(s, v.a, 2 * v.a);
      const [lx, ly] = px(s, v.a - v.d, 2 * v.a - v.d);
      const [rx, ry] = px(s, v.a + v.d, 2 * v.a + v.d);
      return (
        <g>
          <Axes s={s} w={280} h={160} />
          <path d={path((x) => x + v.a, 0, 5, s)} stroke={C.sky} strokeWidth={2.4} fill="none" />
          <line x1={s.ox} y1={hy} x2={hx} y2={hy} stroke={C.terra} strokeDasharray="4 3" />
          <Label x={s.ox - 4} y={hy + 3} s={fmt(2 * v.a)} c="terra" anchor="end" />
          <circle cx={lx} cy={ly} r={4} fill={C.accent} />
          <circle cx={rx} cy={ry} r={4} fill={C.lavender} />
          <circle cx={hx} cy={hy} r={5} fill={C.surface} stroke={C.terra} strokeWidth={2} />
          <Label x={hx} y={hy - 10} s="hueco: f(a) no existe" c="terra" size={9} />
        </g>
      );
    },
    insight: (v) => (v.d < 0.1 ? `Con d = ${fmt(v.d)} los dos lados casi coinciden en ${fmt(2 * v.a)}: ese es el límite, aunque f(${fmt(v.a)}) da 0/0.` : "Ve achicando d: los puntos de ambos lados se acercan al hueco."),
  },

  "calc-derivadas": {
    title: "De la secante a la tangente",
    hint: "Elige una función, mueve el punto y achica h.",
    vars: [
      { key: "fn", label: "Función", min: 0, max: 2, step: 1, value: 0, options: FUNCS.map((f) => f.name) },
      { key: "x0", label: "Punto x", min: -2, max: 2, step: 0.1, value: 1 },
      { key: "h", label: "h (distancia entre puntos)", min: 0.02, max: 1.5, step: 0.02, value: 1 },
    ],
    formula: (v) => {
      const F = FUNCS[v.fn];
      const sec = (F.f(v.x0 + v.h) - F.f(v.x0)) / v.h;
      return [{ s: "pendiente secante = ", c: "lavender" }, { s: fmt(sec, 3), c: "lavender", label: `con h = ${fmt(v.h)}` }, { s: "  →  f′(x) = " }, { s: fmt(F.d(v.x0), 3), c: "accent", label: "pendiente exacta" }];
    },
    outputs: (v) => {
      const F = FUNCS[v.fn];
      const sec = (F.f(v.x0 + v.h) - F.f(v.x0)) / v.h;
      return [
        { label: "Secante", value: fmt(sec, 3), c: "lavender" },
        { label: "Tangente f′(x)", value: fmt(F.d(v.x0), 3), c: "accent" },
        { label: "Diferencia", value: fmt(Math.abs(sec - F.d(v.x0)), 3), c: "terra" },
      ];
    },
    render: (v) => {
      const F = FUNCS[v.fn];
      const s = F.sc as Sc;
      const x1 = v.x0 + v.h;
      const sec = (F.f(x1) - F.f(v.x0)) / v.h;
      const tan = F.d(v.x0);
      const line = (m: number) => path((x) => F.f(v.x0) + m * (x - v.x0), -3.5, 3.5, s, 2);
      const [ax, ay] = px(s, v.x0, F.f(v.x0));
      const [bx, by] = px(s, x1, F.f(x1));
      return (
        <g>
          <clipPath id="clip-der">
            <rect width={320} height={180} />
          </clipPath>
          <line x1={0} y1={s.oy} x2={320} y2={s.oy} stroke={C.line} />
          <line x1={s.ox} y1={0} x2={s.ox} y2={180} stroke={C.line} />
          <g clipPath="url(#clip-der)">
            <path d={path(F.f, -3.8, 3.8, s)} stroke={C.sky} strokeWidth={2.5} fill="none" />
            <path d={line(sec)} stroke={C.lavender} strokeWidth={1.6} strokeDasharray="5 4" fill="none" />
            <path d={line(tan)} stroke={C.accent} strokeWidth={2} fill="none" />
          </g>
          <path d={`M${ax} ${ay} L${bx} ${ay} L${bx} ${by}`} fill={SOFT.lavender} stroke={C.lavender} strokeOpacity={0.6} />
          <circle cx={ax} cy={ay} r={4.5} fill={C.accent} />
          <circle cx={bx} cy={by} r={4} fill={C.lavender} />
          <Label x={300} y={18} s={`f(x) = ${F.name}`} c="sky" anchor="end" bold />
        </g>
      );
    },
    insight: (v) => (v.h < 0.1 ? "Con h muy pequeño la secante (punteada) casi se confunde con la tangente: eso es la derivada." : "Achica h: la secante gira hasta coincidir con la tangente."),
  },

  "calc-reglas": {
    title: "La regla de la potencia en vivo",
    hint: "Cambia el coeficiente y el exponente y compara f con su derivada.",
    vars: [
      { key: "c", label: "Coeficiente c", min: 1, max: 4, step: 1, value: 1 },
      { key: "n", label: "Exponente n", min: 1, max: 4, step: 1, value: 2 },
    ],
    formula: (v) => [{ s: `f(x) = ${v.c}x${["", "", "²", "³", "⁴"][v.n]}`, c: "sky", label: "función" }, { s: "  →  " }, { s: `f′(x) = ${v.c * v.n}${v.n - 1 ? "x" + ["", "", "²", "³"][v.n - 1] : ""}`, c: "accent", label: `baja ${v.n} y resta 1` }],
    outputs: (v) => [
      { label: "f(1)", value: fmt(v.c), c: "sky" },
      { label: "f′(1): pendiente en x = 1", value: fmt(v.c * v.n), c: "accent" },
    ],
    render: (v) => {
      const s: Sc = { ox: 40, oy: 168, sx: 110, sy: 14 };
      const f = (x: number) => v.c * x ** v.n;
      const d = (x: number) => v.c * v.n * x ** (v.n - 1);
      return (
        <g>
          <Axes s={s} w={260} h={160} />
          <clipPath id="clip-rg">
            <rect width={320} height={180} />
          </clipPath>
          <g clipPath="url(#clip-rg)">
            <path d={path(f, 0, 2.4, s)} stroke={C.sky} strokeWidth={2.5} fill="none" />
            <path d={path(d, 0, 2.4, s)} stroke={C.accent} strokeWidth={2.5} strokeDasharray="6 4" fill="none" />
          </g>
          <Label x={290} y={22} s="f(x)" c="sky" anchor="end" bold />
          <Label x={290} y={36} s="f′(x) (punteada)" c="accent" anchor="end" bold />
          <line x1={px(s, 1, 0)[0]} y1={s.oy} x2={px(s, 1, 0)[0]} y2={10} stroke={C.line} strokeDasharray="2 3" />
        </g>
      );
    },
    insight: (v) => (v.n === 1 ? "Si n = 1, f es una recta: su derivada es una constante (su pendiente)." : `El exponente ${v.n} baja multiplicando y queda ${v.n - 1}: f′ crece más rápido cuanto mayor es n.`),
  },

  "calc-integrales": {
    title: "Rectángulos vs. área exacta",
    hint: "Cambia los límites a y b y el número de rectángulos.",
    vars: [
      { key: "a", label: "Límite inferior a", min: 0, max: 2, step: 0.25, value: 0 },
      { key: "b", label: "Límite superior b", min: 1, max: 3.5, step: 0.25, value: 3 },
      { key: "n", label: "Rectángulos n", min: 1, max: 40, step: 1, value: 6 },
    ],
    formula: (v) => {
      const F = (x: number) => x ** 3 / 6 + x / 2;
      return [{ s: `∫ de ${fmt(v.a)} a ${fmt(v.b)}`, c: "gold", label: "área" }, { s: " (x²/2 + ½) dx = " }, { s: fmt(F(v.b) - F(v.a), 3), c: "accent", label: "F(b) − F(a)" }];
    },
    outputs: (v) => {
      const f = (x: number) => 0.5 * x * x + 0.5;
      const F = (x: number) => x ** 3 / 6 + x / 2;
      const b = Math.max(v.b, v.a + 0.25);
      const dx = (b - v.a) / v.n;
      const approx = Array.from({ length: v.n }, (_, i) => f(v.a + (i + 0.5) * dx) * dx).reduce((s, x) => s + x, 0);
      return [
        { label: `Suma de ${v.n} rectángulos`, value: fmt(approx, 3), c: "gold" },
        { label: "Área exacta", value: fmt(F(b) - F(v.a), 3), c: "accent" },
        { label: "Error", value: fmt(Math.abs(F(b) - F(v.a) - approx), 4), c: "terra" },
      ];
    },
    render: (v) => {
      const s: Sc = { ox: 30, oy: 168, sx: 75, sy: 24 };
      const f = (x: number) => 0.5 * x * x + 0.5;
      const b = Math.max(v.b, v.a + 0.25);
      const dx = (b - v.a) / v.n;
      return (
        <g>
          <Axes s={s} w={280} h={160} />
          {Array.from({ length: v.n }, (_, i) => {
            const x = v.a + i * dx;
            const y = f(x + dx / 2);
            const [rx, ry] = px(s, x, y);
            return <rect key={i} x={rx} y={ry} width={dx * s.sx} height={y * s.sy} fill={SOFT.gold} stroke={C.gold} strokeWidth={v.n > 20 ? 0.4 : 1} />;
          })}
          <path d={path(f, 0, 3.7, s)} stroke={C.sky} strokeWidth={2.4} fill="none" />
          <Label x={px(s, v.a, 0)[0]} y={177} s="a" c="dim" />
          <Label x={px(s, b, 0)[0]} y={177} s="b" c="dim" />
        </g>
      );
    },
    insight: (v) => (v.n >= 25 ? "Con muchos rectángulos el error es casi cero: la suma se convierte en la integral." : "Sube n: los rectángulos se ajustan mejor a la curva y el error baja."),
  },

  "calc-aplicaciones": {
    title: "La caja de mayor volumen",
    hint: "Cambia el tamaño de la lámina y cuánto cortas en cada esquina.",
    vars: [
      { key: "L", label: "Lado de la lámina", min: 8, max: 24, step: 1, value: 12, unit: "cm" },
      { key: "x", label: "Corte en cada esquina (x)", min: 0.2, max: 5.8, step: 0.1, value: 1, unit: "cm" },
    ],
    formula: (v) => {
      const x = Math.min(v.x, v.L / 2 - 0.1);
      return [{ s: "V = " }, { s: fmt(x, 1), c: "terra", label: "alto x" }, { s: " · (" }, { s: `${v.L} − 2·${fmt(x, 1)}`, c: "sky", label: "base" }, { s: `)² = ${fmt(x * (v.L - 2 * x) ** 2, 1)} cm³`, c: "accent" }];
    },
    outputs: (v) => {
      const x = Math.min(v.x, v.L / 2 - 0.1);
      const best = v.L / 6;
      return [
        { label: "Volumen con tu corte", value: `${fmt(x * (v.L - 2 * x) ** 2, 1)} cm³`, c: "accent" },
        { label: "Corte óptimo (L/6)", value: `${fmt(best, 2)} cm`, c: "terra" },
        { label: "Volumen máximo", value: `${fmt(best * (v.L - 2 * best) ** 2, 1)} cm³`, c: "lavender" },
      ];
    },
    render: (v) => {
      const L = v.L;
      const x = Math.min(v.x, L / 2 - 0.1);
      const Vf = (q: number) => q * (L - 2 * q) ** 2;
      const vmax = Vf(L / 6);
      const s: Sc = { ox: 150, oy: 165, sx: 150 / (L / 2), sy: 140 / vmax };
      const sq = 100 / L; // escala de la lámina
      const [vx, vy] = px(s, x, Vf(x));
      return (
        <g>
          {/* lámina */}
          <rect x={18} y={40} width={L * sq} height={L * sq} fill={SOFT.sky} stroke={C.sky} />
          {[
            [18, 40],
            [18 + (L - x) * sq, 40],
            [18, 40 + (L - x) * sq],
            [18 + (L - x) * sq, 40 + (L - x) * sq],
          ].map(([a, b], i) => (
            <rect key={i} x={a} y={b} width={x * sq} height={x * sq} fill={SOFT.terra} stroke={C.terra} />
          ))}
          <Label x={68} y={32} s={`${L} × ${L} cm`} c="sky" />
          {/* gráfica V(x) */}
          <Axes s={s} w={160} h={150} xl="x" yl="V" />
          <path d={path(Vf, 0, L / 2, s)} stroke={C.accent} strokeWidth={2.2} fill="none" />
          <line x1={px(s, L / 6, 0)[0]} y1={s.oy} x2={px(s, L / 6, 0)[0]} y2={px(s, L / 6, vmax)[1]} stroke={C.lavender} strokeDasharray="3 3" />
          <circle cx={vx} cy={vy} r={5} fill={C.terra} />
        </g>
      );
    },
    insight: (v) => (Math.abs(v.x - v.L / 6) < 0.15 ? "¡Ahí está el máximo! La pendiente de V(x) es cero en x = L/6." : "Mueve x hasta la cima de la curva: ahí la derivada vale cero."),
  },
};
