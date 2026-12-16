import type { TopicLab } from "./types";
import { Arrow, C, Label, SOFT, fmt } from "./svg";

const G = 9.8;

/* ---------- Objetos reales (ilustraciones con volumen, luz y sombra) ---------- */
function Defs() {
  return (
    <defs>
      <linearGradient id="ph-sky" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="rgb(var(--sky-soft))" />
        <stop offset="1" stopColor="rgb(var(--surface))" />
      </linearGradient>
      <linearGradient id="ph-hill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="rgb(var(--accent) / 0.45)" />
        <stop offset="1" stopColor="rgb(var(--accent) / 0.15)" />
      </linearGradient>
      <linearGradient id="ph-road" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#6F6A66" />
        <stop offset="1" stopColor="#4E4A47" />
      </linearGradient>
      <linearGradient id="ph-glass" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#F4FAFD" />
        <stop offset="0.55" stopColor="#BFD6E3" />
        <stop offset="1" stopColor="#8FB0C4" />
      </linearGradient>
      <radialGradient id="ph-rim" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#C8CCD0" />
        <stop offset="1" stopColor="#8A9096" />
      </radialGradient>
      <radialGradient id="ph-apple" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#FF8A80" />
        <stop offset="0.5" stopColor="#E0453F" />
        <stop offset="1" stopColor="#A82A26" />
      </radialGradient>
      <radialGradient id="ph-leaves" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#A9C9A0" />
        <stop offset="1" stopColor="#5F8A64" />
      </radialGradient>
      <linearGradient id="ph-bark" x1="0" x2="1">
        <stop offset="0" stopColor="#6E5440" />
        <stop offset="0.5" stopColor="#8E6E52" />
        <stop offset="1" stopColor="#5E4636" />
      </linearGradient>
      <linearGradient id="ph-metal" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#E9EDF0" />
        <stop offset="1" stopColor="#9EA7AE" />
      </linearGradient>
      <linearGradient id="ph-gauge" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#3A3D42" />
        <stop offset="1" stopColor="#24262A" />
      </linearGradient>
    </defs>
  );
}

/** Fondo de exterior: cielo, sol, nubes y colinas. */
function Outdoor({ ground = 157 }: { ground?: number }) {
  return (
    <g>
      <Defs />
      <rect x={0} y={0} width={320} height={ground} fill="url(#ph-sky)" />
      <circle cx={42} cy={30} r={13} fill="#F6D98A" opacity={0.85} />
      <circle cx={42} cy={30} r={20} fill="#F6D98A" opacity={0.2} />
      {[
        [150, 26, 1],
        [228, 44, 0.8],
      ].map(([cx, cy, k], i) => (
        <g key={i} opacity={0.9} transform={`translate(${cx} ${cy}) scale(${k})`}>
          <ellipse cx={0} cy={0} rx={16} ry={7} fill="#FFFFFF" />
          <ellipse cx={-10} cy={2} rx={10} ry={6} fill="#FFFFFF" />
          <ellipse cx={11} cy={2} rx={11} ry={6} fill="#FFFFFF" />
        </g>
      ))}
      <path d={`M0 ${ground - 22} Q60 ${ground - 48} 130 ${ground - 26} T260 ${ground - 30} T320 ${ground - 24} L320 ${ground} L0 ${ground} Z`} fill="url(#ph-hill)" />
      <path d={`M0 ${ground - 10} Q90 ${ground - 26} 180 ${ground - 12} T320 ${ground - 14} L320 ${ground} L0 ${ground} Z`} fill="rgb(var(--accent) / 0.3)" />
    </g>
  );
}

