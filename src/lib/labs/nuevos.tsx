import type { TopicLab } from "./types";
import { Arrow, Box, C, Label, SOFT, fmt, path, px, type Sc } from "./svg";

/* ============================ Vectores 3D ============================ */
const ISO = { ox: 118, oy: 112, s: 13 };
const P3 = (x: number, y: number, z: number): [number, number] => [ISO.ox + (x - y) * 0.866 * ISO.s, ISO.oy + (x + y) * 0.5 * ISO.s - z * ISO.s];
const norm = (a: number[]) => Math.hypot(a[0], a[1], a[2]);
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function Vec3({ v, c, label, dash }: { v: number[]; c: "sky" | "terra" | "lavender" | "accent"; label: string; dash?: boolean }) {
  const [x0, y0] = P3(0, 0, 0);
  const [x1, y1] = P3(v[0], v[1], v[2]);
  const [fx, fy] = P3(v[0], v[1], 0);
  return (
    <g>
      <path d={`M${x0} ${y0} L${fx} ${fy} L${x1} ${y1}`} fill="none" stroke={C[c]} strokeOpacity={0.35} strokeDasharray="2 3" />
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={C[c]} strokeWidth={2.6} markerEnd={`url(#lab-ar-${c})`} strokeDasharray={dash ? "5 3" : undefined} />
      <text x={x1 + 4} y={y1 - 4} fontSize={10} fontWeight={700} fill={C[c]}>
        {label}
      </text>
    </g>
  );
}

/* ============================ Termodinámica ============================ */
const CW = 4186;
const LV = 2.26e6;

function Pot({ level, temp, boiling, power }: { level: number; temp: number; boiling: boolean; power: number }) {
  // color del agua: azul frío → azul cálido
  const k = Math.min(1, Math.max(0, (temp - 10) / 90));
  const water = `rgb(${Math.round(110 + 50 * k)}, ${Math.round(170 + 25 * k)}, ${Math.round(215 + 10 * k)})`;
  const glow = Math.min(1, power / 3000);
  const top = 118 - level * 46;
  return (
    <g>
      <defs>
        <linearGradient id="nv-pot" x1="0" x2="1">
          <stop offset="0" stopColor="#8C939A" />
          <stop offset="0.45" stopColor="#D9DEE2" />
          <stop offset="1" stopColor="#7D848B" />
        </linearGradient>
        <linearGradient id="nv-stove" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4A4542" />
          <stop offset="1" stopColor="#2C2826" />
        </linearGradient>
        <radialGradient id="nv-coil">
          <stop offset="0" stopColor="#FF7A45" stopOpacity={0.9} />
          <stop offset="1" stopColor="#FF7A45" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* cocina */}
      <rect x={18} y={130} width={130} height={40} rx={6} fill="url(#nv-stove)" />
      <rect x={26} y={160} width={18} height={5} rx={2} fill="#6B6560" />
      <ellipse cx={83} cy={130} rx={50} ry={7} fill="url(#nv-coil)" opacity={0.25 + glow * 0.75} />
      <ellipse cx={83} cy={130} rx={40} ry={4.5} fill="none" stroke={glow > 0.05 ? "#E8553A" : "#6B6560"} strokeWidth={2.5} />
      {/* olla */}
      <path d="M40 72 L126 72 L122 126 Q121 130 116 130 L50 130 Q45 130 44 126 Z" fill="url(#nv-pot)" stroke="#6E747A" />
      <clipPath id="nv-clip">
        <path d="M42 74 L124 74 L120.5 125 Q119 128 115 128 L51 128 Q47 128 46 125 Z" />
      </clipPath>
      <g clipPath="url(#nv-clip)">
        <rect x={40} y={top} width={90} height={140} fill={water} opacity={0.92} />
        <rect x={40} y={top} width={90} height={3} fill="#fff" opacity={0.35} />
        {temp > 85 &&
          Array.from({ length: boiling ? 16 : 6 }, (_, i) => (
            <circle key={i} cx={52 + ((i * 37) % 62)} cy={top + 6 + ((i * 23) % 40)} r={1.4 + (i % 3) * 0.7} fill="#fff" opacity={0.7} />
          ))}
      </g>
      <rect x={30} y={68} width={106} height={6} rx={3} fill="#9AA0A6" />
      <rect x={128} y={80} width={24} height={5} rx={2.5} fill="#5A5450" />
      {/* vapor */}
      {boiling &&
        [0, 1, 2].map((i) => <path key={i} d={`M${66 + i * 18} 60 q-6 -10 0 -18 q6 -8 0 -16`} stroke="rgb(var(--text) / 0.35)" strokeWidth={2.2} fill="none" strokeLinecap="round" />)}
    </g>
  );
}

