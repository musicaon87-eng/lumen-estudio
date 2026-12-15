import type { TopicLab } from "./types";
import { Arrow, Box, C, Label, SOFT, fmt } from "./svg";

function Led({ x, y, glow }: { x: number; y: number; glow: number }) {
  const g = Math.max(0, Math.min(1, glow));
  return (
    <g>
      {g > 0.02 && <circle cx={x} cy={y} r={10 + g * 16} fill="#FF6B6B" opacity={0.15 + g * 0.35} />}
      <path d={`M${x - 8} ${y + 8} L${x - 8} ${y - 2} A8 8 0 0 1 ${x + 8} ${y - 2} L${x + 8} ${y + 8} Z`} fill={g > 0.02 ? "#FF5A5A" : "#C98A8A"} stroke="#9E4A4A" />
      <line x1={x - 4} y1={y + 8} x2={x - 4} y2={y + 18} stroke="#9AA0A6" strokeWidth={2} />
      <line x1={x + 4} y1={y + 8} x2={x + 4} y2={y + 14} stroke="#9AA0A6" strokeWidth={2} />
    </g>
  );
}

function Flow({ d, speed, id }: { d: string; speed: number; id: string }) {
  if (speed <= 0) return null;
  const dur = Math.max(0.5, 6 / speed);
  return (
    <g>
      <path id={id} d={d} fill="none" />
      {Array.from({ length: 8 }, (_, k) => (
        <circle key={`${dur}-${k}`} r={2.6} fill="rgb(var(--accent-deep))">
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${-(k * dur) / 8}s`}>
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  );
}

/** Potencia en cada resistencia con la batería de 9 V. */
function powers(v: Record<string, number>): [number, number] {
  if (v.mode === 1) return [81 / v.r1, 81 / v.r2];
  const I = 9 / (v.r1 + v.r2);
  return [I * I * v.r1, I * I * v.r2];
}

const resistor = (x: number, y: number, vertical = false) =>
  vertical ? `M${x} ${y} l0 6 l-6 3 l12 6 l-12 6 l12 6 l-12 6 l6 3 l0 6` : `M${x} ${y} l6 0 l3 -6 l6 12 l6 -12 l6 12 l6 -12 l3 6 l6 0`;

export const CIRCUITOS_LABS: Record<string, TopicLab> = {
  "cir-magnitudes": {
    title: "Una lámpara: potencia y costo",
    hint: "Cambia voltaje, corriente y horas de uso.",
    vars: [
      { key: "V", label: "Voltaje", min: 1, max: 24, step: 1, value: 12, unit: "V" },
      { key: "I", label: "Corriente", min: 0.1, max: 5, step: 0.1, value: 2, unit: "A" },
      { key: "hrs", label: "Horas encendida al día", min: 1, max: 12, step: 1, value: 4, unit: "h" },
    ],
    formula: (v) => [{ s: "P = " }, { s: `${v.V} V`, c: "lavender", label: "voltaje" }, { s: " · " }, { s: `${fmt(v.I, 1)} A`, c: "sky", label: "corriente" }, { s: ` = ${fmt(v.V * v.I, 1)} W`, c: "accent", label: "potencia" }],
    outputs: (v) => {
      const kwhMes = (v.V * v.I * v.hrs * 30) / 1000;
      const P = v.V * v.I;
      return [
        { label: "Estado (lámpara 12 V · 24 W)", value: P > 36 || v.V > 15 ? "Se funde" : P > 26 ? "Al límite" : P < 6 ? "Brilla poco" : "Funciona", c: P > 36 || v.V > 15 ? "terra" : P > 26 ? "gold" : "accent" },
        { label: "Potencia", value: `${fmt(v.V * v.I, 1)} W`, c: "accent" },
        { label: "Energía al mes", value: `${fmt(kwhMes, 2)} kWh`, c: "sky" },
        { label: "Costo al mes (150 $/kWh)", value: `$${fmt(kwhMes * 150, 0)}`, c: "terra" },
      ];
    },
    render: (v) => {
      const P = v.V * v.I;
      const glow = Math.min(1, P / 80);
      return (
        <g>
          <rect x={30} y={60} width={50} height={70} rx={6} fill={SOFT.lavender} stroke={C.lavender} />
          <Label x={55} y={100} s={`${v.V} V`} c="lavender" bold />
          <path id="lp" d="M80 75 L210 75 L210 115 L80 115" fill="none" stroke={C.dim} strokeWidth={2.5} />
          <Flow d="M80 75 L210 75 L210 115 L80 115" speed={v.I * 2} id="flow-mag" />
          <circle cx={235} cy={95} r={20 + glow * 25} fill="#F3D58A" opacity={0.15 + glow * 0.5} />
          <circle cx={235} cy={95} r={18} fill={glow > 0.05 ? "#F7E3A1" : C.faint} stroke={C.dim} />
          <path d="M228 100 q7 -14 14 0" stroke="#C99A2E" fill="none" strokeWidth={1.5} />
          <Label x={150} y={66} s={`I = ${fmt(v.I, 1)} A`} c="sky" bold />
          <Label x={235} y={140} s={`${fmt(P, 1)} W`} c="accent" size={12} bold />
        </g>
      );
    },
    insight: (v) => {
      const P = v.V * v.I;
      const costo = `Usarla ${v.hrs} h diarias cuesta unos $${fmt(((v.V * v.I * v.hrs * 30) / 1000) * 150, 0)} al mes.`;
      if (v.V > 15 || P > 36) return `Se funde: la lámpara es de 12 V y 24 W; con ${fmt(P, 0)} W el filamento se calienta de más y se corta. ${costo}`;
      if (P > 26) return `Funciona, pero al límite: ${fmt(P, 0)} W supera los 24 W nominales y la lámpara durará menos. ${costo}`;
      if (P < 6) return `Brilla poco: con ${fmt(P, 1)} W el filamento casi no se calienta. ${costo}`;
      return `Funciona ✔: ${fmt(P, 1)} W, dentro de los 24 W para los que está hecha. ${costo}`;
    },
  },

  "cir-ohm": {
    title: "LED con resistencia",
    hint: "Cambia el voltaje de la batería y la resistencia. El LED rojo necesita ~2 V.",
    vars: [
      { key: "V", label: "Batería", min: 3, max: 12, step: 0.5, value: 9, unit: "V" },
      { key: "R", label: "Resistencia", min: 47, max: 1000, step: 1, value: 390, unit: "Ω" },
    ],
    formula: (v) => {
      const I = Math.max(0, ((v.V - 2) / v.R) * 1000);
      return [{ s: "I = (" }, { s: `${fmt(v.V, 1)}`, c: "lavender", label: "batería" }, { s: " − 2) / " }, { s: `${v.R}`, c: "terra", label: "resistencia" }, { s: ` = ${fmt(I, 1)} mA`, c: "sky", label: "corriente" }];
    },
    outputs: (v) => {
      const I = Math.max(0, ((v.V - 2) / v.R) * 1000);
      return [
        { label: "Corriente", value: `${fmt(I, 1)} mA`, c: "sky" },
        { label: "Estado del LED", value: I > 30 ? "¡Se quema!" : I > 20 ? "Al límite" : I < 2 ? "Muy tenue" : "Funciona ✔", c: I > 30 ? "terra" : I > 20 ? "gold" : "accent" },
        { label: "Potencia en R", value: `${fmt(((I / 1000) ** 2) * v.R * 1000, 0)} mW`, c: "dim" },
      ];
    },
    render: (v) => {
      const I = Math.max(0, ((v.V - 2) / v.R) * 1000);
      const burn = I > 30;
      return (
        <g>
          <rect x={20} y={70} width={44} height={60} rx={5} fill={SOFT.lavender} stroke={C.lavender} />
          <Label x={42} y={104} s={`${fmt(v.V, 1)} V`} c="lavender" bold />
          <path d="M64 80 L110 80" stroke={C.dim} strokeWidth={2.2} fill="none" />
          <path d={resistor(110, 80)} stroke={C.terra} strokeWidth={2.2} fill="none" />
          <Label x={133} y={68} s={`${v.R} Ω`} c="terra" bold />
          <path d="M158 80 L232 80 L232 92" stroke={C.dim} strokeWidth={2.2} fill="none" />
          <Led x={236} y={104} glow={burn ? 0 : I / 25} />
          <path d="M236 122 L236 150 L42 150 L42 130" stroke={C.dim} strokeWidth={2.2} fill="none" />
          <Flow d="M64 80 L232 80 L236 150 L42 150" speed={Math.min(8, I / 4)} id="flow-ohm" />
          {burn && <Label x={236} y={70} s="¡demasiada corriente!" c="terra" bold size={9} />}
          <Label x={150} y={170} s={`I = ${fmt(I, 1)} mA`} c="sky" bold size={11} />
        </g>
      );
    },
    insight: (v) => {
      const I = ((v.V - 2) / v.R) * 1000;
      const rMin = fmt((v.V - 2) / 0.02, 0);
      const pR = ((I / 1000) ** 2) * v.R;
      const calor = pR > 0.25 ? ` Además la resistencia disipa ${fmt(pR, 2)} W (más de ¼ W): se calienta.` : "";
      if (I > 30) return `Se quema: I = (${fmt(v.V, 1)} − 2) / ${v.R} = ${fmt(I, 0)} mA y un LED aguanta como máximo 30 mA. Sugerencia: usa al menos ${rMin} Ω.${calor}`;
      if (I > 20) return `Funciona, pero al límite: ${fmt(I, 0)} mA es más que los 20 mA recomendados; dura menos. Sugerencia: unos ${rMin} Ω.${calor}`;
      if (I < 2) return `Enciende muy poco: con ${v.R} Ω solo pasan ${fmt(I, 1)} mA. Baja la resistencia.`;
      return `Funciona ✔: ${fmt(I, 1)} mA, dentro de lo seguro. Para exactamente 20 mA con ${fmt(v.V, 1)} V usarías ${rMin} Ω (V = I·R).`;
    },
  },

  "cir-serie-paralelo": {
    title: "Serie vs. paralelo con dos LED",
    hint: "Cambia la conexión y las resistencias (batería de 9 V).",
    vars: [
      { key: "mode", label: "Conexión", min: 0, max: 1, step: 1, value: 0, options: ["Serie", "Paralelo"] },
      { key: "r1", label: "R₁", min: 100, max: 1000, step: 10, value: 220, unit: "Ω" },
      { key: "r2", label: "R₂", min: 100, max: 1000, step: 10, value: 220, unit: "Ω" },
    ],
    formula: (v) => (v.mode === 0 ? [{ s: "R = " }, { s: `${v.r1}`, c: "terra", label: "R₁" }, { s: " + " }, { s: `${v.r2}`, c: "terra", label: "R₂" }, { s: ` = ${v.r1 + v.r2} Ω`, c: "accent" }] : [{ s: "1/R = 1/" }, { s: `${v.r1}`, c: "terra", label: "R₁" }, { s: " + 1/" }, { s: `${v.r2}`, c: "terra", label: "R₂" }, { s: ` → R = ${fmt((v.r1 * v.r2) / (v.r1 + v.r2), 0)} Ω`, c: "accent" }]),
    outputs: (v) => {
      const Req = v.mode === 0 ? v.r1 + v.r2 : (v.r1 * v.r2) / (v.r1 + v.r2);
      return [
        { label: "R equivalente", value: `${fmt(Req, 0)} Ω`, c: "accent" },
        { label: "Corriente total", value: `${fmt((9 / Req) * 1000, 1)} mA`, c: "sky" },
        v.mode === 0 ? { label: "Corriente en cada R", value: "la misma", c: "dim" } : { label: "I₁ / I₂", value: `${fmt((9 / v.r1) * 1000, 0)} / ${fmt((9 / v.r2) * 1000, 0)} mA`, c: "dim" },
        (() => {
          const [p1, p2] = powers(v);
          const max = Math.max(p1, p2);
          return { label: "Estado (¼ W cada una)", value: max > 0.5 ? "Se quema" : max > 0.25 ? "Se calienta" : "Funciona ✔", c: max > 0.5 ? ("terra" as const) : max > 0.25 ? ("gold" as const) : ("accent" as const) };
        })(),
      ];
    },
    render: (v) => {
      if (v.mode === 0) {
        const I = (9 / (v.r1 + v.r2)) * 1000;
        return (
          <g>
            <Box x={18} y={70} w={40} h={50} c="lavender" label="9 V" />
            <path d="M58 80 L80 80" stroke={C.dim} strokeWidth={2} />
            <path d={resistor(80, 80)} stroke={C.terra} strokeWidth={2.2} fill="none" />
            <path d="M128 80 L160 80" stroke={C.dim} strokeWidth={2} />
            <path d={resistor(160, 80)} stroke={C.terra} strokeWidth={2.2} fill="none" />
            <path d="M208 80 L290 80 L290 150 L38 150 L38 120" stroke={C.dim} strokeWidth={2} fill="none" />
            <Flow d="M58 80 L290 80 L290 150 L38 150" speed={I / 4} id="flow-sp" />
            <Label x={104} y={66} s={`R₁ ${v.r1}`} c="terra" bold />
            <Label x={184} y={66} s={`R₂ ${v.r2}`} c="terra" bold />
            <Label x={160} y={170} s={`un solo camino · I = ${fmt(I, 1)} mA`} c="sky" bold />
          </g>
        );
      }
      const i1 = (9 / v.r1) * 1000, i2 = (9 / v.r2) * 1000;
      return (
        <g>
          <Box x={18} y={70} w={40} h={50} c="lavender" label="9 V" />
          <path d="M58 80 L100 80 L100 50 L130 50 M100 80 L100 120 L130 120 M178 50 L220 50 L220 120 L178 120 M220 85 L290 85 L290 150 L38 150 L38 120" stroke={C.dim} strokeWidth={2} fill="none" />
          <path d={resistor(130, 50)} stroke={C.terra} strokeWidth={2.2} fill="none" />
          <path d={resistor(130, 120)} stroke={C.terra} strokeWidth={2.2} fill="none" />
          <Flow d="M100 80 L100 50 L220 50" speed={i1 / 6} id="flow-p1" />
          <Flow d="M100 80 L100 120 L220 120" speed={i2 / 6} id="flow-p2" />
          <Label x={154} y={40} s={`R₁ ${v.r1} · ${fmt(i1, 0)} mA`} c="terra" bold size={9} />
          <Label x={154} y={140} s={`R₂ ${v.r2} · ${fmt(i2, 0)} mA`} c="terra" bold size={9} />
          <Label x={250} y={170} s={`total ${fmt(i1 + i2, 0)} mA`} c="sky" bold />
        </g>
      );
    },
    insight: (v) => {
      const [p1, p2] = powers(v);
      const base = v.mode === 0 ? "En serie las resistencias se suman y la corriente es la misma en todo el circuito." : "En paralelo cada rama tiene los 9 V; por la de menor resistencia pasa más corriente y la R total es menor que la menor.";
      const worst = p1 >= p2 ? { n: "R₁", p: p1, r: v.r1 } : { n: "R₂", p: p2, r: v.r2 };
      if (worst.p > 0.5) return `${base} ¡${worst.n} se quema! Disipa P = ${v.mode === 1 ? "V²/R" : "I²·R"} = ${fmt(worst.p, 2)} W, el doble de lo que aguanta una resistencia de ¼ W. Sugerencia: usa valores mayores o resistencias de 1 W.`;
      if (worst.p > 0.25) return `${base} Cuidado: ${worst.n} disipa ${fmt(worst.p, 2)} W (más de ¼ W) y se calienta.`;
      return `${base} Funciona ✔: ninguna resistencia pasa de ${fmt(Math.max(p1, p2) * 1000, 0)} mW.`;
    },
  },

  "cir-kirchhoff": {
    title: "Corrientes en un nodo",
    hint: "Cambia la corriente que entra y la de la rama 1.",
    vars: [
      { key: "iin", label: "Corriente que entra", min: 1, max: 20, step: 1, value: 15, unit: "A" },
      { key: "i1", label: "Corriente rama 1 (cocina)", min: 0, max: 20, step: 1, value: 9, unit: "A" },
    ],
    formula: (v) => {
      const i1 = Math.min(v.i1, v.iin);
      return [{ s: `${v.iin}`, c: "accent", label: "entra" }, { s: " = " }, { s: `${i1}`, c: "sky", label: "rama 1" }, { s: " + " }, { s: `${v.iin - i1}`, c: "terra", label: "rama 2 (baño)" }];
    },
    outputs: (v) => [{ label: "Rama 2", value: `${v.iin - Math.min(v.i1, v.iin)} A`, c: "terra" }],
    render: (v) => {
      const i1 = Math.min(v.i1, v.iin);
      const i2 = v.iin - i1;
      return (
        <g>
          <circle cx={160} cy={95} r={8} fill={C.text} />
          <Arrow x1={30} y1={95} x2={148} y2={95} c="accent" w={2 + v.iin / 3} label={`${v.iin} A`} />
          <Arrow x1={168} y1={90} x2={280} y2={40} c="sky" w={1 + i1 / 3} label={`${i1} A`} />
          <Arrow x1={168} y1={100} x2={280} y2={150} c="terra" w={1 + i2 / 3} label={`${i2} A`} />
          <Label x={290} y={34} s="cocina" c="sky" anchor="end" size={9} />
          <Label x={290} y={168} s="baño" c="terra" anchor="end" size={9} />
          <Label x={160} y={125} s="nodo" c="dim" size={9} />
        </g>
      );
    },
    insight: () => "La carga no se acumula en el nodo: el grosor de la flecha que entra es igual a la suma de las que salen.",
  },
};
