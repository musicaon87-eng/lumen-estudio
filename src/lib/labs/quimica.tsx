import type { TopicLab } from "./types";
import { Box, C, Label, SOFT, fmt } from "./svg";

const SYM = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca"];
const NAME = ["", "Hidrógeno", "Helio", "Litio", "Berilio", "Boro", "Carbono", "Nitrógeno", "Oxígeno", "Flúor", "Neón", "Sodio", "Magnesio", "Aluminio", "Silicio", "Fósforo", "Azufre", "Cloro", "Argón", "Potasio", "Calcio"];
// Electronegatividad de Pauling (gases nobles sin valor) y radio atómico aproximado (pm)
const EN = [0, 2.2, 0, 0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0, 0.93, 1.31, 1.61, 1.9, 2.19, 2.58, 3.16, 0, 0.82, 1.0];
const RAD = [0, 53, 31, 167, 112, 87, 67, 56, 48, 42, 38, 190, 145, 118, 111, 98, 88, 79, 71, 243, 194];
const GROUP = [0, 1, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2];
const PERIOD = [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4];
const COL: Record<number, number> = { 1: 0, 2: 1, 13: 2, 14: 3, 15: 4, 16: 5, 17: 6, 18: 7 };
const shells = (e: number) => {
  const out: number[] = [];
  for (const cap of [2, 8, 8, 2]) {
    if (e <= 0) break;
    out.push(Math.min(cap, e));
    e -= cap;
  }
  return out;
};
const valence = (z: number) => (GROUP[z] <= 2 ? GROUP[z] : GROUP[z] - 10);

const BOND_ELS = [1, 6, 7, 8, 9, 11, 12, 17, 19];

