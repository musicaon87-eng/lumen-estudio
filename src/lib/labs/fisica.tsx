import type { TopicLab } from "./types";
import { Arrow, C, Label, SOFT, fmt } from "./svg";

const G = 9.8;

/* ---------- Objetos reales ---------- */
function Car({ x, y = 150, color = "#7B9BB0", spin = 0, ghost = false }: { x: number; y?: number; color?: string; spin?: number; ghost?: boolean }) {
  const op = ghost ? 0.22 : 1;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} ${y}) rotate(${spin})`}>
      <circle r={7} fill="#3A3330" />
      <circle r={3.2} fill="#C9C2B8" />
      <line x1={-3} y1={0} x2={3} y2={0} stroke="#3A3330" strokeWidth={1.2} />
    </g>
  );
  return (
    <g transform={`translate(${x - 28} 0)`} opacity={op}>
      <path d={`M2 ${y - 6} Q2 ${y - 18} 14 ${y - 19} L20 ${y - 31} Q22 ${y - 34} 27 ${y - 34} L42 ${y - 34} Q47 ${y - 34} 50 ${y - 29} L55 ${y - 20} Q62 ${y - 19} 62 ${y - 10} L62 ${y - 6} Z`} fill={color} />
      <path d={`M23 ${y - 21} L27 ${y - 30} L36 ${y - 30} L36 ${y - 21} Z M39 ${y - 21} L39 ${y - 30} L45 ${y - 30} L50 ${y - 21} Z`} fill="#EAF3F8" />
      <rect x={57} y={y - 15} width={5} height={3} rx={1} fill="#F3D58A" />
      {wheel(16)}
      {wheel(50)}
    </g>
  );
}

function Road({ y = 157, marks = [] as { x: number; label: string }[] }) {
  return (
    <g>
      <rect x={0} y={y} width={320} height={23} fill="rgb(var(--text) / 0.08)" />
      <line x1={0} y1={y + 11} x2={320} y2={y + 11} stroke="rgb(var(--text) / 0.25)" strokeDasharray="10 8" />
      {marks.map((m) => (
        <g key={m.label}>
          <line x1={m.x} y1={y} x2={m.x} y2={y + 5} stroke={C.dim} />
          <text x={m.x} y={y + 21} fontSize={7} fill={C.dim} textAnchor="middle">
            {m.label}
          </text>
        </g>
      ))}
    </g>
  );
}

function Apple({ x, y, ghost = false }: { x: number; y: number; ghost?: boolean }) {
  return (
    <g opacity={ghost ? 0.25 : 1}>
      <path d={`M${x} ${y - 6} q-1 -5 3 -7`} stroke="#6B4F3A" strokeWidth={1.4} fill="none" />
      <path d={`M${x + 1} ${y - 9} q6 -4 9 1 q-6 2 -9 -1 Z`} fill="#7A9E8E" />
      <circle cx={x - 3} cy={y} r={6.5} fill="#D9534F" />
      <circle cx={x + 3} cy={y} r={6.5} fill="#D9534F" />
      <ellipse cx={x - 3} cy={y - 2.5} rx={1.8} ry={1.2} fill="#fff" opacity={0.6} />
    </g>
  );
}

function Cart({ x, y = 150 }: { x: number; y?: number }) {
  return (
    <g>
      {/* persona empujando */}
      <circle cx={x - 40} cy={y - 50} r={6} fill="#E8C3A5" />
      <path d={`M${x - 40} ${y - 44} L${x - 42} ${y - 18} M${x - 41} ${y - 36} L${x - 22} ${y - 32} M${x - 42} ${y - 18} L${x - 48} ${y + 5} M${x - 42} ${y - 18} L${x - 34} ${y + 5}`} stroke="#4D6E84" strokeWidth={3} strokeLinecap="round" fill="none" />
      {/* carrito */}
      <path d={`M${x - 24} ${y - 34} L${x - 18} ${y - 34} L${x - 12} ${y - 8} L${x + 28} ${y - 8} L${x + 34} ${y - 30} L${x - 16} ${y - 30}`} stroke={C.text} strokeWidth={2} fill={SOFT.sky} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={x - 12 + i * 11} y1={y - 29} x2={x - 9 + i * 10} y2={y - 9} stroke={C.text} strokeWidth={0.8} opacity={0.5} />
      ))}
      <rect x={x - 4} y={y - 42} width={14} height={12} rx={2} fill="#F3D58A" />
      <rect x={x + 12} y={y - 40} width={10} height={10} rx={2} fill="#D4A59A" />
      <circle cx={x - 8} cy={y + 1} r={4} fill="#3A3330" />
      <circle cx={x + 24} cy={y + 1} r={4} fill="#3A3330" />
    </g>
  );
}

function Gauge({ cx, cy, r, value, max, label }: { cx: number; cy: number; r: number; value: number; max: number; label: string }) {
  const ang = -210 + (Math.min(value, max) / max) * 240;
  const rad = (ang * Math.PI) / 180;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.surface} stroke={C.line} strokeWidth={1.5} />
      {Array.from({ length: 7 }, (_, i) => {
        const a = ((-210 + i * 40) * Math.PI) / 180;
        return <line key={i} x1={cx + Math.cos(a) * (r - 5)} y1={cy + Math.sin(a) * (r - 5)} x2={cx + Math.cos(a) * (r - 1.5)} y2={cy + Math.sin(a) * (r - 1.5)} stroke={C.dim} strokeWidth={1} />;
      })}
      <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * (r - 7)} y2={cy + Math.sin(rad) * (r - 7)} stroke="#D9534F" strokeWidth={2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={2.5} fill={C.text} />
      <text x={cx} y={cy + r - 7} fontSize={8} fill={C.dim} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/* ---------- Laboratorios ---------- */
export const FISICA_LABS: Record<string, TopicLab> = {
  "fis-unidades": {
    title: "El velocímetro: de km/h a m/s",
    hint: "Mueve la velocidad y simula 3 segundos de viaje.",
    vars: [{ key: "kmh", label: "Velocidad del auto", min: 0, max: 120, step: 1, value: 72, unit: "km/h" }],
    formula: (v) => [{ s: `${v.kmh} km/h`, c: "sky", label: "lo que marca" }, { s: " ÷ 3,6 = " }, { s: `${fmt(v.kmh / 3.6, 1)} m/s`, c: "accent", label: "metros cada segundo" }],
    outputs: (v) => [
      { label: "En m/s", value: `${fmt(v.kmh / 3.6, 1)} m/s`, c: "accent" },
      { label: "Distancia en 3 s", value: `${fmt((v.kmh / 3.6) * 3, 1)} m`, c: "sky" },
    ],
    animate: 3,
    render: (v, t) => {
      const ms = v.kmh / 3.6;
      const scale = 2.4; // px por metro
      const x = 40 + ms * 3 * t * scale;
      return (
        <g>
          <Road marks={[0, 20, 40, 60, 80, 100].map((m) => ({ x: 40 + m * scale, label: `${m} m` }))} />
          <Car x={Math.min(x, 300)} spin={x * 8} />
          <Gauge cx={270} cy={48} r={34} value={v.kmh} max={140} label={`${v.kmh} km/h`} />
          <Label x={20} y={30} s={`t = ${fmt(t * 3, 1)} s`} c="dim" anchor="start" />
          <Label x={20} y={45} s={`recorrido: ${fmt(ms * 3 * t, 1)} m`} c="accent" anchor="start" bold />
        </g>
      );
    },
    insight: (v) => `A ${v.kmh} km/h el auto avanza ${fmt(v.kmh / 3.6, 1)} metros cada segundo. Dividir entre 3,6 sale de 3600 s / 1000 m.`,
  },

  "fis-cinematica": {
    title: "El auto que acelera (MRUV)",
    hint: "Cambia la velocidad inicial y la aceleración, luego simula 4 segundos.",
    vars: [
      { key: "v0", label: "Velocidad inicial v₀", min: 0, max: 10, step: 0.5, value: 0, unit: "m/s" },
      { key: "a", label: "Aceleración a", min: 0, max: 4, step: 0.25, value: 2, unit: "m/s²" },
    ],
    formula: (v) => [{ s: "x = ", c: "terra" }, { s: `${fmt(v.v0)}·t`, c: "sky", label: "por la velocidad inicial" }, { s: " + " }, { s: `½·${fmt(v.a)}·t²`, c: "accent", label: "por acelerar" }],
    outputs: (v) => [
      { label: "Distancia en 4 s", value: `${fmt(v.v0 * 4 + 0.5 * v.a * 16, 1)} m`, c: "terra" },
      { label: "Velocidad final", value: `${fmt(v.v0 + v.a * 4, 1)} m/s`, c: "accent" },
    ],
    animate: 4,
    render: (v, t) => {
      const T = t * 4;
      const xm = (s: number) => v.v0 * s + 0.5 * v.a * s * s;
      const scale = 230 / Math.max(20, xm(4));
      const pos = (s: number) => 40 + xm(s) * scale;
      // mini gráfica x–t
      const gx = 18, gy = 72, gw = 90, gh = 48;
      const pts = Array.from({ length: 41 }, (_, i) => {
        const s = (i / 40) * T;
        return `${i ? "L" : "M"}${gx + (s / 4) * gw} ${gy - (xm(s) / Math.max(1, xm(4))) * gh}`;
      }).join(" ");
      return (
        <g>
          <Road marks={[0, 1, 2, 3, 4].map((s) => ({ x: pos(s), label: `${s} s` }))} />
          {[0, 1, 2, 3, 4].filter((s) => s < T).map((s) => (
            <Car key={s} x={pos(s)} ghost />
          ))}
          <Car x={pos(T)} spin={pos(T) * 8} color="#D4A59A" />
          <rect x={gx - 6} y={gy - gh - 12} width={gw + 18} height={gh + 22} rx={8} fill={C.surface} stroke={C.line} />
          <line x1={gx} y1={gy} x2={gx + gw} y2={gy} stroke={C.dim} />
          <line x1={gx} y1={gy} x2={gx} y2={gy - gh} stroke={C.dim} />
          <path d={pts} stroke={C.terra} strokeWidth={2} fill="none" />
          <text x={gx + 3} y={gy - gh - 3} fontSize={7} fill={C.dim}>x (m)</text>
          <text x={gx + gw} y={gy + 8} fontSize={7} fill={C.dim} textAnchor="end">t (s)</text>
          <Label x={200} y={30} s={`t = ${fmt(T, 1)} s · x = ${fmt(xm(T), 1)} m · v = ${fmt(v.v0 + v.a * T, 1)} m/s`} c="terra" size={9} bold />
        </g>
      );
    },
    insight: (v) =>
      v.a === 0
        ? "Sin aceleración es MRU: el auto avanza lo mismo cada segundo (las «fotos» quedan igual de separadas)."
        : "Mira las «fotos» de cada segundo: quedan cada vez más separadas porque la velocidad crece. Por eso la gráfica x–t es una curva (parábola).",
  },

  "fis-newton": {
    title: "Empujar el carrito del supermercado",
    hint: "Cambia la fuerza, la masa del carrito y la fricción, y simula 3 segundos.",
    vars: [
      { key: "F", label: "Fuerza con que empujas", min: 0, max: 120, step: 5, value: 60, unit: "N" },
      { key: "m", label: "Masa del carrito (con compras)", min: 5, max: 60, step: 1, value: 20, unit: "kg" },
      { key: "f", label: "Fricción de las ruedas", min: 0, max: 50, step: 5, value: 20, unit: "N" },
    ],
    formula: (v) => {
      const net = Math.max(0, v.F - v.f);
      return [{ s: "a = (", c: "lavender" }, { s: `${v.F}`, c: "accent", label: "empuje" }, { s: " − " }, { s: `${v.f}`, c: "terra", label: "fricción" }, { s: ") / " }, { s: `${v.m}`, c: "sky", label: "masa" }, { s: ` = ${fmt(net / v.m)} m/s²`, c: "lavender" }];
    },
    outputs: (v) => {
      const a = Math.max(0, v.F - v.f) / v.m;
      return [
        { label: "Fuerza neta", value: `${Math.max(0, v.F - v.f)} N`, c: "lavender" },
        { label: "Aceleración", value: `${fmt(a)} m/s²`, c: "accent" },
        { label: "Distancia en 3 s", value: `${fmt(0.5 * a * 9, 1)} m`, c: "sky" },
      ];
    },
    animate: 3,
    render: (v, t) => {
      const a = Math.max(0, v.F - v.f) / v.m;
      const T = t * 3;
      const x = 70 + Math.min(200, 0.5 * a * T * T * 9);
      return (
        <g>
          <Road />
          <Cart x={x} y={150} />
          {v.F > 0 && <Arrow x1={x - 80} y1={92} x2={x - 80 + 10 + v.F * 0.45} y2={92} c="accent" w={3} label={`F = ${v.F} N`} />}
          {v.f > 0 && <Arrow x1={x + 40} y1={126} x2={x + 40 - 8 - v.f * 0.6} y2={126} c="terra" w={2.5} label="fricción" />}
          {a > 0 && <Arrow x1={x - 10} y1={66} x2={x - 10 + Math.min(80, a * 12)} y2={66} c="lavender" w={2} label={`a = ${fmt(a)}`} />}
          {v.F <= v.f && <Label x={160} y={40} s="La fricción gana: el carrito no se mueve" c="terra" bold />}
        </g>
      );
    },
    insight: (v) =>
      v.F <= v.f ? "Si empujas con menos fuerza que la fricción, la fuerza neta es cero: el carrito no acelera (1ª ley)." : `Con ${v.m} kg cada newton extra suma ${fmt(1 / v.m, 3)} m/s². Llena el carrito (más masa) y verás que acelera menos con la misma fuerza.`,
  },

  "fis-energia": {
    title: "La manzana que cae del árbol",
    hint: "Cambia la altura y la masa, y deja caer la manzana.",
    vars: [
      { key: "h", label: "Altura de la rama", min: 1, max: 20, step: 0.5, value: 5, unit: "m" },
      { key: "m", label: "Masa de la manzana", min: 0.1, max: 1, step: 0.05, value: 0.2, unit: "kg" },
    ],
    formula: (v) => [{ s: "v = √(2·", c: "lavender" }, { s: "9,8", c: "dim", label: "g" }, { s: "·" }, { s: `${fmt(v.h, 1)}`, c: "terra", label: "altura" }, { s: `) = ${fmt(Math.sqrt(2 * G * v.h), 1)} m/s`, c: "lavender" }],
    outputs: (v) => [
      { label: "Energía arriba (mgh)", value: `${fmt(v.m * G * v.h, 1)} J`, c: "terra" },
      { label: "Velocidad al tocar el suelo", value: `${fmt(Math.sqrt(2 * G * v.h), 1)} m/s`, c: "lavender" },
      { label: "Tiempo de caída", value: `${fmt(Math.sqrt((2 * v.h) / G), 2)} s`, c: "sky" },
    ],
    animate: 2.2,
    render: (v, t) => {
      const ground = 165;
      const top = ground - (v.h / 20) * 125;
      const tf = Math.sqrt((2 * v.h) / G);
      const T = t * tf;
      const fallen = Math.min(v.h, 0.5 * G * T * T);
      const y = top + (fallen / v.h) * (ground - top - 7);
      const frac = fallen / v.h;
      const strobe = Array.from({ length: 8 }, (_, i) => (i / 7) * tf).filter((s) => s < T);
      return (
        <g>
          <rect x={0} y={ground} width={320} height={15} fill="rgb(122 158 142 / 0.35)" />
          {/* árbol */}
          <rect x={86} y={top - 4} width={9} height={ground - top + 4} fill="#8B6B4E" rx={2} />
          <ellipse cx={92} cy={top - 6} rx={42} ry={22} fill="#7A9E8E" opacity={0.85} />
          <path d={`M95 ${top} L120 ${top}`} stroke="#8B6B4E" strokeWidth={4} />
          {strobe.map((s, i) => (
            <Apple key={i} x={125} y={top + (Math.min(v.h, 0.5 * G * s * s) / v.h) * (ground - top - 7)} ghost />
          ))}
          <Apple x={125} y={y} />
          <line x1={150} y1={top} x2={150} y2={ground} stroke={C.dim} strokeDasharray="3 3" />
          <Label x={156} y={(top + ground) / 2} s={`h = ${fmt(v.h, 1)} m`} c="terra" anchor="start" bold />
          {/* barras de energía */}
          <g transform="translate(230 40)">
            <Label x={30} y={-6} s="Energía" c="dim" size={9} />
            <rect x={0} y={0} width={24} height={110} rx={4} fill={C.faint} />
            <rect x={0} y={110 * frac} width={24} height={110 * (1 - frac)} rx={4} fill="rgb(var(--terra))" />
            <rect x={36} y={0} width={24} height={110} rx={4} fill={C.faint} />
            <rect x={36} y={110 * (1 - frac)} width={24} height={110 * frac} rx={4} fill="rgb(var(--lavender))" />
            <Label x={12} y={124} s="Ep" c="terra" bold />
            <Label x={48} y={124} s="Ec" c="lavender" bold />
          </g>
          <Label x={20} y={22} s={`t = ${fmt(T, 2)} s · v = ${fmt(G * T, 1)} m/s`} c="lavender" anchor="start" bold size={9} />
        </g>
      );
    },
    insight: (v) => `La energía potencial (${fmt(v.m * G * v.h, 1)} J) se convierte en cinética al caer. Cambia la masa: la velocidad final NO cambia, porque la masa se cancela. Las «fotos» se separan cada vez más: la manzana acelera.`,
  },
};