function Car({ x, y = 150, color = "#7B9BB0", spin = 0, ghost = false }: { x: number; y?: number; color?: string; spin?: number; ghost?: boolean }) {
  const op = ghost ? 0.18 : 1;
  const id = color.replace("#", "");
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} ${y})`}>
      <circle r={7.6} fill="#2B2826" />
      <circle r={4.6} fill="url(#ph-rim)" />
      <g transform={`rotate(${spin})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <line key={a} x1={0} y1={0} x2={4 * Math.cos((a * Math.PI) / 180)} y2={4 * Math.sin((a * Math.PI) / 180)} stroke="#7D848A" strokeWidth={1.1} />
        ))}
      </g>
      <circle r={1.3} fill="#5C6268" />
    </g>
  );
  return (
    <g transform={`translate(${x - 31} 0)`} opacity={op}>
      <defs>
        <linearGradient id={`ph-body-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.55} />
          <stop offset="0.35" stopColor={color} stopOpacity={1} />
          <stop offset="1" stopColor={color} stopOpacity={1} />
        </linearGradient>
      </defs>
      {!ghost && <ellipse cx={33} cy={y + 7} rx={33} ry={3} fill="#000" opacity={0.18} />}
      <path d={`M2 ${y - 4} Q1 ${y - 16} 12 ${y - 18} L21 ${y - 31} Q24 ${y - 35} 30 ${y - 35} L44 ${y - 35} Q50 ${y - 35} 53 ${y - 30} L59 ${y - 19} Q67 ${y - 18} 67 ${y - 9} L67 ${y - 4} Q67 ${y} 63 ${y} L4 ${y} Q2 ${y} 2 ${y - 4} Z`} fill={`url(#ph-body-${id})`} stroke="rgb(0 0 0 / 0.18)" strokeWidth={0.6} />
      <path d={`M24 ${y - 20} L29 ${y - 31} L37 ${y - 31} L37 ${y - 20} Z M40 ${y - 20} L40 ${y - 31} L47 ${y - 31} Q49 ${y - 31} 50 ${y - 29} L54 ${y - 20} Z`} fill="url(#ph-glass)" />
      <path d={`M26 ${y - 27} L28 ${y - 30} L33 ${y - 30}`} stroke="#FFFFFF" strokeWidth={1} opacity={0.8} fill="none" />
      <line x1={38.5} y1={y - 20} x2={38.5} y2={y - 4} stroke="rgb(0 0 0 / 0.2)" strokeWidth={0.7} />
      <rect x={42} y={y - 16} width={5} height={1.4} rx={0.7} fill="rgb(0 0 0 / 0.3)" />
      <path d={`M62 ${y - 14} L67 ${y - 13} L67 ${y - 10} L61 ${y - 11} Z`} fill="#FFF3C4" />
      {!ghost && <path d={`M67 ${y - 13} L92 ${y - 18} L92 ${y - 5} L67 ${y - 10} Z`} fill="#FFF3C4" opacity={0.25} />}
      <rect x={2} y={y - 14} width={3} height={4} rx={1} fill="#E0453F" />
      <rect x={6} y={y - 7} width={58} height={2.2} rx={1} fill="rgb(0 0 0 / 0.15)" />
      {wheel(17)}
      {wheel(53)}
    </g>
  );
}

function Road({ y = 157, marks = [] as { x: number; label: string }[] }) {
  return (
    <g>
      <rect x={0} y={y} width={320} height={23} fill="url(#ph-road)" />
      <rect x={0} y={y} width={320} height={1.5} fill="#9A948E" />
      <line x1={0} y1={y + 11} x2={320} y2={y + 11} stroke="#F4EDE0" strokeWidth={1.4} strokeDasharray="12 9" opacity={0.85} />
      {marks.map((m) => (
        <g key={m.label}>
          <line x1={m.x} y1={y + 15} x2={m.x} y2={y + 19} stroke="#F4EDE0" opacity={0.7} />
          <text x={m.x} y={y + 22} fontSize={6.5} fill="#F4EDE0" opacity={0.9} textAnchor="middle">
            {m.label}
          </text>
        </g>
      ))}
    </g>
  );
}

function Apple({ x, y, ghost = false }: { x: number; y: number; ghost?: boolean }) {
  return (
    <g opacity={ghost ? 0.22 : 1}>
      <path d={`M${x} ${y - 6} q-1 -5 2.5 -7.5`} stroke="#5E4636" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d={`M${x + 1.5} ${y - 9.5} q7 -5 10.5 0.5 q-6.5 3 -10.5 -0.5 Z`} fill="#6FA06A" />
      <path d={`M${x + 2} ${y - 9.6} q4 -1 8.5 0.3`} stroke="#4E7A4B" strokeWidth={0.5} fill="none" />
      <path d={`M${x} ${y - 5} C${x - 9} ${y - 9} ${x - 12} ${y + 1} ${x - 7} ${y + 6} C${x - 4} ${y + 9} ${x - 1} ${y + 8} ${x} ${y + 7} C${x + 1} ${y + 8} ${x + 4} ${y + 9} ${x + 7} ${y + 6} C${x + 12} ${y + 1} ${x + 9} ${y - 9} ${x} ${y - 5} Z`} fill="url(#ph-apple)" />
      <ellipse cx={x - 4} cy={y - 2} rx={2.2} ry={1.4} fill="#fff" opacity={0.55} transform={`rotate(-30 ${x - 4} ${y - 2})`} />
    </g>
  );
}

function Tree({ x, top, ground }: { x: number; top: number; ground: number }) {
  return (
    <g>
      <ellipse cx={x + 4} cy={ground + 1} rx={46} ry={4} fill="#000" opacity={0.12} />
      <path d={`M${x - 5} ${ground} Q${x - 3} ${(top + ground) / 2} ${x - 4} ${top + 6} L${x + 6} ${top + 6} Q${x + 5} ${(top + ground) / 2} ${x + 7} ${ground} Z`} fill="url(#ph-bark)" />
      <path d={`M${x + 4} ${top + 8} Q${x + 24} ${top + 4} ${x + 48} ${top + 4}`} stroke="url(#ph-bark)" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {[
        [x - 22, top - 4, 22],
        [x + 2, top - 14, 26],
        [x + 26, top - 4, 20],
        [x - 8, top + 6, 18],
        [x + 16, top + 8, 16],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="url(#ph-leaves)" />
      ))}
      {[
        [x - 26, top - 6],
        [x + 18, top - 16],
        [x - 6, top + 10],
      ].map(([ax, ay], i) => (
        <circle key={i} cx={ax} cy={ay} r={3.2} fill="#E0453F" opacity={0.9} />
      ))}
    </g>
  );
}