export const QUIMICA_LABS: Record<string, TopicLab> = {
  "qui-atomo": {
    title: "Arma tu átomo",
    hint: "Cambia protones, neutrones y carga.",
    vars: [
      { key: "z", label: "Protones (Z)", min: 1, max: 18, step: 1, value: 6 },
      { key: "n", label: "Neutrones (N)", min: 0, max: 22, step: 1, value: 6 },
      { key: "q", label: "Carga del ion", min: -2, max: 3, step: 1, value: 0 },
    ],
    formula: (v) => [{ s: `A = ${v.z}`, c: "terra", label: "protones" }, { s: " + " }, { s: `${v.n}`, c: "dim", label: "neutrones" }, { s: ` = ${v.z + v.n}`, c: "lavender", label: "número másico" }],
    outputs: (v) => {
      const e = Math.max(0, v.z - v.q);
      return [
        { label: "Elemento", value: `${NAME[v.z]} (${SYM[v.z]})`, c: "accent" },
        { label: "Notación", value: `${SYM[v.z]}-${v.z + v.n}${v.q ? (v.q > 0 ? ` ${v.q}+` : ` ${-v.q}−`) : ""}`, c: "lavender" },
        { label: "Electrones", value: `${e}`, c: "sky" },
      ];
    },
    render: (v) => {
      const e = Math.max(0, v.z - v.q);
      const sh = shells(e);
      const cx = 115, cy = 95;
      const nuc = v.z + v.n;
      return (
        <g>
          {sh.map((_, i) => (
            <circle key={i} cx={cx} cy={cy} r={30 + i * 20} fill="none" stroke={C.line} />
          ))}
          <circle cx={cx} cy={cy} r={14 + Math.min(10, nuc / 4)} fill={SOFT.terra} stroke={C.terra} />
          {Array.from({ length: Math.min(nuc, 24) }, (_, i) => {
            const a = i * 2.4;
            const r = 3 + Math.sqrt(i) * 3.2;
            return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={3} fill={i % 2 === 0 && i / 2 < v.z ? C.terra : C.dim} />;
          })}
          {sh.flatMap((count, i) =>
            Array.from({ length: count }, (_, k) => {
              const a = (k / count) * Math.PI * 2 - Math.PI / 2;
              const r = 30 + i * 20;
              return <circle key={`${i}-${k}`} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={3.6} fill={C.accent} />;
            }),
          )}
          <Box x={225} y={40} w={80} h={88} c="accent" />
          <Label x={265} y={60} s={`${v.z + v.n}`} c="lavender" size={11} bold />
          <Label x={265} y={95} s={SYM[v.z]} c="text" size={28} bold />
          <Label x={265} y={118} s={NAME[v.z]} c="dim" size={9} />
          <Label x={230} y={60} s={`${v.z}`} c="terra" size={10} anchor="start" bold />
          {v.q !== 0 && <Label x={300} y={58} s={v.q > 0 ? `${v.q}+` : `${-v.q}−`} c="sky" size={11} anchor="end" bold />}
          <Label x={265} y={150} s={`capas: ${sh.join(" · ")}`} c="sky" size={9} />
        </g>
      );
    },
    insight: (v) => (v.q > 0 ? `Perdió ${v.q} electrón(es): es un catión.` : v.q < 0 ? `Ganó ${-v.q} electrón(es): es un anión.` : v.n !== v.z && v.z > 1 ? `Mismo elemento con ${v.n} neutrones: es el isótopo ${SYM[v.z]}-${v.z + v.n}.` : "Átomo neutro: tantos electrones como protones."),
  },

  "qui-tabla": {
    title: "Recorre la tabla periódica",
    hint: "Mueve Z y mira cómo cambian el radio y la electronegatividad.",
    vars: [{ key: "z", label: "Número atómico Z", min: 1, max: 20, step: 1, value: 11 }],
    formula: (v) => [{ s: SYM[v.z], c: "accent", label: NAME[v.z] }, { s: `  grupo ${GROUP[v.z]}`, c: "sky", label: "columna" }, { s: `  periodo ${PERIOD[v.z]}`, c: "terra", label: "fila" }],
    outputs: (v) => [
      { label: "Electrones de valencia", value: `${valence(v.z)}`, c: "accent" },
      { label: "Radio atómico", value: `${RAD[v.z]} pm`, c: "terra" },
      { label: "Electronegatividad", value: EN[v.z] ? fmt(EN[v.z]) : "— (gas noble)", c: "lavender" },
    ],
    render: (v) => (
      <g>
        {Array.from({ length: 20 }, (_, i) => {
          const z = i + 1;
          const x = 14 + COL[GROUP[z]] * 25;
          const y = 14 + (PERIOD[z] - 1) * 27;
          const on = z === v.z;
          return (
            <g key={z}>
              <rect x={x} y={y} width={23} height={25} rx={4} fill={on ? "rgb(var(--accent))" : SOFT.dim} stroke={on ? C.accent : C.line} />
              <text x={x + 11.5} y={y + 16} fontSize={9} fontWeight={700} fill={on ? "#1F1F1F" : C.text} textAnchor="middle">
                {SYM[z]}
              </text>
            </g>
          );
        })}
        {/* barras */}
        <Label x={225} y={22} s="Radio" c="terra" bold />
        <rect x={212} y={30} width={26} height={130} rx={4} fill={C.faint} />
        <rect x={212} y={160 - (RAD[v.z] / 243) * 130} width={26} height={(RAD[v.z] / 243) * 130} rx={4} fill="rgb(var(--terra))" />
        <Label x={278} y={22} s="Electroneg." c="lavender" bold />
        <rect x={265} y={30} width={26} height={130} rx={4} fill={C.faint} />
        <rect x={265} y={160 - (EN[v.z] / 4) * 130} width={26} height={(EN[v.z] / 4) * 130} rx={4} fill="rgb(var(--lavender))" />
        <circle cx={100} cy={150} r={Math.max(4, RAD[v.z] / 12)} fill={SOFT.accent} stroke={C.accent} />
        <Label x={100} y={176} s="tamaño relativo" c="dim" size={8} />
      </g>
    ),
    insight: (v) => (GROUP[v.z] === 18 ? "Gas noble: capa externa llena, casi no reacciona." : GROUP[v.z] <= 2 ? "Metal: tiende a perder electrones (baja electronegatividad, radio grande)." : "No metal / metaloide: tiende a ganar o compartir electrones."),
  },

  "qui-enlaces": {
    title: "¿Qué enlace forman?",
    hint: "Elige dos elementos y mira la diferencia de electronegatividad.",
    vars: [
      { key: "a", label: "Elemento A", min: 0, max: BOND_ELS.length - 1, step: 1, value: 5, options: BOND_ELS.map((z) => SYM[z]) },
      { key: "b", label: "Elemento B", min: 0, max: BOND_ELS.length - 1, step: 1, value: 7, options: BOND_ELS.map((z) => SYM[z]) },
    ],
    formula: (v) => {
      const A = BOND_ELS[v.a], B = BOND_ELS[v.b];
      return [{ s: "ΔEN = |" }, { s: fmt(EN[A]), c: "sky", label: SYM[A] }, { s: " − " }, { s: fmt(EN[B]), c: "terra", label: SYM[B] }, { s: `| = ${fmt(Math.abs(EN[A] - EN[B]))}`, c: "lavender" }];
    },
    outputs: (v) => {
      const d = Math.abs(EN[BOND_ELS[v.a]] - EN[BOND_ELS[v.b]]);
      return [{ label: "Tipo de enlace", value: d > 1.7 ? "Iónico" : d > 0.4 ? "Covalente polar" : "Covalente apolar", c: "accent" }];
    },
    render: (v) => {
      const A = BOND_ELS[v.a], B = BOND_ELS[v.b];
      const d = EN[A] - EN[B];
      const ionic = Math.abs(d) > 1.7;
      const shift = Math.max(-1, Math.min(1, -d / 2)); // hacia el más electronegativo
      const ex = 160 + shift * 45;
      return (
        <g>
          <circle cx={100} cy={95} r={ionic && d < 0 ? 22 : 30} fill={SOFT.sky} stroke={C.sky} strokeWidth={1.5} />
          <circle cx={220} cy={95} r={ionic && d > 0 ? 22 : 30} fill={SOFT.terra} stroke={C.terra} strokeWidth={1.5} />
          <Label x={100} y={100} s={`${SYM[A]}${ionic ? (d < 0 ? "⁺" : "⁻") : ""}`} c="sky" size={16} bold />
          <Label x={220} y={100} s={`${SYM[B]}${ionic ? (d > 0 ? "⁺" : "⁻") : ""}`} c="terra" size={16} bold />
          {ionic ? (
            <g>
              <circle cx={d < 0 ? 205 : 115} cy={64} r={4} fill={C.accent} />
              <circle cx={d < 0 ? 215 : 105} cy={64} r={4} fill={C.accent} />
              <path d={`M${d < 0 ? 130 : 190} 60 Q160 40 ${d < 0 ? 195 : 125} 60`} stroke={C.accent} fill="none" markerEnd="url(#lab-ar-accent)" />
              <Label x={160} y={150} s="el electrón se transfiere" c="accent" bold />
            </g>
          ) : (
            <g>
              <ellipse cx={ex} cy={95} rx={16} ry={11} fill={SOFT.accent} />
              <circle cx={ex - 4} cy={95} r={3.5} fill={C.accent} />
              <circle cx={ex + 4} cy={95} r={3.5} fill={C.accent} />
              <Label x={160} y={150} s={Math.abs(d) > 0.4 ? "par compartido desigual (δ+ / δ−)" : "par compartido por igual"} c="accent" bold />
            </g>
          )}
          {/* escala */}
          <rect x={40} y={160} width={240} height={6} rx={3} fill={C.faint} />
          <circle cx={40 + Math.min(1, Math.abs(d) / 3.2) * 240} cy={163} r={5} fill={C.lavender} />
          <Label x={40} y={177} s="apolar" c="dim" size={8} anchor="start" />
          <Label x={140} y={177} s="polar" c="dim" size={8} />
          <Label x={280} y={177} s="iónico" c="dim" size={8} anchor="end" />
        </g>
      );
    },
    insight: (v) => {
      const d = Math.abs(EN[BOND_ELS[v.a]] - EN[BOND_ELS[v.b]]);
      return d > 1.7 ? "Diferencia grande: uno arranca el electrón al otro y quedan iones que se atraen." : d > 0.4 ? "Diferencia media: comparten electrones, pero el más electronegativo los atrae más." : "Diferencia casi nula: comparten los electrones por igual.";
    },
  },

  "qui-estequiometria": {
    title: "¿Cuál reactivo se acaba primero?",
    hint: "Cambia los gramos de H₂ y O₂ en 2H₂ + O₂ → 2H₂O.",
    vars: [
      { key: "h", label: "Hidrógeno H₂", min: 2, max: 40, step: 1, value: 8, unit: "g" },
      { key: "o", label: "Oxígeno O₂", min: 16, max: 320, step: 8, value: 32, unit: "g" },
    ],
    formula: (v) => {
      const nh = v.h / 2, no = v.o / 32;
      const water = Math.min(nh, 2 * no);
      return [{ s: `${fmt(nh, 2)} mol H₂`, c: "sky", label: `${v.h} g ÷ 2` }, { s: " + " }, { s: `${fmt(no, 2)} mol O₂`, c: "terra", label: `${v.o} g ÷ 32` }, { s: " → " }, { s: `${fmt(water * 18, 1)} g H₂O`, c: "accent", label: `${fmt(water, 2)} mol × 18` }];
    },
    outputs: (v) => {
      const nh = v.h / 2, no = v.o / 32;
      const lim = nh < 2 * no ? "H₂" : nh > 2 * no ? "O₂" : "ninguno (justo)";
      return [
        { label: "Reactivo limitante", value: lim, c: "terra" },
        { label: "Agua producida", value: `${fmt(Math.min(nh, 2 * no) * 18, 1)} g`, c: "accent" },
        { label: "Sobra", value: nh < 2 * no ? `${fmt((no - nh / 2) * 32, 1)} g O₂` : nh > 2 * no ? `${fmt((nh - 2 * no) * 2, 1)} g H₂` : "nada", c: "dim" },
      ];
    },
    render: (v) => {
      const nh = v.h / 2, no = v.o / 32;
      const used = Math.min(nh, 2 * no);
      const H = Math.min(12, Math.round(nh));
      const O = Math.min(10, Math.round(no));
      const W = Math.min(12, Math.round(used));
      return (
        <g>
          <Label x={50} y={22} s="H₂" c="sky" bold />
          {Array.from({ length: H }, (_, i) => (
            <g key={i} opacity={i < used ? 1 : 0.35}>
              <circle cx={30 + (i % 4) * 14} cy={40 + Math.floor(i / 4) * 16} r={5} fill="rgb(var(--sky))" />
              <circle cx={37 + (i % 4) * 14} cy={40 + Math.floor(i / 4) * 16} r={5} fill="rgb(var(--sky))" />
            </g>
          ))}
          <Label x={130} y={22} s="O₂" c="terra" bold />
          {Array.from({ length: O }, (_, i) => (
            <g key={i} opacity={i < used / 2 ? 1 : 0.35}>
              <circle cx={112 + (i % 3) * 16} cy={40 + Math.floor(i / 3) * 18} r={6} fill="rgb(var(--terra))" />
              <circle cx={120 + (i % 3) * 16} cy={40 + Math.floor(i / 3) * 18} r={6} fill="rgb(var(--terra))" />
            </g>
          ))}
          <path d="M170 70 L200 70" stroke={C.dim} strokeWidth={2} markerEnd="url(#lab-ar-dim)" />
          <Label x={255} y={22} s="H₂O" c="accent" bold />
          {Array.from({ length: W }, (_, i) => (
            <g key={i}>
              <circle cx={222 + (i % 4) * 22} cy={42 + Math.floor(i / 4) * 22} r={6.5} fill="rgb(var(--terra))" />
              <circle cx={215 + (i % 4) * 22} cy={48 + Math.floor(i / 4) * 22} r={4} fill="rgb(var(--sky))" />
              <circle cx={229 + (i % 4) * 22} cy={48 + Math.floor(i / 4) * 22} r={4} fill="rgb(var(--sky))" />
            </g>
          ))}
          <Label x={160} y={168} s="cada esfera doble = 1 mol (las tenues sobran)" c="dim" size={9} />
        </g>
      );
    },
    insight: (v) => (v.h / 2 < (2 * v.o) / 32 ? "El H₂ se acaba primero: él decide cuánta agua se forma." : v.h / 2 > (2 * v.o) / 32 ? "El O₂ se acaba primero: sobra hidrógeno." : "Proporción perfecta 2:1: no sobra nada."),
  },

  "qui-gases": {
    title: "Gas en un recipiente",
    hint: "Cambia temperatura, volumen y moles; simula el movimiento.",
    vars: [
      { key: "T", label: "Temperatura", min: 200, max: 600, step: 10, value: 300, unit: "K" },
      { key: "V", label: "Volumen", min: 2, max: 10, step: 0.5, value: 6, unit: "L" },
      { key: "n", label: "Moles", min: 0.5, max: 3, step: 0.25, value: 1 },
    ],
    formula: (v) => [{ s: "P = " }, { s: `${fmt(v.n)}`, c: "accent", label: "n" }, { s: "·0,082·" }, { s: `${v.T}`, c: "terra", label: "T (K)" }, { s: " / " }, { s: `${fmt(v.V, 1)}`, c: "sky", label: "V (L)" }, { s: ` = ${fmt((v.n * 0.082 * v.T) / v.V, 2)} atm`, c: "lavender" }],
    outputs: (v) => [{ label: "Presión", value: `${fmt((v.n * 0.082 * v.T) / v.V, 2)} atm`, c: "lavender" }],
    animate: 6,
    render: (v, t) => {
      const w = 40 + v.V * 24;
      const x0 = 160 - w / 2, y0 = 40, h = 120;
      const count = Math.round(v.n * 10);
      const speed = Math.sqrt(v.T / 300) * 60;
      const bounce = (p: number, L: number) => {
        const m = ((p % (2 * L)) + 2 * L) % (2 * L);
        return m > L ? 2 * L - m : m;
      };
      return (
        <g>
          <rect x={x0} y={y0} width={w} height={h} rx={6} fill={SOFT.sky} stroke={C.sky} strokeWidth={2} />
          {Array.from({ length: count }, (_, i) => {
            const ax = Math.cos(i * 2.3) * speed, ay = Math.sin(i * 1.7 + 1) * speed;
            const px0 = (i * 37) % (w - 10), py0 = (i * 53) % (h - 10);
            return <circle key={i} cx={x0 + 5 + bounce(px0 + ax * t * 6, w - 10)} cy={y0 + 5 + bounce(py0 + ay * t * 6, h - 10)} r={3.2} fill="rgb(var(--terra))" />;
          })}
          <Label x={160} y={30} s={`P = ${fmt((v.n * 0.082 * v.T) / v.V, 2)} atm`} c="lavender" bold />
          <Label x={160} y={175} s={`${v.T - 273} °C`} c="terra" size={9} />
        </g>
      );
    },
    insight: (v) => `Más temperatura → partículas más rápidas → choques más fuertes. Menos volumen → más choques por segundo. Ambos suben la presión (${fmt((v.n * 0.082 * v.T) / v.V, 2)} atm).`,
  },
};
