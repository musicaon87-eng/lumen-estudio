import type { ReactElement } from "react";
import { P, Person, Plant, Room, gloss, shadow, sideShade } from "../art";
import type { SceneArt } from "./types";

/** Pila de frutas redondas (3 abajo, 2 en medio, 1 arriba) apoyada en y. */
function pile(cx: number, y: number, r: number, fill: string, extra?: (x: number, yy: number) => ReactElement | null) {
  const out: ReactElement[] = [];
  const rows = [3, 2, 1];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      const x = cx + (i - (n - 1) / 2) * r * 1.9;
      const yy = y - r - row * r * 1.55;
      out.push(
        <g key={`${row}-${i}`}>
          <circle cx={x} cy={yy} r={r} fill={fill} />
          <circle cx={x - r * 0.35} cy={yy - r * 0.35} r={r * 0.28} fill="#FFFFFF" opacity={0.35} />
          {extra?.(x, yy)}
        </g>,
      );
    }
  });
  return <g>{out}</g>;
}

function Crate({ x, y, color = P.woodLight, children }: { x: number; y: number; color?: string; children?: ReactElement }) {
  // x = centro, y = borde superior de la caja
  return (
    <g>
      {children}
      <rect x={x - 19} y={y} width={38} height={18} rx={2} fill={color} />
      <rect x={x - 19} y={y} width={38} height={2} rx={1} fill="#FFFFFF" opacity={0.35} />
      <rect x={x - 19} y={y + 6} width={38} height={1.6} fill="#000" opacity={0.14} />
      <rect x={x - 19} y={y + 12} width={38} height={1.6} fill="#000" opacity={0.14} />
      <rect x={x - 19} y={y} width={3} height={18} fill="#000" opacity={0.08} />
      <rect x={x + 16} y={y} width={3} height={18} fill="#000" opacity={0.16} />
      {[3, 9, 15].map((dy) => (
        <g key={dy}>
          <circle cx={x - 17.5} cy={y + dy} r={0.6} fill="#5A3A22" opacity={0.6} />
          <circle cx={x + 17.5} cy={y + dy} r={0.6} fill="#5A3A22" opacity={0.6} />
        </g>
      ))}
    </g>
  );
}

function Shelf({ x0, x1 }: { x0: number; x1: number }) {
  return (
    <g>
      <rect x={x0} y={44} width={x1 - x0} height={170} rx={3} fill={P.woodDark} opacity={0.25} />
      {Array.from({ length: Math.floor((x1 - x0) / 17) }).map((_, i) => (
        <rect key={`k${i}`} x={x0 + 17 * (i + 1)} y={44} width={1} height={170} fill="#5A3A22" opacity={0.1} />
      ))}
      <rect x={x0} y={44} width={x1 - x0} height={10} rx={3} fill="#000" opacity={0.06} />
      {[92, 146, 200].map((y) => (
        <g key={y}>
          <rect x={x0} y={y + 6} width={x1 - x0} height={5} fill="#000" opacity={0.1} />
          <rect x={x0 - 2} y={y} width={x1 - x0 + 4} height={6} rx={2} fill={P.woodDark} />
          <rect x={x0 - 2} y={y} width={x1 - x0 + 4} height={1.8} rx={0.9} fill="#FFFFFF" opacity={0.25} />
        </g>
      ))}
      <rect x={x0} y={92} width={4} height={140} fill={P.woodDark} />
      <rect x={x1 - 4} y={92} width={4} height={140} fill={P.woodDark} />
    </g>
  );
}