/* ============================ pH ============================ */
const PH_COLORS = ["#D7263D", "#E8553A", "#F28C28", "#F7B32B", "#F6D93B", "#C8D94A", "#8CC152", "#3FA34D", "#2E9C8F", "#2D7DD2", "#3E5BBF", "#4B3FA8", "#5B2C91", "#6A1E7A", "#5A145E"];
const phColor = (ph: number) => PH_COLORS[Math.max(0, Math.min(14, Math.round(ph)))];
const EXAMPLES = [
  { ph: 2, s: "limón" },
  { ph: 5, s: "café" },
  { ph: 7, s: "agua" },
  { ph: 10, s: "jabón" },
  { ph: 13, s: "lejía" },
];

/* ============================ Arreglos ============================ */
const OPS = ["append(55)", "pop()", "insert(i, 99)", "lista[i]", "lista[i:j]"];
const BASE = [5, 8, 13, 21, 34];

/* ============================ Cortes ============================ */
const HOLES = [
  { x: 45, r: 16 },
  { x: 95, r: 8 },
];

/* ============================ Comparativos ============================ */
const ATTR = [
  { name: "potencia", unit: "kW", more: "more powerful", less: "less powerful", eq: "as powerful as" },
  { name: "eficiencia", unit: "%", more: "more efficient", less: "less efficient", eq: "as efficient as" },
  { name: "peso", unit: "kg", more: "heavier", less: "lighter", eq: "as heavy as" },
  { name: "ruido", unit: "dB", more: "noisier", less: "quieter", eq: "as noisy as" },
];

function Motor({ x, color, label, win }: { x: number; color: string; label: string; win: boolean }) {
  return (
    <g>
      <defs>
        <linearGradient id={`nv-m-${label}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.55} />
          <stop offset="0.5" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity={0.6} />
        </linearGradient>
      </defs>
      <rect x={x} y={44} width={70} height={42} rx={8} fill={`url(#nv-m-${label})`} stroke="rgb(var(--text) / 0.3)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={x + 8 + i * 10} y1={46} x2={x + 8 + i * 10} y2={84} stroke="rgb(var(--text) / 0.18)" strokeWidth={2} />
      ))}
      <rect x={x + 70} y={60} width={14} height={10} rx={2} fill="#9AA0A6" />
      <rect x={x + 10} y={86} width={50} height={8} rx={2} fill="rgb(var(--text) / 0.35)" />
      <text x={x + 35} y={36} fontSize={11} fontWeight={700} fill={C.text} textAnchor="middle">
        {label}
      </text>
      {win && <circle cx={x + 66} cy={40} r={7} fill="#F3D58A" stroke="#C99A2E" />}
    </g>
  );
}

/* ============================ RC ============================ */
const RC_SC: Sc = { ox: 150, oy: 160, sx: 28, sy: 11 };