function Shopper({ x, y, step = 0 }: { x: number; y: number; step?: number }) {
  // step: fase de la caminata (radianes); las piernas se abren y cierran al avanzar
  const sw = Math.sin(step) * 7;
  return (
    <g>
      <ellipse cx={x - 40} cy={y + 6} rx={14} ry={2.5} fill="#000" opacity={0.15} />
      {/* piernas */}
      <path d={`M${x - 42} ${y - 18} L${x - 41 - 8 + sw} ${y + 4} M${x - 41} ${y - 18} L${x - 41 + 8 - sw} ${y + 4}`} stroke="#4D6E84" strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x - 52 + sw} ${y + 5} L${x - 46 + sw} ${y + 5} M${x - 36 - sw} ${y + 5} L${x - 30 - sw} ${y + 5}`} stroke="#3A3330" strokeWidth={3} strokeLinecap="round" />
      {/* torso */}
      <path d={`M${x - 46} ${y - 44} Q${x - 40} ${y - 48} ${x - 35} ${y - 43} L${x - 37} ${y - 18} L${x - 46} ${y - 18} Z`} fill="#D4A59A" />
      {/* brazo */}
      <path d={`M${x - 38} ${y - 38} L${x - 22} ${y - 33}`} stroke="#E8C3A5" strokeWidth={3.2} strokeLinecap="round" />
      {/* cabeza */}
      <circle cx={x - 40} cy={y - 52} r={6.5} fill="#E8C3A5" />
      <path d={`M${x - 46.5} ${y - 53} Q${x - 41} ${y - 62} ${x - 33.5} ${y - 54} Q${x - 38} ${y - 57} ${x - 46.5} ${y - 53} Z`} fill="#5E4636" />
    </g>
  );
}

function Cart({ x, y = 150, step = 0, spin = 0 }: { x: number; y?: number; step?: number; spin?: number }) {
  return (
    <g>
      <Shopper x={x} y={y} step={step} />
      <ellipse cx={x + 8} cy={y + 6} rx={26} ry={2.5} fill="#000" opacity={0.15} />
      {/* productos */}
      <rect x={x - 6} y={y - 46} width={13} height={17} rx={2} fill="#F3D58A" />
      <rect x={x - 5} y={y - 42} width={11} height={4} fill="#E3A35E" />
      <rect x={x + 9} y={y - 41} width={10} height={12} rx={2} fill="#D4A59A" />
      <ellipse cx={x + 24} cy={y - 34} rx={6} ry={5} fill="#7A9E8E" />
      {/* canasta */}
      <path d={`M${x - 24} ${y - 35} L${x - 17} ${y - 35} L${x - 11} ${y - 9} L${x + 29} ${y - 9} L${x + 35} ${y - 31} L${x - 15} ${y - 31}`} stroke="url(#ph-metal)" strokeWidth={2.6} fill="rgb(200 210 218 / 0.25)" strokeLinejoin="round" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={x - 13 + i * 10} y1={y - 30} x2={x - 10 + i * 9.6} y2={y - 10} stroke="#AEB6BC" strokeWidth={0.8} />
      ))}
      <line x1={x - 13} y1={y - 20} x2={x + 32} y2={y - 20} stroke="#AEB6BC" strokeWidth={0.8} />
      <path d={`M${x - 11} ${y - 9} L${x - 8} ${y - 2} L${x + 26} ${y - 2}`} stroke="url(#ph-metal)" strokeWidth={2} fill="none" />
      {[x - 7, x + 24].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y + 1.5} r={4.2} fill="#2B2826" />
          <line x1={cx} y1={y + 1.5} x2={cx + 3.4 * Math.cos(spin)} y2={y + 1.5 + 3.4 * Math.sin(spin)} stroke="#AEB6BC" strokeWidth={1} />
          <circle cx={cx} cy={y + 1.5} r={1.6} fill="#AEB6BC" />
        </g>
      ))}
    </g>
  );
}

/** Pasillo de supermercado: piso de baldosas y estantes con productos. */
function Store({ ground = 157 }: { ground?: number }) {
  const colors = ["#D4A59A", "#F3D58A", "#7A9E8E", "#7B9BB0", "#B8A9C9"];
  return (
    <g>
      <Defs />
      <rect x={0} y={0} width={320} height={ground} fill="rgb(var(--surface-2))" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={0} y={28 + r * 34} width={320} height={3} fill="rgb(var(--text) / 0.15)" />
          {Array.from({ length: 26 }, (_, k) => (
            <rect key={k} x={4 + k * 12.3} y={10 + r * 34} width={9} height={18 - ((k * 7 + r * 3) % 6)} rx={1.5} fill={colors[(k + r) % colors.length]} opacity={0.55} transform={`translate(0 ${(k * 7 + r * 3) % 6})`} />
          ))}
        </g>
      ))}
      <rect x={0} y={ground} width={320} height={23} fill="rgb(var(--surface-3))" />
      {Array.from({ length: 14 }, (_, k) => (
        <line key={k} x1={k * 24} y1={ground} x2={k * 24 - 10} y2={180} stroke="rgb(var(--text) / 0.08)" />
      ))}
    </g>
  );
}

function Gauge({ cx, cy, r, value, max, label }: { cx: number; cy: number; r: number; value: number; max: number; label: string }) {
  const ang = -210 + (Math.min(value, max) / max) * 240;
  const rad = (ang * Math.PI) / 180;
  return (
    <g>
      <circle cx={cx} cy={cy + 2} r={r} fill="#000" opacity={0.15} />
      <circle cx={cx} cy={cy} r={r} fill="url(#ph-gauge)" stroke="#8A9096" strokeWidth={2} />
      {Array.from({ length: 7 }, (_, i) => {
        const a = ((-210 + i * 40) * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={cx + Math.cos(a) * (r - 6)} y1={cy + Math.sin(a) * (r - 6)} x2={cx + Math.cos(a) * (r - 2)} y2={cy + Math.sin(a) * (r - 2)} stroke="#F4EDE0" strokeWidth={1.2} />
            <text x={cx + Math.cos(a) * (r - 12)} y={cy + Math.sin(a) * (r - 12) + 2.5} fontSize={6} fill="#F4EDE0" textAnchor="middle">
              {Math.round((max / 6) * i)}
            </text>
          </g>
        );
      })}
      <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * (r - 6)} y2={cy + Math.sin(rad) * (r - 6)} stroke="#FF6B5E" strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={3} fill="#C8CCD0" />
      <text x={cx} y={cy + r - 6} fontSize={7.5} fontWeight={700} fill="#F4EDE0" textAnchor="middle">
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
          <Outdoor />
          <Road marks={[0, 20, 40, 60, 80, 100].map((m) => ({ x: 40 + m * scale, label: `${m} m` }))} />
          <Car x={Math.min(x, 300)} spin={x * 8} />
          <Gauge cx={270} cy={48} r={34} value={v.kmh} max={120} label={`${v.kmh} km/h`} />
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
          <Outdoor />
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
      const d = 0.5 * a * T * T; // metros recorridos
      const dEnd = 0.5 * a * 9; // metros al final de los 3 s
      // Escala del piso: lo recorrido en 3 s ocupa casi todo el pasillo (mínimo 3 m de regla)
      const span = Math.max(3, dEnd);
      const pxm = 200 / span;
      const x = 78 + d * pxm;
      const vNow = a * T;
      const stepM = span > 12 ? Math.ceil(span / 4 / 5) * 5 : span > 6 ? 2 : span > 3 ? 1 : 0.5;
      const marks = Array.from({ length: Math.floor(span / stepM) + 1 }, (_, k) => k * stepM);
      return (
        <g>
          <Store />
          {/* regla del piso en metros */}
          {marks.map((m) => (
            <g key={m}>
              <line x1={78 + m * pxm} y1={166} x2={78 + m * pxm} y2={172} stroke="rgb(var(--text) / 0.35)" />
              <text x={78 + m * pxm} y={179} fontSize={7} textAnchor="middle" fill="rgb(var(--text-dim))">{fmt(m, stepM < 1 ? 1 : 0)} m</text>
            </g>
          ))}
          {/* líneas de velocidad detrás del carrito */}
          {vNow > 0.3 && [0, 1, 2].map((k) => <line key={k} x1={x - 58 - k * 6 - vNow * 2} y1={118 + k * 9} x2={x - 58 - k * 6} y2={118 + k * 9} stroke="rgb(var(--text) / 0.18)" strokeWidth={1.5} strokeLinecap="round" />)}
          <Cart x={x} y={150} step={d * pxm * 0.25} spin={(d * pxm) / 4.2} />
          <Label x={250} y={22} s={`t = ${fmt(T, 1)} s · d = ${fmt(d, 1)} m · v = ${fmt(vNow, 1)} m/s`} c="lavender" size={8.5} bold />
          {v.F > 0 && <Arrow x1={Math.max(2, x - 80)} y1={92} x2={Math.max(2, x - 80) + 10 + v.F * 0.45} y2={92} c="accent" w={3} label={`F = ${v.F} N`} />}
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
          <Outdoor ground={ground} />
          <rect x={0} y={ground} width={320} height={15} fill="rgb(var(--accent) / 0.45)" />
          {Array.from({ length: 40 }, (_, k) => (
            <path key={k} d={`M${k * 8 + 2} ${ground + 2} l1.5 -5 l1.5 5`} stroke="rgb(var(--accent-deep) / 0.5)" strokeWidth={0.8} fill="none" />
          ))}
          <Tree x={92} top={top} ground={ground} />
          {strobe.map((s, i) => (
            <Apple key={i} x={142} y={top + (Math.min(v.h, 0.5 * G * s * s) / v.h) * (ground - top - 7)} ghost />
          ))}
          <Apple x={142} y={y} />
          <line x1={166} y1={top} x2={166} y2={ground} stroke={C.dim} strokeDasharray="3 3" />
          <Label x={172} y={(top + ground) / 2} s={`h = ${fmt(v.h, 1)} m`} c="terra" anchor="start" bold />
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