function Art() {
  const L = [38, 82, 126];
  const R = [274, 318, 362];
  return (
    <g>
      <Room floorY={232} wall="#F6EEDF" floor="#CDB596" />
      {/* azulejos */}
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={0} y={40 + i * 20} width={400} height={1} fill="#000" opacity={0.04} />
      ))}
      {/* toldo */}
      <rect x={0} y={0} width={400} height={30} fill={P.cream} />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${i * 40} 0 H${i * 40 + 20} V30 Q${i * 40 + 10} 40 ${i * 40} 30 Z`} fill={P.coral} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={`b${i}`} d={`M${i * 40 + 20} 30 Q${i * 40 + 30} 40 ${i * 40 + 40} 30`} fill={P.cream} />
      ))}
      <rect x={0} y={30} width={400} height={8} fill="#000" opacity={0.05} />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={`sh${i}`} d={`M${i * 40 + 20} 30 Q${i * 40 + 30} 40 ${i * 40 + 40} 30`} fill="none" stroke="#000" strokeOpacity={0.06} strokeWidth={1.5} />
      ))}
      <rect x={0} y={0} width={400} height={30} fill="url(#lx-gloss)" opacity={0.4} />
      <rect x={0} y={0} width={400} height={3} fill={P.woodDark} />
      {/* letrero */}
      <rect x={137.5} y={6.5} width={128} height={22} rx={6} fill="#000" opacity={0.12} />
      <rect x={136} y={5} width={128} height={22} rx={6} fill={P.greenDark} />
      <rect x={138} y={7} width={124} height={7} rx={4} fill="#FFFFFF" opacity={0.15} />
      <path d="M146 16 l3 -4 l3 4 Z M248 16 l3 -4 l3 4 Z" fill={P.mustard} />
      <text x={200} y={21} fontSize={13} fontWeight={800} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif" letterSpacing={2}>
        FRUTERÍA
      </text>
      {/* pizarra de precios */}
      <rect x={161.5} y={50} width={80} height={56} rx={4} fill="#000" opacity={0.1} />
      <path d="M176 48 L200 38 L224 48" stroke={P.woodDark} strokeWidth={1} fill="none" />
      <circle cx={200} cy={38} r={1.6} fill={P.greyDark} />
      <rect x={160} y={48} width={80} height={56} rx={4} fill={P.woodDark} />
      <rect x={164} y={52} width={72} height={48} rx={2} fill="#3A4A42" />
      <text x={200} y={66} fontSize={10} textAnchor="middle" fill={P.cream} fontFamily="Caveat, cursive">
        Today&apos;s prices
      </text>
      {["Apples ...... $2", "Bananas .... $1", "Mangoes ... $3"].map((t, i) => (
        <text key={t} x={170} y={78 + i * 9} fontSize={7.5} fill={P.cream} fontFamily="Caveat, cursive">
          {t}
        </text>
      ))}
      <Shelf x0={14} x1={150} />
      <Shelf x0={250} x1={386} />
      {/* fila 1 izquierda: plátanos, piña, uvas */}
      <Crate x={L[0]} y={74}>
        <g>
          {[-9, -3, 3, 9].map((dx, i) => (
            <path
              key={i}
              d={`M${L[0] + dx - 3} ${56 + Math.abs(dx) * 0.4} Q${L[0] + dx - 9} ${66} ${L[0] + dx + 1} ${74} Q${L[0] + dx - 3} ${66} ${L[0] + dx + 2} ${57 + Math.abs(dx) * 0.4} Z`}
              fill={i % 2 ? "#F4D03F" : "#EBC23A"}
              stroke="#D4A72C"
              strokeWidth={0.6}
            />
          ))}
          <rect x={L[0] - 12} y={53} width={24} height={5} rx={2.5} fill="#8C6A2B" />
        </g>
      </Crate>
      <Crate x={L[1]} y={74}>
        <g>
          <path d={`M${L[1] - 6} 54 L${L[1] - 12} 40 L${L[1] - 2} 50 L${L[1]} 36 L${L[1] + 3} 50 L${L[1] + 12} 40 L${L[1] + 6} 54 Z`} fill={P.greenDark} />
          <ellipse cx={L[1]} cy={64} rx={11} ry={13} fill={P.mustardDark} />
          <path d={`M${L[1] - 8} 58 L${L[1] + 6} 72 M${L[1] - 4} 54 L${L[1] + 10} 66 M${L[1] + 8} 58 L${L[1] - 6} 72 M${L[1] + 4} 54 L${L[1] - 10} 66`} stroke={P.woodDark} strokeWidth={0.8} opacity={0.6} />
        </g>
      </Crate>
      <Crate x={L[2]} y={74}>
        {pile(L[2], 74, 5.2, "#7D5BA6")}
      </Crate>
      {/* fila 2 izquierda: manzanas, peras, naranjas */}
      <Crate x={L[0]} y={128}>{pile(L[0], 128, 5.6, P.red, (x, y) => <path d={`M${x} ${y - 5} q2 -3 4 -3`} stroke={P.greenDark} strokeWidth={1.2} fill="none" />)}</Crate>
      <Crate x={L[1]} y={128}>
        <g>
          {[-11, 0, 11].map((dx, i) => (
            <path key={i} d={`M${L[1] + dx} ${110 + (i % 2) * 2} q-7 9 -5 14 q5 4 10 0 q2 -5 -5 -14 Z`} fill="#B5CF6B" />
          ))}
          {[-11, 0, 11].map((dx, i) => (
            <path key={`s${i}`} d={`M${L[1] + dx} ${110 + (i % 2) * 2} v-4`} stroke={P.woodDark} strokeWidth={1.3} />
          ))}
        </g>
      </Crate>
      <Crate x={L[2]} y={128}>{pile(L[2], 128, 5.6, "#F2994A")}</Crate>
      {/* fila 3 izquierda: limones, fresas, cerezas */}
      <Crate x={L[0]} y={182}>
        <g>
          {[[-10, 176], [0, 177], [10, 176], [-5, 169], [5, 169]].map(([dx, y], i) => (
            <ellipse key={i} cx={L[0] + dx} cy={y} rx={6} ry={4.5} fill="#F4D03F" />
          ))}
        </g>
      </Crate>
      <Crate x={L[1]} y={182}>
        <g>
          {[[-10, 175], [0, 176], [10, 175], [-5, 167], [5, 167]].map(([dx, y], i) => (
            <g key={i}>
              <path d={`M${L[1] + dx - 5} ${y - 3} Q${L[1] + dx} ${y + 10} ${L[1] + dx + 5} ${y - 3} Z`} fill={P.red} />
              <path d={`M${L[1] + dx - 4} ${y - 3} l2 -3 l2 2 l2 -2 l2 3 Z`} fill={P.greenDark} />
            </g>
          ))}
        </g>
      </Crate>
      <Crate x={L[2]} y={182}>
        <g>
          {[-10, -3, 4, 11].map((dx, i) => (
            <g key={i}>
              <path d={`M${L[2] + dx} ${176 - (i % 2) * 3} q3 -10 6 -12`} stroke={P.greenDark} strokeWidth={1} fill="none" />
              <circle cx={L[2] + dx} cy={177 - (i % 2) * 3} r={4} fill="#A3263A" />
            </g>
          ))}
        </g>
      </Crate>
      {/* fila 1 derecha: patilla, cocos, mangos */}
      <Crate x={R[0]} y={74}>
        <g>
          <ellipse cx={R[0]} cy={63} rx={17} ry={11} fill="#3E8A4B" />
          <path d={`M${R[0] - 12} 58 Q${R[0]} 54 ${R[0] + 12} 58 M${R[0] - 14} 64 Q${R[0]} 60 ${R[0] + 14} 64 M${R[0] - 12} 70 Q${R[0]} 66 ${R[0] + 12} 70`} stroke="#2C6B38" strokeWidth={2} fill="none" />
        </g>
      </Crate>
      <Crate x={R[1]} y={74}>{pile(R[1], 74, 5.6, "#8A5A3B", (x, y) => <circle cx={x + 1} cy={y + 1} r={1} fill={P.ink} opacity={0.5} />)}</Crate>
      <Crate x={R[2]} y={74}>
        <g>
          {[[-9, 68], [3, 69], [-3, 61], [9, 62]].map(([dx, y], i) => (
            <ellipse key={i} cx={R[2] + dx} cy={y} rx={7} ry={5} fill={i % 2 ? "#F4A63B" : "#E86A4A"} transform={`rotate(-20 ${R[2] + dx} ${y})`} />
          ))}
        </g>
      </Crate>
      {/* fila 2 derecha: duraznos, kiwis, ciruelas */}
      <Crate x={R[0]} y={128}>{pile(R[0], 128, 5.6, "#F6A97E", (x, y) => <path d={`M${x} ${y - 5} q-2 5 0 10`} stroke="#E07B5A" strokeWidth={0.8} fill="none" />)}</Crate>
      <Crate x={R[1]} y={128}>
        <g>
          {pile(R[1], 128, 5.6, "#8C6A43")}
          <circle cx={R[1] + 10} cy={113} r={5.5} fill="#8BC34A" />
          <circle cx={R[1] + 10} cy={113} r={1.8} fill={P.cream} />
        </g>
      </Crate>
      <Crate x={R[2]} y={128}>{pile(R[2], 128, 5.6, "#6B3E7A")}</Crate>
      {/* fila 3 derecha: arándanos, aguacates, mandarinas */}
      <Crate x={R[0]} y={182}>
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <circle key={i} cx={R[0] - 13 + (i % 7) * 4.4} cy={179 - Math.floor(i / 7) * 4} r={2.6} fill="#35477D" />
          ))}
        </g>
      </Crate>
      <Crate x={R[1]} y={182}>
        <g>
          <path d={`M${R[1] - 8} 168 q-8 10 -4 14 h12 q4 -4 -4 -14 Z`} fill="#3F6B2E" />
          <path d={`M${R[1] + 7} 166 q-8 10 -4 16 h12 q4 -6 -4 -16 Z`} fill="#C5D86D" />
          <circle cx={R[1] + 9} cy={176} r={3.5} fill="#8C5E3C" />
        </g>
      </Crate>
      <Crate x={R[2]} y={182}>
        <g>
          {[-8, 8].map((dx) => (
            <g key={dx}>
              <ellipse cx={R[2] + dx} cy={172} rx={9} ry={8} fill="#D8DC8A" />
              <path d={`M${R[2] + dx - 6} 167 l12 10 M${R[2] + dx + 6} 167 l-12 10 M${R[2] + dx - 8} 172 h16`} stroke="#B5B565" strokeWidth={0.8} />
            </g>
          ))}
        </g>
      </Crate>
      {/* mostrador y vendedor */}
      <Person x={200} y={236} s={1.15} skin={P.skin2} hair={P.hair2} shirt={P.teal} pants={P.navy} style="short" apron={P.cream} />
      {shadow(200, 238, 60)}
      <rect x={146} y={176} width={108} height={8} rx={2} fill={P.woodLight} />
      {gloss(146, 176, 108, 4)}
      <rect x={150} y={184} width={100} height={50} rx={2} fill={P.wood} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={`cp${i}`} x={150} y={186 + i * 10} width={100} height={1} fill="#000" opacity={0.08} />
      ))}
      <rect x={150} y={184} width={100} height={4} fill="#000" opacity={0.15} />
      {sideShade(232, 184, 18, 50)}
      <rect x={158} y={194} width={84} height={30} rx={3} fill={P.greenDark} opacity={0.85} />
      <rect x={160} y={196} width={80} height={26} rx={2} fill="none" stroke={P.cream} strokeOpacity={0.5} strokeWidth={0.8} strokeDasharray="3 2" />
      <text x={200} y={213} fontSize={9} fontWeight={700} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif">
        FRESH FRUIT
      </text>
      {/* balanza */}
      <rect x={158} y={170} width={30} height={6} rx={2} fill={P.grey} />
      <rect x={164} y={160} width={18} height={11} rx={2} fill={P.greyDark} />
      <rect x={167} y={163} width={12} height={4} fill="#B9E3A1" />
      <ellipse cx={173} cy={158} rx={16} ry={3} fill={P.grey} />
      <ellipse cx={170} cy={157.3} rx={9} ry={1.2} fill="#FFFFFF" opacity={0.6} />
      <rect x={168} y={164} width={6} height={1.4} fill="#2C6B38" opacity={0.7} />
      {/* bolsa de papel */}
      <path d="M222 156 H244 L246 176 H220 Z" fill="#C9A06A" />
      <path d="M222 156 l3 -4 h16 l3 4" fill="#B88D58" />
      <path d="M233 158 V175" stroke="#000" strokeOpacity={0.1} strokeWidth={1} />
      <rect x={238} y={156} width={8} height={20} fill="#000" opacity={0.08} />
      <circle cx={229} cy={153} r={4} fill={P.red} />
      <circle cx={237} cy={152} r={3.5} fill="#F2994A" />
      {/* cesta con etiqueta de precio */}
      {shadow(70, 292, 34)}
      <path d="M38 258 H102 L94 292 H46 Z" fill="#C8955B" />
      {[266, 274, 282].map((y) => (
        <path key={y} d={`M${40 + (y - 258) * 0.2} ${y} H${100 - (y - 258) * 0.2}`} stroke="#A9744F" strokeWidth={1.5} />
      ))}
      {[46, 54, 62, 70, 78, 86, 94].map((x) => (
        <path key={`w${x}`} d={`M${x} 258 L${x + (70 - x) * 0.12} 292`} stroke="#A9744F" strokeWidth={1} opacity={0.7} />
      ))}
      <path d="M38 258 H102 L94 292 H46 Z" fill="url(#lx-side)" />
      <path d="M44 258 Q70 228 96 258" stroke="#A9744F" strokeWidth={3} fill="none" />
      <path d="M46 256 Q70 230 94 256" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={1} fill="none" />
      <circle cx={56} cy={254} r={7} fill={P.red} />
      <circle cx={70} cy={252} r={7} fill="#F2994A" />
      <circle cx={84} cy={254} r={7} fill="#B5CF6B" />
      {[56, 70, 84].map((x) => (
        <circle key={`h${x}`} cx={x - 2.5} cy={x === 70 ? 249.5 : 251.5} r={2} fill="#FFFFFF" opacity={0.45} />
      ))}
      <path d="M104 270 L124 266 L127 278 L107 282 Z" fill={P.cream} />
      <circle cx={108} cy={272} r={1.5} fill={P.greyDark} />
      <text x={116} y={277} fontSize={7} fontWeight={700} textAnchor="middle" fill={P.red} fontFamily="Inter, sans-serif" transform="rotate(-10 116 274)">
        $2
      </text>
      <path d="M100 266 L106 272" stroke={P.greyDark} strokeWidth={0.8} />
      {/* caja de mandarinas en el piso */}
      {shadow(330, 294, 40)}
      <rect x={296} y={262} width={68} height={32} rx={3} fill={P.woodLight} />
      <rect x={296} y={272} width={68} height={3} fill="#000" opacity={0.12} />
      <rect x={296} y={283} width={68} height={3} fill="#000" opacity={0.12} />
      <rect x={296} y={262} width={68} height={2} rx={1} fill="#FFFFFF" opacity={0.35} />
      {sideShade(348, 262, 16, 32)}
      <rect x={296} y={283} width={68} height={3} fill="#000" opacity={0.12} />
      {[304, 316, 328, 340, 352].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={258 - (i % 2) * 2} r={6} fill="#F7A23B" />
          <circle cx={x - 2} cy={256 - (i % 2) * 2} r={1.8} fill="#FFFFFF" opacity={0.45} />
        </g>
      ))}
      <path d="M316 250 q4 -6 9 -4 q-4 5 -9 4 Z M340 250 q-4 -6 -9 -4 q4 5 9 4 Z" fill={P.greenDark} />
      <Plant x={252} y={292} s={0.72} pot={P.teal} />
    </g>
  );
}

export const fruteria: SceneArt = {
  Art,
  items: [
    { en: "awning", es: "toldo", x: 60, y: 22, r: 18 },
    { en: "sign", es: "letrero", x: 276, y: 16, ax: 262, ay: 16, r: 18 },
    { en: "price board", es: "pizarra de precios", x: 240, y: 50, r: 26 },
    { en: "bananas", es: "plátanos, bananos", x: 38, y: 64, r: 18 },
    { en: "pineapple", es: "piña", x: 82, y: 62, r: 18 },
    { en: "grapes", es: "uvas", x: 126, y: 64, r: 16 },
    { en: "apples", es: "manzanas", x: 38, y: 116, r: 16 },
    { en: "pears", es: "peras", x: 82, y: 118, r: 16 },
    { en: "oranges", es: "naranjas", x: 126, y: 116, r: 16 },
    { en: "lemons", es: "limones", x: 38, y: 172, r: 16 },
    { en: "strawberries", es: "fresas", x: 82, y: 172, r: 16 },
    { en: "cherries", es: "cerezas", x: 126, y: 172, r: 16 },
    { en: "watermelon", es: "sandía, patilla", x: 274, y: 63, r: 20 },
    { en: "coconuts", es: "cocos", x: 318, y: 64, r: 16 },
    { en: "mangoes", es: "mangos", x: 362, y: 65, r: 16 },
    { en: "peaches", es: "duraznos", x: 274, y: 116, r: 16 },
    { en: "kiwis", es: "kiwis", x: 312, y: 116, r: 16 },
    { en: "plums", es: "ciruelas", x: 362, y: 116, r: 16 },
    { en: "blueberries", es: "arándanos", x: 274, y: 173, r: 16 },
    { en: "avocados", es: "aguacates", x: 318, y: 174, r: 16 },
    { en: "melons", es: "melones", x: 362, y: 172, r: 16 },
    { en: "shopkeeper", es: "vendedor, tendero", x: 200, y: 166, r: 26 },
    { en: "scale", es: "balanza", x: 160, y: 148, ax: 172, ay: 166, r: 16 },
    { en: "paper bag", es: "bolsa de papel", x: 233, y: 168, r: 14 },
    { en: "counter", es: "mostrador", x: 200, y: 222, r: 30 },
    { en: "basket", es: "canasta, cesta", x: 70, y: 276, r: 24 },
    { en: "price tag", es: "etiqueta de precio", x: 134, y: 262, ax: 118, ay: 272, r: 12 },
    { en: "crate", es: "caja, guacal", x: 330, y: 280, r: 26 },
  ],
};