export const NUEVOS_LABS: Record<string, TopicLab> = {
  "calc-vectores3d": {
    title: "Dos vectores en el espacio",
    hint: "Mueve las componentes de a y b.",
    vars: [
      { key: "ax", label: "aₓ", min: -4, max: 4, step: 1, value: 3 },
      { key: "ay", label: "a_y", min: -4, max: 4, step: 1, value: 0 },
      { key: "az", label: "a_z", min: -4, max: 4, step: 1, value: 1 },
      { key: "bx", label: "bₓ", min: -4, max: 4, step: 1, value: 0 },
      { key: "by", label: "b_y", min: -4, max: 4, step: 1, value: 3 },
      { key: "bz", label: "b_z", min: -4, max: 4, step: 1, value: 2 },
    ],
    formula: (v) => {
      const dot = v.ax * v.bx + v.ay * v.by + v.az * v.bz;
      return [{ s: "a·b = " }, { s: `${v.ax}·${v.bx}`, c: "sky", label: "x" }, { s: " + " }, { s: `${v.ay}·${v.by}`, c: "terra", label: "y" }, { s: " + " }, { s: `${v.az}·${v.bz}`, c: "accent", label: "z" }, { s: ` = ${dot}`, c: "lavender", label: dot === 0 ? "¡perpendiculares!" : "producto punto" }];
    },
    outputs: (v) => {
      const a = [v.ax, v.ay, v.az], b = [v.bx, v.by, v.bz];
      const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const na = norm(a), nb = norm(b);
      const ang = na && nb ? (Math.acos(Math.max(-1, Math.min(1, dot / (na * nb)))) * 180) / Math.PI : NaN;
      const cr = cross(a, b);
      return [
        { label: "|a|  ·  |b|", value: `${fmt(na)}  ·  ${fmt(nb)}`, c: "sky" },
        { label: "Ángulo entre ellos", value: `${fmt(ang, 1)}°`, c: "lavender" },
        { label: "a × b", value: `(${cr.join(", ")})`, c: "accent" },
      ];
    },
    render: (v) => {
      const a = [v.ax, v.ay, v.az], b = [v.bx, v.by, v.bz];
      const s = [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
      const cr = cross(a, b);
      const ncr = norm(cr);
      const crs = ncr > 6 ? cr.map((c) => (c * 6) / ncr) : cr;
      const O = P3(0, 0, 0);
      return (
        <g>
          {/* piso con cuadrícula */}
          {Array.from({ length: 9 }, (_, i) => {
            const k = i - 4;
            const [ax, ay] = P3(k, -4, 0), [bx, by] = P3(k, 4, 0), [cx, cy] = P3(-4, k, 0), [dx, dy] = P3(4, k, 0);
            return (
              <g key={i}>
                <line x1={ax} y1={ay} x2={bx} y2={by} stroke="rgb(var(--text) / 0.07)" />
                <line x1={cx} y1={cy} x2={dx} y2={dy} stroke="rgb(var(--text) / 0.07)" />
              </g>
            );
          })}
          {[
            [P3(5, 0, 0), "x"],
            [P3(0, 5, 0), "y"],
            [P3(0, 0, 5), "z"],
          ].map(([p, l]) => (
            <g key={l as string}>
              <line x1={O[0]} y1={O[1]} x2={(p as number[])[0]} y2={(p as number[])[1]} stroke={C.dim} strokeWidth={1.1} markerEnd="url(#lab-ar-dim)" />
              <text x={(p as number[])[0] + 3} y={(p as number[])[1] + 4} fontSize={10} fill={C.dim}>
                {l as string}
              </text>
            </g>
          ))}
          <Vec3 v={s} c="lavender" label="a+b" dash />
          {ncr > 0 && <Vec3 v={crs} c="accent" label="a×b" />}
          <Vec3 v={a} c="sky" label="a" />
          <Vec3 v={b} c="terra" label="b" />
          <rect x={232} y={14} width={80} height={52} rx={8} fill={C.surface} stroke={C.line} />
          <text x={240} y={30} fontSize={9} fill={C.sky} fontWeight={600}>a = ({a.join(", ")})</text>
          <text x={240} y={44} fontSize={9} fill={C.terra} fontWeight={600}>b = ({b.join(", ")})</text>
          <text x={240} y={58} fontSize={9} fill={C.lavender} fontWeight={600}>a+b = ({s.join(", ")})</text>
        </g>
      );
    },
    insight: (v) => {
      const dot = v.ax * v.bx + v.ay * v.by + v.az * v.bz;
      return dot === 0 ? "a·b = 0: los vectores son perpendiculares. Fíjate que a×b (verde) es perpendicular a los dos." : dot > 0 ? "a·b > 0: el ángulo es agudo (apuntan hacia el mismo lado). a×b siempre sale perpendicular a ambos." : "a·b < 0: el ángulo es obtuso (apuntan hacia lados opuestos).";
    },
  },

  "fis-termo": {
    title: "Hervir agua en la cocina",
    hint: "Cambia la cantidad de agua, la potencia y la temperatura inicial, y simula.",
    vars: [
      { key: "m", label: "Agua en la olla", min: 0.5, max: 3, step: 0.25, value: 1, unit: "kg" },
      { key: "P", label: "Potencia de la cocina", min: 500, max: 3000, step: 100, value: 2000, unit: "W" },
      { key: "T0", label: "Temperatura inicial", min: 5, max: 40, step: 1, value: 20, unit: "°C" },
    ],
    formula: (v) => {
      const Q = v.m * CW * (100 - v.T0);
      return [{ s: "Q = " }, { s: fmt(v.m), c: "sky", label: "masa (kg)" }, { s: " · 4186 · " }, { s: `${100 - v.T0}`, c: "terra", label: "ΔT (°C)" }, { s: ` = ${fmt(Q / 1000, 0)} kJ`, c: "lavender", label: `t = Q/P ≈ ${fmt(Q / v.P / 60, 1)} min` }];
    },
    outputs: (v) => {
      const tb = (v.m * CW * (100 - v.T0)) / v.P;
      return [
        { label: "Tiempo hasta hervir", value: `${Math.floor(tb / 60)} min ${Math.round(tb % 60)} s`, c: "terra" },
        { label: "Energía para llegar a 100 °C", value: `${fmt((v.m * CW * (100 - v.T0)) / 1000, 0)} kJ`, c: "lavender" },
        { label: "Para evaporarla toda", value: `${fmt((v.m * LV) / v.P / 60, 0)} min más`, c: "sky" },
      ];
    },
    animate: 6,
    render: (v, t) => {
      const tb = (v.m * CW * (100 - v.T0)) / v.P;
      const tmax = tb * 1.6;
      const T = t * tmax;
      const temp = Math.min(100, v.T0 + (v.P * T) / (v.m * CW));
      const boiling = T > tb;
      const evap = boiling ? Math.min(v.m, (v.P * (T - tb)) / LV) : 0;
      const level = Math.max(0.05, (v.m - evap) / 3);
      // gráfica T–t
      const gx = 178, gy = 150, gw = 128, gh = 110;
      const X = (s: number) => gx + (s / tmax) * gw;
      const Y = (c: number) => gy - (c / 110) * gh;
      const curve = `M${X(0)} ${Y(v.T0)} L${X(Math.min(T, tb))} ${Y(Math.min(temp, 100))}${boiling ? ` L${X(T)} ${Y(100)}` : ""}`;
      return (
        <g>
          <Pot level={level * 1.6} temp={temp} boiling={boiling} power={v.P} />
          {/* termómetro */}
          <rect x={150} y={40} width={9} height={90} rx={4.5} fill={C.surface} stroke={C.line} />
          <rect x={152} y={128 - (temp / 110) * 86} width={5} height={(temp / 110) * 86} rx={2.5} fill="#E8553A" />
          <circle cx={154.5} cy={134} r={7} fill="#E8553A" />
          {/* gráfica */}
          <line x1={gx} y1={gy} x2={gx + gw} y2={gy} stroke={C.dim} />
          <line x1={gx} y1={gy} x2={gx} y2={gy - gh} stroke={C.dim} />
          <line x1={gx} y1={Y(100)} x2={gx + gw} y2={Y(100)} stroke={C.terra} strokeDasharray="3 3" strokeOpacity={0.6} />
          <text x={gx - 3} y={Y(100) + 3} fontSize={8} fill={C.terra} textAnchor="end">100°</text>
          <path d={curve} stroke={C.terra} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
          <circle cx={X(T)} cy={Y(temp)} r={3.5} fill={C.terra} />
          <text x={gx + gw} y={gy + 11} fontSize={8} fill={C.dim} textAnchor="end">tiempo</text>
          {boiling && <Label x={gx + gw - 30} y={Y(100) - 6} s="meseta: hierve" c="sky" size={8} bold />}
          <Label x={84} y={22} s={`${fmt(temp, 1)} °C · ${Math.floor(T / 60)}:${String(Math.round(T % 60)).padStart(2, "0")}`} c="terra" bold />
          {boiling && <Label x={84} y={34} s={`evaporados: ${fmt(evap * 1000, 0)} g`} c="sky" size={9} />}
        </g>
      );
    },
    insight: (v) => `Al doble de agua, el doble de tiempo. Al llegar a 100 °C la temperatura se queda quieta: la energía se usa en evaporar (calor latente). Con ${v.P} W, cada kg evaporado cuesta ${fmt(LV / v.P / 60, 0)} minutos.`,
  },

  "qui-ph": {
    title: "Indicador universal en un vaso",
    hint: "Cambia la concentración de iones H⁺ y mira el color del indicador.",
    vars: [{ key: "k", label: "Concentración [H⁺] = 10^−k (elige k)", min: 0, max: 14, step: 0.5, value: 7 }],
    formula: (v) => [{ s: "pH = −log(" }, { s: `10^−${fmt(v.k, 1)}`, c: "terra", label: "[H⁺] en mol/L" }, { s: ") = " }, { s: fmt(v.k, 1), c: v.k < 7 ? "terra" : v.k > 7 ? "lavender" : "accent", label: v.k < 7 ? "ácido" : v.k > 7 ? "básico" : "neutro" }],
    outputs: (v) => [
      { label: "[H⁺]", value: `${(10 ** -v.k).toExponential(1).replace("e", "×10^").replace("+", "")} mol/L`, c: "terra" },
      { label: "Tipo", value: v.k < 6.5 ? "Ácido" : v.k > 7.5 ? "Básico" : "Neutro", c: v.k < 6.5 ? "terra" : v.k > 7.5 ? "lavender" : "accent" },
      { label: "Comparado con el agua", value: v.k === 7 ? "igual" : v.k < 7 ? `${fmt(10 ** (7 - v.k), 0)}× más ácido` : `${fmt(10 ** (v.k - 7), 0)}× más básico`, c: "dim" },
    ],
    render: (v) => {
      const col = phColor(v.k);
      const bx = (ph: number) => 24 + (ph / 14) * 272;
      return (
        <g>
          <defs>
            <linearGradient id="nv-scale" x1="0" x2="1">
              {PH_COLORS.map((c, i) => (
                <stop key={i} offset={i / 14} stopColor={c} />
              ))}
            </linearGradient>
            <linearGradient id="nv-glass" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity={0.5} />
              <stop offset="0.25" stopColor="#fff" stopOpacity={0.05} />
              <stop offset="1" stopColor="#fff" stopOpacity={0.25} />
            </linearGradient>
          </defs>
          {/* vaso de precipitados */}
          <path d="M120 24 L120 102 Q120 112 130 112 L190 112 Q200 112 200 102 L200 24" fill="none" stroke="rgb(var(--text) / 0.45)" strokeWidth={2} />
          <path d="M122 50 L198 50 L198 102 Q198 110 190 110 L130 110 Q122 110 122 102 Z" fill={col} opacity={0.85} />
          <ellipse cx={160} cy={50} rx={38} ry={3} fill="#fff" opacity={0.3} />
          <rect x={120} y={24} width={80} height={88} fill="url(#nv-glass)" />
          {[60, 75, 90].map((y) => (
            <line key={y} x1={190} y1={y} x2={198} y2={y} stroke="rgb(var(--text) / 0.35)" />
          ))}
          <Label x={160} y={86} s={`pH ${fmt(v.k, 1)}`} c="text" bold size={13} />
          {/* escala */}
          <rect x={24} y={128} width={272} height={12} rx={6} fill="url(#nv-scale)" />
          {EXAMPLES.map((e) => (
            <g key={e.s}>
              <line x1={bx(e.ph)} y1={142} x2={bx(e.ph)} y2={148} stroke={C.dim} />
              <text x={bx(e.ph)} y={158} fontSize={8.5} fill={C.dim} textAnchor="middle">
                {e.s} {e.ph}
              </text>
            </g>
          ))}
          <path d={`M${bx(v.k)} 126 l-5 -8 l10 0 z`} fill={C.text} />
          <Label x={30} y={172} s="ácido" c="terra" anchor="start" size={9} bold />
          <Label x={290} y={172} s="básico" c="lavender" anchor="end" size={9} bold />
        </g>
      );
    },
    insight: (v) => (v.k < 7 ? "Cada unidad menos de pH es 10 veces más ácido: la escala es logarítmica." : v.k > 7 ? "Por encima de 7 hay más OH⁻ que H⁺: la solución es básica (como el jabón)." : "pH 7: tantos H⁺ como OH⁻, como el agua pura."),
  },

  "pro-arreglos": {
    title: "Operaciones con una lista",
    hint: "Elige una operación y los índices, y simula.",
    vars: [
      { key: "op", label: "Operación", min: 0, max: OPS.length - 1, step: 1, value: 0, options: OPS },
      { key: "i", label: "i", min: 0, max: 4, step: 1, value: 1 },
      { key: "j", label: "j (para el corte)", min: 1, max: 5, step: 1, value: 3 },
    ],
    formula: (v) => {
      const i = v.i, j = Math.max(v.j, v.i + 1);
      const res =
        v.op === 0 ? `[${[...BASE, 55].join(", ")}]` : v.op === 1 ? `devuelve 34 → [${BASE.slice(0, 4).join(", ")}]` : v.op === 2 ? `[${[...BASE.slice(0, i), 99, ...BASE.slice(i)].join(", ")}]` : v.op === 3 ? `${BASE[i]}` : `[${BASE.slice(i, j).join(", ")}]`;
      const code = OPS[v.op].replace("i:j", `${i}:${j}`).replace("(i,", `(${i},`).replace("[i]", `[${i}]`);
      return [{ s: code.startsWith("lista") ? code : `lista.${code}`, c: "accent", label: "código" }, { s: " → " }, { s: res, c: "lavender", label: "resultado" }];
    },
    animate: 1.4,
    render: (v, t) => {
      const i = v.i, j = Math.max(v.j, v.i + 1);
      const W = 42, y = 70;
      const x = (k: number) => 12 + k * (W + 6);
      const e = 1 - (1 - t) ** 3; // easing
      const boxes: { val: number; k: number; c: "sky" | "accent" | "lavender" | "terra"; op?: number; dy?: number }[] = [];
      BASE.forEach((val, k) => {
        let pos = k, c: "sky" | "accent" | "lavender" | "terra" = "sky", op = 1, dy = 0;
        if (v.op === 1 && k === 4) {
          op = 1 - e;
          dy = -30 * e;
          c = "terra";
        }
        if (v.op === 2 && k >= i) pos = k + e;
        if (v.op === 3 && k === i) {
          c = "accent";
          dy = -10 * e;
        }
        if (v.op === 4 && k >= i && k < j) {
          c = "lavender";
          dy = -12 * e;
        }
        boxes.push({ val, k: pos, c, op, dy });
      });
      if (v.op === 0) boxes.push({ val: 55, k: 5 + (1 - e) * 1.2, c: "accent", op: e });
      if (v.op === 2) boxes.push({ val: 99, k: i, c: "accent", op: e, dy: -40 * (1 - e) });
      return (
        <g>
          <text x={22} y={30} fontSize={11} fontWeight={700} fill={C.text}>
            lista = [5, 8, 13, 21, 34]
          </text>
          {boxes.map((b, n) => (
            <g key={n} opacity={b.op ?? 1} transform={`translate(0 ${b.dy ?? 0})`}>
              <rect x={x(b.k)} y={y} width={W} height={40} rx={8} fill={SOFT[b.c]} stroke={C[b.c]} strokeWidth={1.8} />
              <text x={x(b.k) + W / 2} y={y + 25} fontSize={13} fontWeight={700} fill={C[b.c]} textAnchor="middle">
                {b.val}
              </text>
            </g>
          ))}
          {Array.from({ length: 6 }, (_, k) => (
            <text key={k} x={x(k) + W / 2} y={y + 58} fontSize={9.5} fill={C.dim} textAnchor="middle">
              [{k}]
            </text>
          ))}
          {v.op === 3 && <Arrow x1={x(i) + W / 2} y1={160} x2={x(i) + W / 2} y2={y + 64} c="accent" label={`lista[${i}] = ${BASE[i]}`} />}
          {v.op === 4 && <path d={`M${x(i)} ${y + 66} L${x(i)} ${y + 72} L${x(j) - 6} ${y + 72} L${x(j) - 6} ${y + 66}`} stroke={C.lavender} fill="none" strokeWidth={1.6} />}
          {v.op === 4 && <Label x={(x(i) + x(j) - 6) / 2} y={y + 86} s={`desde ${i} hasta ${j} (sin incluir ${j})`} c="lavender" size={9} />}
        </g>
      );
    },
    insight: (v) => ["append agrega al final: la lista crece en 1.", "pop quita y devuelve el último elemento.", "insert(i, x) mete x en la posición i y corre los demás a la derecha.", "Los índices empiezan en 0: lista[0] es el primero.", "En un corte [i:j] el índice j NO se incluye."][v.op],
  },

  "dib-cortes": {
    title: "Mueve el plano de corte",
    hint: "Desliza el plano A–A sobre la placa y elige corte total o medio corte.",
    vars: [
      { key: "p", label: "Posición del plano A–A", min: 2, max: 58, step: 1, value: 30, unit: "mm" },
      { key: "tipo", label: "Tipo de corte", min: 0, max: 1, step: 1, value: 0, options: ["Corte total", "Medio corte"] },
    ],
    formula: (v) => {
      const cut = HOLES.filter((h) => Math.abs(v.p - 30) < h.r);
      return [{ s: "A–A", c: "gold", label: `a ${v.p} mm del borde` }, { s: "  corta " }, { s: `${cut.length} agujero${cut.length === 1 ? "" : "s"}`, c: cut.length ? "accent" : "dim", label: "huecos sin rayar" }];
    },
    render: (v) => {
      const k = 1.55; // px por mm
      const tx = 20, ty = 12; // vista superior (placa 120×60 mm → escala 0.9)
      const s = 0.9;
      const sx = 20, sy = 112, H = 22 * k; // sección (espesor 22 mm)
      const chords = HOLES.map((h) => {
        const d = Math.abs(v.p - 30);
        return d < h.r ? { x0: h.x - Math.sqrt(h.r * h.r - d * d), x1: h.x + Math.sqrt(h.r * h.r - d * d) } : null;
      });
      const half = v.tipo === 1;
      const solid: [number, number][] = [];
      let cur = 0;
      chords.filter(Boolean).forEach((c) => {
        solid.push([cur, c!.x0]);
        cur = c!.x1;
      });
      solid.push([cur, 120]);
      const W = 120 * k * 0.9;
      const X = (mm: number) => sx + mm * k * 0.9;
      return (
        <g>
          <defs>
            <pattern id="nv-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="rgb(var(--text))" strokeWidth={0.9} />
            </pattern>
            <linearGradient id="nv-steel" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="rgb(var(--sky) / 0.35)" />
              <stop offset="1" stopColor="rgb(var(--sky) / 0.12)" />
            </linearGradient>
          </defs>
          {/* vista superior */}
          <rect x={tx} y={ty} width={120 * s * 1.55} height={60 * s * 1.55} rx={2} fill="url(#nv-steel)" stroke={C.text} strokeWidth={1.8} />
          {HOLES.map((h) => (
            <circle key={h.x} cx={tx + h.x * s * 1.55} cy={ty + 30 * s * 1.55} r={h.r * s * 1.55} fill={C.surface} stroke={C.text} strokeWidth={1.6} />
          ))}
          <line x1={tx - 8} y1={ty + v.p * s * 1.55} x2={tx + 120 * s * 1.55 + 8} y2={ty + v.p * s * 1.55} stroke={C.gold} strokeWidth={1.4} strokeDasharray="12 3 2 3" />
          {[tx - 8, tx + 120 * s * 1.55 + 8].map((x, n) => (
            <g key={n}>
              <line x1={x} y1={ty + v.p * s * 1.55} x2={x} y2={ty + v.p * s * 1.55 + 10} stroke={C.gold} strokeWidth={2.4} markerEnd="url(#lab-ar-gold)" />
              <text x={x + (n ? 6 : -6)} y={ty + v.p * s * 1.55 - 3} fontSize={10} fontWeight={700} fill={C.gold} textAnchor={n ? "start" : "end"}>
                A
              </text>
            </g>
          ))}
          <text x={tx + 120 * s * 1.55 + 22} y={ty + 30} fontSize={9} fill={C.dim}>vista superior</text>
          {/* sección */}
          <text x={sx} y={sy - 6} fontSize={10} fontWeight={700} fill={C.gold}>
            {half ? "MEDIO CORTE A–A" : "CORTE A–A"}
          </text>
          {solid.map(([a, b], n) => {
            const xa = X(a), xb = X(b);
            if (!half) return <rect key={n} x={xa} y={sy} width={Math.max(0, xb - xa)} height={H} fill="url(#nv-hatch)" stroke={C.text} strokeWidth={1.8} />;
            // medio corte: mitad izquierda exterior, mitad derecha rayada
            const mid = X(60);
            return (
              <g key={n}>
                {xa < mid && <rect x={xa} y={sy} width={Math.max(0, Math.min(xb, mid) - xa)} height={H} fill="url(#nv-steel)" stroke={C.text} strokeWidth={1.8} />}
                {xb > mid && <rect x={Math.max(xa, mid)} y={sy} width={Math.max(0, xb - Math.max(xa, mid))} height={H} fill="url(#nv-hatch)" stroke={C.text} strokeWidth={1.8} />}
              </g>
            );
          })}
          {half && <line x1={X(60)} y1={sy - 4} x2={X(60)} y2={sy + H + 4} stroke={C.gold} strokeDasharray="10 3 2 3" />}
          {half &&
            chords.map((c, n) =>
              c && X(c.x1) < X(60) ? (
                <g key={n}>
                  <line x1={X(c.x0)} y1={sy} x2={X(c.x0)} y2={sy + H} stroke={C.dim} strokeDasharray="4 3" />
                  <line x1={X(c.x1)} y1={sy} x2={X(c.x1)} y2={sy + H} stroke={C.dim} strokeDasharray="4 3" />
                </g>
              ) : null,
            )}
          <line x1={sx} y1={sy + H + 12} x2={sx + W} y2={sy + H + 12} stroke="none" />
        </g>
      );
    },
    insight: (v) => {
      const cut = HOLES.filter((h) => Math.abs(v.p - 30) < h.r).length;
      return cut === 0 ? "El plano no pasa por ningún agujero: la sección es maciza y se raya completa." : v.tipo === 1 ? "Medio corte: la mitad izquierda se ve por fuera (agujeros ocultos con discontinua) y la derecha en corte. Ideal para piezas simétricas." : "Los huecos que atraviesa el plano quedan en blanco; todo el material cortado se raya a 45°.";
    },
  },

  "ing-comparatives": {
    title: "Compara dos motores",
    hint: "Elige la característica y los valores de cada motor.",
    vars: [
      { key: "at", label: "Característica", min: 0, max: ATTR.length - 1, step: 1, value: 0, options: ATTR.map((a) => a.name) },
      { key: "a", label: "Motor A", min: 1, max: 10, step: 1, value: 4 },
      { key: "b", label: "Motor B", min: 1, max: 10, step: 1, value: 7 },
    ],
    formula: (v) => {
      const A = ATTR[v.at];
      const phrase = v.b === v.a ? A.eq : v.b > v.a ? `${A.more} than` : `${A.less} than`;
      return [{ s: "Motor B", c: "terra", label: "sujeto" }, { s: " is " }, { s: phrase, c: "accent", label: v.b === v.a ? "igualdad" : "comparativo" }, { s: " Motor A", c: "sky" }];
    },
    render: (v) => {
      const A = ATTR[v.at];
      const winB = v.b > v.a;
      return (
        <g>
          <Motor x={32} color="#7B9BB0" label="A" win={!winB && v.a !== v.b} />
          <Motor x={200} color="#D4A59A" label="B" win={winB} />
          {/* barras */}
          <rect x={32} y={108} width={110} height={12} rx={6} fill={C.faint} />
          <rect x={32} y={108} width={v.a * 11} height={12} rx={6} fill="rgb(var(--sky))" />
          <rect x={200} y={108} width={110} height={12} rx={6} fill={C.faint} />
          <rect x={200} y={108} width={v.b * 11} height={12} rx={6} fill="rgb(var(--terra))" />
          <Label x={87} y={134} s={`${v.a} ${A.unit}`} c="sky" bold />
          <Label x={255} y={134} s={`${v.b} ${A.unit}`} c="terra" bold />
          <rect x={20} y={146} width={280} height={26} rx={13} fill={C.surface} stroke={C.line} />
          <Label x={160} y={163} s={`Motor B is ${v.b === v.a ? A.eq : v.b > v.a ? A.more + " than" : A.less + " than"} Motor A.`} c="text" bold size={11} />
        </g>
      );
    },
    insight: (v) => {
      const A = ATTR[v.at];
      return `${A.more.startsWith("more") ? "Adjetivo largo: se usa more/less + adjetivo." : "Adjetivo corto: se agrega -er (heavier, noisier, lighter, quieter)."} Para el máximo de un grupo: «the most …» o «the …est».`;
    },
  },

  "cir-rc": {
    title: "Carga y descarga de un capacitor",
    hint: "Cambia R y C, elige carga o descarga y simula 5τ.",
    vars: [
      { key: "R", label: "Resistencia R", min: 1, max: 100, step: 1, value: 10, unit: "kΩ" },
      { key: "C", label: "Capacitor C", min: 10, max: 1000, step: 10, value: 100, unit: "µF" },
      { key: "mode", label: "Modo", min: 0, max: 1, step: 1, value: 0, options: ["Carga", "Descarga"] },
    ],
    formula: (v) => [{ s: "τ = " }, { s: `${v.R} kΩ`, c: "sky", label: "R" }, { s: " · " }, { s: `${v.C} µF`, c: "lavender", label: "C" }, { s: ` = ${fmt((v.R * v.C) / 1000, 2)} s`, c: "terra", label: "63 % en 1τ" }],
    outputs: (v) => {
      const tau = (v.R * v.C) / 1000;
      return [
        { label: "τ (constante de tiempo)", value: `${fmt(tau, 2)} s`, c: "terra" },
        { label: v.mode ? "Voltaje en 1τ" : "Voltaje en 1τ (de 9 V)", value: `${fmt(v.mode ? 9 * Math.exp(-1) : 9 * (1 - Math.exp(-1)), 2)} V`, c: "accent" },
        { label: "Prácticamente listo (5τ)", value: `${fmt(5 * tau, 1)} s`, c: "dim" },
      ];
    },
    animate: 5,
    render: (v, t) => {
      const tau = (v.R * v.C) / 1000;
      const T = t * 5; // en múltiplos de τ
      const f = (x: number) => (v.mode ? 9 * Math.exp(-x) : 9 * (1 - Math.exp(-x)));
      const vc = f(T);
      const s = RC_SC;
      const [cx, cy] = px(s, T, vc);
      const frac = Math.max(0, Math.min(1, vc / 9)); // nunca negativa (evita alturas negativas al descargar)
      const I = (v.mode ? -1 : 1) * (9 - (v.mode ? 9 - vc : vc)) / v.R; // mA
      return (
        <g>
          <defs>
            <linearGradient id="nv-cap" x1="0" x2="0" y1="1" y2="0">
              <stop offset="0" stopColor="rgb(var(--terra))" />
              <stop offset="1" stopColor="rgb(var(--terra) / 0.4)" />
            </linearGradient>
          </defs>
          {/* circuito */}
          <rect x={16} y={56} width={26} height={44} rx={4} fill={SOFT.lavender} stroke={C.lavender} />
          <text x={29} y={82} fontSize={9} fontWeight={700} fill={C.lavender} textAnchor="middle">
            {v.mode ? "—" : "9 V"}
          </text>
          <path d="M42 64 L62 64 l3 -5 l5 10 l5 -10 l5 10 l5 -10 l3 5 L118 64 L118 70 M118 98 L118 120 L29 120 L29 100" stroke={C.dim} fill="none" strokeWidth={1.8} />
          <text x={78} y={54} fontSize={9} fill={C.sky} textAnchor="middle" fontWeight={700}>
            {v.R} kΩ
          </text>
          <rect x={104} y={70} width={28} height={6} rx={1} fill={C.text} />
          <rect x={104} y={92} width={28} height={6} rx={1} fill={C.text} />
          <rect x={106} y={76} width={24} height={16} fill={SOFT.dim} />
          <rect x={106} y={92 - 16 * frac} width={24} height={16 * frac} fill="url(#nv-cap)" />
          <text x={134} y={88} fontSize={8} fill={C.lavender} fontWeight={700}>
            {v.C} µF
          </text>
          <Label x={70} y={140} s={`V = ${fmt(vc, 2)} V`} c="terra" bold />
          <Label x={70} y={154} s={`I = ${fmt(Math.abs(I), 2)} mA`} c="sky" size={9} />
          <Label x={70} y={168} s={`t = ${fmt(T * tau, 2)} s`} c="dim" size={9} />
          {/* gráfica */}
          <line x1={s.ox} y1={s.oy} x2={s.ox + 5.3 * s.sx} y2={s.oy} stroke={C.dim} markerEnd="url(#lab-ar-dim)" />
          <line x1={s.ox} y1={s.oy} x2={s.ox} y2={s.oy - 10.5 * s.sy} stroke={C.dim} markerEnd="url(#lab-ar-dim)" />
          {[1, 2, 3, 4, 5].map((n) => (
            <g key={n}>
              <line x1={px(s, n, 0)[0]} y1={s.oy} x2={px(s, n, 0)[0]} y2={s.oy + 4} stroke={C.dim} />
              <text x={px(s, n, 0)[0]} y={s.oy + 13} fontSize={8} fill={n === 1 ? C.terra : C.dim} textAnchor="middle">
                {n}τ
              </text>
            </g>
          ))}
          <path d={path(f, 0, 5, s)} stroke="rgb(var(--terra) / 0.25)" strokeWidth={2} fill="none" />
          <path d={path(f, 0, Math.max(0.001, T), s)} stroke={C.terra} strokeWidth={2.6} fill="none" />
          <line x1={px(s, 1, 0)[0]} y1={s.oy} x2={px(s, 1, f(1))[0]} y2={px(s, 1, f(1))[1]} stroke={C.terra} strokeDasharray="3 3" />
          <line x1={s.ox} y1={px(s, 1, f(1))[1]} x2={px(s, 1, f(1))[0]} y2={px(s, 1, f(1))[1]} stroke={C.terra} strokeDasharray="3 3" />
          <text x={s.ox - 3} y={px(s, 1, f(1))[1] + 3} fontSize={8} fill={C.terra} textAnchor="end">
            {v.mode ? "37 %" : "63 %"}
          </text>
          <circle cx={cx} cy={cy} r={4} fill={C.terra} />
        </g>
      );
    },
    insight: (v) => `τ = R·C = ${fmt((v.R * v.C) / 1000, 2)} s. Duplica R o C y todo tarda el doble. ${v.mode ? "Al descargarse, en 1τ le queda el 37 %." : "En 1τ llega al 63 % y en 5τ está prácticamente cargado."}`,
  },
};
