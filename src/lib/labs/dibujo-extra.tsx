import type { TopicLab } from "./types";
import { Arrow, Box, C, Label, SOFT, fmt } from "./svg";

/* ===================== Temas nuevos de Dibujo Técnico ===================== */

const SCALES = ["1:10", "1:5", "1:2", "1:1", "2:1", "5:1"];
const SCALE_F = [0.1, 0.2, 0.5, 1, 2, 5];
/** Área útil de un A4 horizontal (mm): 297 − 20 − 10 de ancho, 210 − 20 − 30 (cajetín) de alto. */
const USE_W = 267;
const USE_H = 160;

const COEF = ["0,5", "2/3", "1 (sin reducir)"];
const COEF_F = [0.5, 2 / 3, 1];
const ANG = [30, 45, 60];

export const DIBUJO_EXTRA_LABS: Record<string, TopicLab> = {
  "dib-escalas": {
    title: "¿Cabe en el A4?",
    hint: "Cambia el largo real de la pieza y la escala: mira si entra en el área útil de la hoja.",
    vars: [
      { key: "L", label: "Largo real de la pieza", min: 20, max: 1200, step: 10, value: 400, unit: "mm", c: "sky" },
      { key: "e", label: "Escala", min: 0, max: SCALES.length - 1, step: 1, value: 1, options: SCALES, c: "terra" },
    ],
    smooth: ["L"],
    formula: (v) => [
      { s: fmt(v.L * SCALE_F[v.e], 1), c: "accent", label: "en el papel (mm)" },
      { s: " = " },
      { s: fmt(v.L, 0), c: "sky", label: "real (mm)" },
      { s: " × " },
      { s: SCALES[v.e], c: "terra", label: "escala" },
    ],
    outputs: (v) => {
      const d = v.L * SCALE_F[v.e];
      return [
        { label: "Mide en el papel", value: `${fmt(d, 1)} mm`, c: "accent" },
        { label: "¿Cabe?", value: d <= USE_W ? "Sí" : "No, se sale", c: d <= USE_W ? "accent" : "terra" },
        { label: "Cota que escribes", value: fmt(v.L, 0), c: "lavender" },
      ];
    },
    render: (v) => {
      // Hoja A4 horizontal a escala 0,9 px/mm dentro del lienzo 320×180.
      const k = 0.9;
      const ox = 26;
      const oy = 8;
      const d = v.L * SCALE_F[v.e];
      const fits = d <= USE_W;
      const w = Math.min(d, 330) * k;
      const h = Math.min(d * 0.45, 150) * k;
      const cx = ox + (20 + USE_W / 2) * k;
      const cy = oy + (10 + USE_H / 2) * k;
      return (
        <g>
          <rect x={ox} y={oy} width={297 * k} height={180 * k} fill={C.surface} stroke={C.line} />
          <rect x={ox + 20 * k} y={oy + 10 * k} width={USE_W * k} height={170 * k} fill="none" stroke={C.text} strokeWidth={1.4} />
          <rect x={ox + 177 * k} y={oy + 150 * k} width={120 * k - 10 * k} height={20 * k} fill={SOFT.dim} stroke={C.text} strokeWidth={1} />
          <Label x={ox + 232 * k} y={oy + 163 * k} s={`Escala ${SCALES[v.e]}`} c="terra" size={9} bold />
          <rect x={cx - w / 2} y={cy - h / 2} width={w} height={Math.max(h, 2)} fill={fits ? SOFT.accent : SOFT.terra} stroke={fits ? C.accent : C.terra} strokeWidth={2} />
          {!fits && <Label x={cx} y={cy + 4} s="¡Se sale del recuadro!" c="terra" bold size={12} />}
          {fits && d > 18 && <Label x={cx} y={cy - h / 2 - 5} s={fmt(v.L, 0)} c="lavender" bold size={11} />}
        </g>
      );
    },
    insight: (v) => {
      const d = v.L * SCALE_F[v.e];
      return d <= USE_W
        ? `Dibujas ${fmt(d, 1)} mm, pero la cota dice ${fmt(v.L, 0)}: la escala ${SCALES[v.e]} se escribe en el cajetín.`
        : `${fmt(d, 1)} mm no caben en los ${USE_W} mm útiles: prueba una escala de reducción más fuerte.`;
    },
    look: (v) => [
      { x: 44, y: 22, text: "Recuadro: 20 mm a la izquierda, 10 mm en el resto.", c: "text" },
      { x: 196, y: 152, text: "Cajetín: aquí va la escala.", c: "terra" },
      { x: 150, y: 86, text: v.L * SCALE_F[v.e] <= USE_W ? "La pieza dibujada a escala." : "La pieza no cabe en el área útil.", c: v.L * SCALE_F[v.e] <= USE_W ? "accent" : "terra" },
    ],
    challenges: [
      { text: "Haz que una pieza de 1 000 mm quepa en la hoja.", check: (v) => v.L >= 1000 && v.L * SCALE_F[v.e] <= USE_W, solution: { L: 1000, e: 0 }, hint: "Necesitas reducir al menos 4 veces." },
      { text: "Amplía una pieza pequeña (≤ 40 mm) a 5:1 sin que se salga.", check: (v) => v.L <= 40 && v.e === 5 && v.L * 5 <= USE_W, solution: { L: 40, e: 5 } },
    ],
    key: (v) => (v.L * SCALE_F[v.e] <= USE_W ? "La cota siempre dice la medida REAL; la escala solo cambia el tamaño del dibujo." : "Elige la escala normalizada más grande que quepa en el área útil."),
    presets: [
      { label: "Mesa de 1 200 mm", v: { L: 1200, e: 0 } },
      { label: "Placa de 400 mm", v: { L: 400, e: 2 } },
      { label: "Tornillo de 30 mm", v: { L: 30, e: 5 } },
    ],
  },

  "dib-construcciones": {
    title: "La mediatriz con compás",
    hint: "Cambia el largo del segmento y la abertura del compás: los arcos solo se cortan si abres más de la mitad.",
    vars: [
      { key: "L", label: "Largo de AB", min: 60, max: 200, step: 2, value: 120, unit: "mm", c: "text" },
      { key: "r", label: "Abertura del compás", min: 20, max: 140, step: 1, value: 80, unit: "mm", c: "sky" },
    ],
    smooth: ["L", "r"],
    formula: (v) => [
      { s: fmt(v.r, 0), c: "sky", label: "abertura" },
      { s: v.r > v.L / 2 ? " > " : v.r === v.L / 2 ? " = " : " < " },
      { s: fmt(v.L / 2, 0), c: "accent", label: "mitad de AB" },
    ],
    outputs: (v) => [
      { label: "Mitad de AB", value: `${fmt(v.L / 2, 1)} mm`, c: "accent" },
      { label: "¿Se cortan?", value: v.r > v.L / 2 ? "Sí, en 2 puntos" : v.r === v.L / 2 ? "Solo se tocan" : "No", c: v.r > v.L / 2 ? "accent" : "terra" },
    ],
    render: (v) => {
      const k = 0.7;
      const cy = 92;
      const half = (v.L / 2) * k;
      const ax = 160 - half;
      const bx = 160 + half;
      const R = v.r * k;
      const cut = v.r > v.L / 2;
      const hh = cut ? Math.sqrt(R * R - half * half) : 0;
      return (
        <g>
          <circle cx={ax} cy={cy} r={R} fill="none" stroke={C.sky} strokeWidth={1.4} strokeDasharray="5 4" opacity={0.85} />
          <circle cx={bx} cy={cy} r={R} fill="none" stroke={C.terra} strokeWidth={1.4} strokeDasharray="5 4" opacity={0.85} />
          <line x1={ax} y1={cy} x2={bx} y2={cy} stroke={C.text} strokeWidth={2.6} />
          <circle cx={ax} cy={cy} r={3} fill={C.text} />
          <circle cx={bx} cy={cy} r={3} fill={C.text} />
          <Label x={ax - 8} y={cy + 4} s="A" anchor="end" bold size={12} />
          <Label x={bx + 8} y={cy + 4} s="B" anchor="start" bold size={12} />
          {cut && (
            <g>
              <line x1={160} y1={cy - hh - 10} x2={160} y2={cy + hh + 10} stroke={C.accent} strokeWidth={2.4} />
              <circle cx={160} cy={cy - hh} r={3.5} fill={C.accent} />
              <circle cx={160} cy={cy + hh} r={3.5} fill={C.accent} />
              <circle cx={160} cy={cy} r={3.5} fill={C.lavender} />
              <Label x={166} y={cy - 6} s="M" c="lavender" anchor="start" bold />
            </g>
          )}
          {!cut && <Label x={160} y={170} s="Los arcos no se cortan: abre más el compás" c="terra" bold size={11} />}
        </g>
      );
    },
    insight: (v) => (v.r > v.L / 2 ? `Con ${fmt(v.r, 0)} mm (más que ${fmt(v.L / 2, 0)}) los arcos se cortan en dos puntos: la recta que los une es la mediatriz y pasa por el punto medio M.` : `Con ${fmt(v.r, 0)} mm no llegas a la mitad (${fmt(v.L / 2, 0)} mm): los arcos no se encuentran.`),
    look: (v) => {
      const half = (v.L / 2) * 0.7;
      return [
        { x: 160 - half - 4, y: 80, text: "Arco desde A con la abertura elegida.", c: "sky" },
        { x: 160 + half + 4, y: 80, text: "Arco desde B con la MISMA abertura.", c: "terra" },
        ...(v.r > v.L / 2 ? [{ x: 168, y: 108, text: "M: punto medio de AB.", c: "lavender" as const }] : []),
      ];
    },
    challenges: [
      { text: "Busca la abertura mínima con la que los arcos aún se cortan (AB = 120).", check: (v) => v.L === 120 && v.r > 60 && v.r <= 64, solution: { L: 120, r: 62 }, hint: "Un poco más de 60 mm." },
      { text: "Para AB = 160, elige una abertura que NO sirva.", check: (v) => v.L === 160 && v.r <= 80, solution: { L: 160, r: 60 } },
    ],
    key: (v) => (v.r > v.L / 2 ? "Abertura mayor que la mitad → dos cortes → mediatriz." : "Si la abertura no supera la mitad del segmento, no hay mediatriz."),
    presets: [
      { label: "Ejercicio: AB 120, compás 80", v: { L: 120, r: 80 } },
      { label: "Justo la mitad", v: { L: 120, r: 60 } },
      { label: "Compás muy cerrado", v: { L: 160, r: 40 } },
    ],
  },

  "dib-tangencias": {
    title: "¿Tangentes, secantes o separadas?",
    hint: "Mueve los radios y la distancia entre centros. Busca el punto exacto donde se tocan.",
    vars: [
      { key: "R1", label: "Radio R₁", min: 10, max: 50, step: 1, value: 30, unit: "mm", c: "sky" },
      { key: "R2", label: "Radio R₂", min: 5, max: 40, step: 1, value: 18, unit: "mm", c: "terra" },
      { key: "d", label: "Distancia entre centros", min: 0, max: 110, step: 1, value: 48, unit: "mm", c: "dim" },
    ],
    smooth: ["R1", "R2", "d"],
    formula: (v) => [
      { s: fmt(v.d, 0), c: "dim", label: "d" },
      { s: v.d === v.R1 + v.R2 ? " = " : " vs " },
      { s: fmt(v.R1, 0), c: "sky", label: "R₁" },
      { s: " + " },
      { s: fmt(v.R2, 0), c: "terra", label: "R₂" },
    ],
    outputs: (v) => {
      const s = v.R1 + v.R2;
      const r = Math.abs(v.R1 - v.R2);
      const kind = v.d === s ? "Tangentes exteriores" : v.d === r ? "Tangentes interiores" : v.d > s ? "Separadas" : v.d < r ? "Una dentro de la otra" : "Secantes (2 cortes)";
      return [
        { label: "Posición", value: kind, c: v.d === s || v.d === r ? "accent" : "dim" },
        { label: "R₁ + R₂", value: `${fmt(s, 0)} mm`, c: "lavender" },
      ];
    },
    render: (v) => {
      const k = 1.3;
      const cy = 92;
      const x1 = 160 - (v.d * k) / 2;
      const x2 = 160 + (v.d * k) / 2;
      const ext = v.d === v.R1 + v.R2;
      const inn = v.d === Math.abs(v.R1 - v.R2) && v.d > 0;
      const tx = ext ? x1 + v.R1 * k : inn ? (v.R1 >= v.R2 ? x1 + v.R1 * k : x1 - v.R1 * k) : null;
      return (
        <g>
          <line x1={20} y1={cy} x2={300} y2={cy} stroke={C.dim} strokeWidth={1} strokeDasharray="10 3 2 3" />
          <circle cx={x1} cy={cy} r={v.R1 * k} fill={SOFT.sky} stroke={C.sky} strokeWidth={2} />
          <circle cx={x2} cy={cy} r={v.R2 * k} fill={SOFT.terra} stroke={C.terra} strokeWidth={2} />
          <circle cx={x1} cy={cy} r={2.5} fill={C.sky} />
          <circle cx={x2} cy={cy} r={2.5} fill={C.terra} />
          <Label x={x1} y={cy + 14} s="O₁" c="sky" bold />
          <Label x={x2} y={cy + 14} s="O₂" c="terra" bold />
          {tx !== null && (
            <g>
              <circle cx={tx} cy={cy} r={5} fill={C.accent} />
              <Label x={tx} y={cy - 10} s="T" c="accent" bold size={12} />
            </g>
          )}
          <Arrow x1={x1} y1={170} x2={x2} y2={170} c="dim" label={`d = ${fmt(v.d, 0)}`} />
        </g>
      );
    },
    insight: (v) => {
      const s = v.R1 + v.R2;
      if (v.d === s) return `¡Tangentes exteriores! d = ${s} = R₁ + R₂ y el punto T está en la recta que une los centros.`;
      if (v.d === Math.abs(v.R1 - v.R2) && v.d > 0) return `¡Tangentes interiores! d = |R₁ − R₂| = ${Math.abs(v.R1 - v.R2)}.`;
      if (v.d > s) return `Separadas: les faltan ${fmt(v.d - s, 0)} mm para tocarse.`;
      return "Se cortan o una queda dentro: no son tangentes.";
    },
    look: (v) => {
      const k = 1.3;
      const x1 = 160 - (v.d * k) / 2;
      return [
        { x: x1, y: 92 - v.R1 * k - 6, text: "Circunferencia 1 (radio R₁).", c: "sky" },
        { x: 160, y: 160, text: "Distancia entre los centros.", c: "dim" },
        { x: 30, y: 86, text: "Recta de centros: aquí siempre cae el punto T.", c: "dim" },
      ];
    },
    challenges: [
      { text: "Haz que sean tangentes exteriores con R₁ = 25 y R₂ = 15.", check: (v) => v.R1 === 25 && v.R2 === 15 && v.d === 40, solution: { R1: 25, R2: 15, d: 40 }, hint: "Suma los radios." },
      { text: "Consigue unas tangentes interiores.", check: (v) => v.d > 0 && v.d === Math.abs(v.R1 - v.R2), solution: { R1: 40, R2: 15, d: 25 }, hint: "Distancia = resta de radios." },
    ],
    key: (v) => (v.d === v.R1 + v.R2 ? "Exteriores: distancia de centros = suma de radios." : "Tangencia exacta: d = R₁ + R₂ (por fuera) o d = |R₁ − R₂| (por dentro)."),
    presets: [
      { label: "Tangentes exteriores", v: { R1: 30, R2: 18, d: 48 } },
      { label: "Tangentes interiores", v: { R1: 40, R2: 15, d: 25 } },
      { label: "Secantes", v: { R1: 30, R2: 25, d: 35 } },
    ],
  },

  "dib-poligonos": {
    title: "Polígonos regulares",
    hint: "Elige el número de lados y el radio: mira cómo cambian los ángulos y el lado.",
    vars: [
      { key: "n", label: "Número de lados", min: 3, max: 12, step: 1, value: 5, c: "accent" },
      { key: "R", label: "Radio de la circunferencia", min: 20, max: 70, step: 1, value: 40, unit: "mm", c: "sky" },
    ],
    smooth: ["R"],
    formula: (v) => [
      { s: "lado", c: "terra", label: "lado" },
      { s: " = 2·" },
      { s: fmt(v.R, 0), c: "sky", label: "R" },
      { s: "·sen(180°/" },
      { s: String(v.n), c: "accent", label: "n" },
      { s: `) = ${fmt(2 * v.R * Math.sin(Math.PI / v.n), 2)} mm` },
    ],
    outputs: (v) => [
      { label: "Ángulo central", value: `${fmt(360 / v.n, 2)}°`, c: "lavender" },
      { label: "Ángulo interior", value: `${fmt(((v.n - 2) * 180) / v.n, 2)}°`, c: "accent" },
      { label: "Lado", value: `${fmt(2 * v.R * Math.sin(Math.PI / v.n), 2)} mm`, c: "terra" },
    ],
    render: (v) => {
      const k = 1.1;
      const cx = 160;
      const cy = 92;
      const r = v.R * k;
      const pts = Array.from({ length: v.n }, (_, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / v.n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
      });
      const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.sky} strokeWidth={1.4} strokeDasharray="5 4" />
          <path d={d} fill={SOFT.accent} stroke={C.accent} strokeWidth={2.4} />
          <line x1={cx} y1={cy} x2={pts[0][0]} y2={pts[0][1]} stroke={C.lavender} strokeWidth={1.6} />
          <line x1={cx} y1={cy} x2={pts[1][0]} y2={pts[1][1]} stroke={C.lavender} strokeWidth={1.6} />
          <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[1][0]} y2={pts[1][1]} stroke={C.terra} strokeWidth={3.2} />
          {pts.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r={2.6} fill={C.accent} />
          ))}
          <circle cx={cx} cy={cy} r={2.5} fill={C.text} />
        </g>
      );
    },
    insight: (v) => `Con ${v.n} lados la vuelta se reparte en ${fmt(360 / v.n, 2)}° y cada ángulo interior mide ${fmt(((v.n - 2) * 180) / v.n, 2)}°.${v.n === 6 ? " ¡En el hexágono el lado es igual al radio!" : ""}`,
    look: (v) => {
      const k = 1.1;
      const r = v.R * k;
      const a1 = -Math.PI / 2;
      const a2 = -Math.PI / 2 + (2 * Math.PI) / v.n;
      return [
        { x: 160 + (r / 2) * Math.cos((a1 + a2) / 2), y: 92 + (r / 2) * Math.sin((a1 + a2) / 2), text: "Ángulo central: 360° / n.", c: "lavender" },
        { x: 160 + r * Math.cos((a1 + a2) / 2) * 0.98, y: 92 + r * Math.sin((a1 + a2) / 2) * 0.98, text: "Un lado del polígono.", c: "terra" },
        { x: 160 - r * 0.72, y: 92 + r * 0.72, text: "Circunferencia que contiene los vértices.", c: "sky" },
      ];
    },
    challenges: [
      { text: "Encuentra el polígono cuyo lado es igual al radio.", check: (v) => v.n === 6, solution: { n: 6 }, hint: "Es el de las tuercas." },
      { text: "Arma la señal de PARE con un radio de 50 mm.", check: (v) => v.n === 8 && v.R === 50, solution: { n: 8, R: 50 } },
    ],
    key: (v) => `Ángulo central = 360°/${v.n} = ${fmt(360 / v.n, 1)}°: es lo que reparte los vértices por igual.`,
    presets: [
      { label: "Pentágono R 40", v: { n: 5, R: 40 } },
      { label: "Hexágono (lado = R)", v: { n: 6, R: 40 } },
      { label: "Octógono R 50", v: { n: 8, R: 50 } },
    ],
  },

  "dib-caballera": {
    title: "Cubo en perspectiva caballera",
    hint: "Cambia la profundidad, el coeficiente y el ángulo de las fugas. El frente nunca se deforma.",
    vars: [
      { key: "p", label: "Profundidad real", min: 20, max: 100, step: 1, value: 60, unit: "mm", c: "terra" },
      { key: "k", label: "Coeficiente de reducción", min: 0, max: COEF.length - 1, step: 1, value: 0, options: COEF, c: "sky" },
      { key: "a", label: "Ángulo de las fugas", min: 0, max: ANG.length - 1, step: 1, value: 1, options: ANG.map((x) => `${x}°`), c: "lavender" },
    ],
    smooth: ["p"],
    formula: (v) => [
      { s: fmt(v.p * COEF_F[v.k], 1), c: "accent", label: "dibujas (mm)" },
      { s: " = " },
      { s: fmt(v.p, 0), c: "terra", label: "profundidad real" },
      { s: " × " },
      { s: COEF[v.k].split(" ")[0], c: "sky", label: "coeficiente" },
    ],
    outputs: (v) => {
      const dd = v.p * COEF_F[v.k];
      const ang = (ANG[v.a] * Math.PI) / 180;
      return [
        { label: "Profundidad dibujada", value: `${fmt(dd, 1)} mm`, c: "accent" },
        { label: "Desplazamiento →", value: `${fmt(dd * Math.cos(ang), 1)} mm`, c: "lavender" },
        { label: "Desplazamiento ↑", value: `${fmt(dd * Math.sin(ang), 1)} mm`, c: "lavender" },
      ];
    },
    render: (v) => {
      const s = 1.1;
      const w = 60 * s;
      const h = 60 * s;
      const dd = v.p * COEF_F[v.k] * s;
      const ang = (ANG[v.a] * Math.PI) / 180;
      const dx = dd * Math.cos(ang);
      const dy = -dd * Math.sin(ang);
      const x0 = 110 - dx / 3;
      const y0 = 160;
      const f = [
        [x0, y0],
        [x0 + w, y0],
        [x0 + w, y0 - h],
        [x0, y0 - h],
      ];
      const b = f.map(([x, y]) => [x + dx, y + dy]);
      const P = (pts: number[][]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";
      return (
        <g>
          <path d={P([f[3], f[2], b[2], b[3]])} fill={SOFT.sky} stroke={C.text} strokeWidth={2} />
          <path d={P([f[1], b[1], b[2], f[2]])} fill={SOFT.terra} stroke={C.text} strokeWidth={2} />
          <path d={P(f)} fill={SOFT.accent} stroke={C.text} strokeWidth={2.4} />
          <line x1={f[0][0]} y1={f[0][1]} x2={b[0][0]} y2={b[0][1]} stroke={C.dim} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={b[0][0]} y1={b[0][1]} x2={b[1][0]} y2={b[1][1]} stroke={C.dim} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={b[0][0]} y1={b[0][1]} x2={b[3][0]} y2={b[3][1]} stroke={C.dim} strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={x0 + w / 2} cy={y0 - h / 2} r={14} fill="none" stroke={C.text} strokeWidth={1.8} />
          <Label x={x0 + w / 2} y={y0 + 14} s="60" c="lavender" bold />
          <Label x={f[1][0] + dx / 2 + 8} y={f[1][1] + dy / 2 + 4} s={fmt(v.p, 0)} c="terra" bold anchor="start" />
          {v.k === 2 && <Box x={200} y={20} w={110} h={30} c="terra" label="¡Parece estirado!" size={10} />}
        </g>
      );
    },
    insight: (v) => (v.k === 2 ? "Sin reducir, la profundidad se ve exagerada: el cubo parece un prisma largo. Por eso se usa 0,5." : `El frente (verde) mide 60 × 60 de verdad y el agujero es un círculo real; la profundidad ${fmt(v.p, 0)} se dibuja de ${fmt(v.p * COEF_F[v.k], 1)} mm.`),
    look: () => [
      { x: 120, y: 120, text: "Cara frontal en verdadera magnitud.", c: "accent" },
      { x: 186, y: 100, text: "Cara lateral: profundidad reducida.", c: "terra" },
      { x: 150, y: 66, text: "Cara superior: se deforma (romboide).", c: "sky" },
    ],
    challenges: [
      { text: "Dibuja el cubo de 60 mm como se hace en el plano: 0,5 y 45°.", check: (v) => v.p === 60 && v.k === 0 && v.a === 1, solution: { p: 60, k: 0, a: 1 } },
      { text: "Muestra por qué se reduce: pon el coeficiente 1.", check: (v) => v.k === 2, solution: { k: 2 } },
    ],
    key: (v) => `Solo la profundidad cambia: × ${COEF[v.k].split(" ")[0]} y a ${ANG[v.a]}°. Las cotas siguen diciendo la medida real.`,
    presets: [
      { label: "Cubo normal (0,5 · 45°)", v: { p: 60, k: 0, a: 1 } },
      { label: "Sin reducir", v: { p: 60, k: 2, a: 1 } },
      { label: "Fugas a 30°", v: { p: 60, k: 0, a: 0 } },
    ],
  },
};
