import { P, Plant, Room, gloss, shadow, sideShade } from "../art";
import type { SceneArt } from "./types";

/** Gancho de ropa colgado de la barra (y = barra). */
function Hanger({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} q0 -6 4 -5 q3 1 0 4 L${x} ${y + 6}`} stroke={P.greyDark} strokeWidth={1.2} fill="none" transform={`translate(-2 2)`} />
      <path d={`M${x - 12} ${y + 12} L${x} ${y + 5} L${x + 12} ${y + 12} Z`} fill="none" stroke={P.woodDark} strokeWidth={1.6} />
    </g>
  );
}

function Art() {
  const BAR = 50;
  return (
    <g>
      <Room floorY={226} wall="#F7EEF0" floor="#DCC3A6" />
      {/* lámparas colgantes */}
      {[196, 252].map((x) => (
        <g key={`lp${x}`}>
          <rect x={x - 0.6} y={0} width={1.2} height={14} fill={P.ink} />
          <path d={`M${x - 9} 24 L${x - 5} 13 H${x + 5} L${x + 9} 24 Z`} fill={P.mustard} />
          <path d={`M${x - 5} 13 H${x - 1} L${x - 4} 24 H${x - 9} Z`} fill="#FFFFFF" opacity={0.25} />
          <ellipse cx={x} cy={24} rx={9} ry={1.8} fill="#FFF4C8" />
          <path d={`M${x - 9} 25 L${x - 24} 60 H${x + 24} L${x + 9} 25 Z`} fill="#FFF4C8" opacity={0.14} />
        </g>
      ))}
      {/* probador */}
      <rect x={8} y={22} width={66} height={204} rx={3} fill="#E8D9E3" />
      <rect x={8} y={22} width={66} height={8} rx={2} fill={P.lavenderDark} />
      <text x={41} y={28.5} fontSize={5.5} fontWeight={800} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif" letterSpacing={0.8}>
        FITTING ROOM
      </text>
      <rect x={10} y={34} width={62} height={3} rx={1.5} fill={P.greyDark} />
      <path d="M12 37 Q16 130 13 222 H70 Q74 130 70 37 Z" fill={P.lavender} />
      {[22, 32, 42, 52, 62].map((x) => (
        <g key={x}>
          <path d={`M${x} 37 Q${x + 3} 130 ${x} 222`} stroke={P.lavenderDark} strokeWidth={1.5} fill="none" opacity={0.5} />
          <path d={`M${x - 4} 37 Q${x - 1} 130 ${x - 4} 222`} stroke="#FFFFFF" strokeWidth={1.6} fill="none" opacity={0.22} />
        </g>
      ))}
      {[16, 30, 44, 58].map((x) => (
        <circle key={`r${x}`} cx={x + 2} cy={36} r={1.6} fill={P.grey} />
      ))}
      {/* espejo */}
      {shadow(99, 226, 20)}
      <rect x={80} y={42} width={38} height={170} rx={18} fill={P.wood} />
      <rect x={85} y={47} width={28} height={160} rx={14} fill="#D9EBF3" />
      <rect x={85} y={47} width={28} height={160} rx={14} fill="url(#lx-glass)" opacity={0.7} />
      <path d="M82 60 Q82 46 90 43" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <path d="M92 60 L104 50 M90 80 L110 62 M92 120 L106 106" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <rect x={86} y={212} width={26} height={12} rx={3} fill={P.woodDark} />
      {/* perchero */}
      <rect x={124} y={BAR - 2} width={172} height={4} rx={2} fill={P.greyDark} />
      <rect x={124} y={BAR - 1.6} width={172} height={1.2} rx={0.6} fill="#FFFFFF" opacity={0.45} />
      <rect x={128} y={BAR} width={4} height={170} fill={P.greyDark} />
      <rect x={128.6} y={BAR} width={1.2} height={170} fill="#FFFFFF" opacity={0.35} />
      <rect x={288.6} y={BAR} width={1.2} height={170} fill="#FFFFFF" opacity={0.35} />
      <rect x={288} y={BAR} width={4} height={170} fill={P.greyDark} />
      <rect x={120} y={218} width={20} height={5} rx={2} fill={P.greyDark} />
      <rect x={280} y={218} width={20} height={5} rx={2} fill={P.greyDark} />
      {[150, 182, 214, 246, 276].map((x) => (
        <Hanger key={x} x={x} y={BAR} />
      ))}
      {/* camiseta */}
      <path d="M138 62 L144 59 Q150 64 156 59 L162 62 L166 72 L160 74 L159 98 H141 L140 74 L134 72 Z" fill={P.sky} />
      <path d="M152 64 L159 62 L162 62 L166 72 L160 74 L159 98 H153 Z" fill="#000" opacity={0.08} />
      <path d="M143 66 Q150 70 157 66" stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={1} fill="none" />
      {/* camisa */}
      <path d="M170 62 L177 59 L182 66 L187 59 L194 62 L197 104 H167 Z" fill={P.cream} />
      <path d="M182 66 V104" stroke={P.grey} strokeWidth={1} />
      {[74, 82, 90, 98].map((y) => (
        <circle key={y} cx={182} cy={y} r={0.9} fill={P.greyDark} />
      ))}
      <path d="M177 59 L182 66 L187 59 L182 62 Z" fill={P.grey} />
      <path d="M170 62 L163 92 L168 94 L172 74 Z M194 62 L201 92 L196 94 L192 74 Z" fill={P.cream} />
      <path d="M188 66 L194 62 L197 104 H189 Z" fill="#000" opacity={0.06} />
      <rect x={172} y={78} width={7} height={6} rx={1} fill="none" stroke={P.grey} strokeWidth={0.8} />
      {/* vestido */}
      <path d="M207 60 Q214 66 221 60 L223 76 L232 124 Q214 130 196 124 L205 76 Z" fill={P.coral} />
      <path d="M205 76 H223" stroke={P.coralDark} strokeWidth={2} />
      <path d="M210 80 L206 124 M218 80 L224 124" stroke={P.coralDark} strokeWidth={1} opacity={0.4} />
      <path d="M223 76 L232 124 Q228 125.5 224 126 L219 76 Z" fill="#000" opacity={0.07} />
      <circle cx={214} cy={68} r={1.6} fill={P.cream} opacity={0.8} />
      {/* etiqueta de precio */}
      <path d="M222 100 L226 112" stroke={P.greyDark} strokeWidth={0.6} />
      <rect x={222} y={111} width={10} height={7} rx={1} fill={P.cream} transform="rotate(10 227 114)" />
      {/* falda */}
      <path d="M237 62 H255 L262 102 Q246 108 230 102 Z" fill={P.mustard} />
      <path d="M241 66 L236 100 M246 66 V104 M251 66 L256 100" stroke={P.mustardDark} strokeWidth={1} opacity={0.6} />
      <rect x={237} y={62} width={18} height={4} rx={1} fill={P.mustardDark} />
      {/* chaqueta */}
      <path d="M266 62 L272 59 L276 72 L280 59 L286 62 L290 112 H262 Z" fill={P.greenDark} />
      <path d="M276 72 V112" stroke="#3F7A39" strokeWidth={1.5} />
      <path d="M266 62 L272 59 L276 72 L270 112 H262 Z" fill="#FFFFFF" opacity={0.08} />
      {[80, 90, 100].map((y) => (
        <circle key={`jb${y}`} cx={278.5} cy={y} r={1} fill={P.mustard} />
      ))}
      <rect x={265} y={92} width={7} height={5} rx={1} fill="#3F7A39" />
      <rect x={280} y={92} width={7} height={5} rx={1} fill="#3F7A39" />
      {/* exhibidor de calzado */}
      <rect x={136} y={192} width={150} height={10} rx={2} fill={P.woodLight} />
      <rect x={140} y={202} width={142} height={20} fill={P.wood} />
      {gloss(136, 192, 150, 4)}
      <rect x={140} y={202} width={142} height={3} fill="#000" opacity={0.13} />
      {sideShade(264, 202, 18, 20)}
      <path d="M144 190 q1 -9 10 -7 l12 3 q5 2 3 4 Z" fill={P.red} />
      <path d="M146 186 h14" stroke={P.cream} strokeWidth={1.4} />
      <path d="M152 190 h-8 q0 2 2 2 h18" stroke={P.cream} strokeWidth={2} />
      <path d="M192 190 q2 -7 12 -6 l12 2 q4 2 2 4 Z" fill={P.ink} />
      <rect x={213} y={186} width={3} height={5} fill={P.ink} />
      <path d="M244 190 v-22 h12 v14 q12 2 14 8 Z" fill={P.woodDark} />
      <path d="M244 172 h12" stroke="#6E4628" strokeWidth={2} />
      {/* estantería */}
      <rect x={300} y={22} width={92} height={204} rx={3} fill={P.wood} />
      <rect x={305} y={54} width={82} height={168} fill="#EAD9C4" />
      {sideShade(378, 22, 14, 204, 3)}
      {[52, 92, 132, 172, 212].map((y) => (
        <g key={y}>
          <rect x={305} y={y + 5} width={82} height={4} fill="#000" opacity={0.08} />
          <rect x={300} y={y} width={92} height={5} fill={P.woodDark} />
          <rect x={300} y={y} width={92} height={1.4} fill="#FFFFFF" opacity={0.22} />
        </g>
      ))}
      {/* gorra y sombrero arriba */}
      <path d="M312 48 q0 -14 14 -14 q14 0 14 14 Z" fill={P.red} />
      <path d="M338 48 h10 q2 2 -2 3 h-8 Z" fill={P.coralDark} />
      <ellipse cx={370} cy={48} rx={17} ry={4} fill={P.mustardDark} />
      <path d="M359 47 q0 -16 11 -16 q11 0 11 16 Z" fill={P.mustard} />
      <rect x={359} y={42} width={22} height={4} fill={P.woodDark} />
      {/* suéteres */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={312} y={86 - i * 8} width={34} height={7} rx={2} fill={[P.lavenderDark, P.lavender, P.coral][i]} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={`b${i}`} x={350} y={86 - i * 8} width={34} height={7} rx={2} fill={[P.teal, P.sky, P.cream][i]} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={`fh${i}`}>
          <rect x={313} y={87 - i * 8} width={32} height={1.4} rx={0.7} fill="#FFFFFF" opacity={0.35} />
          <rect x={351} y={87 - i * 8} width={32} height={1.4} rx={0.7} fill="#FFFFFF" opacity={0.35} />
        </g>
      ))}
      {/* jeans */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={312} y={126 - i * 7} width={72} height={6} rx={2} fill={i % 2 ? "#4C6E9E" : "#3E5D8A"} />
      ))}
      {/* pantalonetas */}
      {[0, 1].map((i) =>
        [0, 1, 2].map((j) => <path key={`${i}${j}`} d={`M${312 + j * 25} ${166 - i * 9} h20 l-2 7 h-16 Z`} fill={[P.mustard, P.green, P.coral][(i + j) % 3]} />),
      )}
      {/* medias en canasta */}
      <path d="M314 194 h56 l-4 18 h-48 Z" fill="#C8955B" />
      {[[322, 190, P.red], [334, 188, P.sky], [346, 190, P.mustard], [358, 188, P.green]].map(([x, y, c], i) => (
        <path key={i} d={`M${x} ${y} v8 q0 4 4 4 h4`} stroke={String(c)} strokeWidth={4} strokeLinecap="round" fill="none" />
      ))}
      {/* mesa con accesorios */}
      {shadow(200, 296, 140)}
      <rect x={66} y={242} width={268} height={8} rx={3} fill={P.woodLight} />
      <rect x={72} y={250} width={256} height={14} fill={P.wood} />
      {gloss(66, 242, 268, 3.5)}
      <rect x={72} y={250} width={256} height={3} fill="#000" opacity={0.13} />
      {sideShade(304, 250, 24, 14)}
      <rect x={78} y={264} width={7} height={30} fill={P.woodDark} />
      <rect x={315} y={264} width={7} height={30} fill={P.woodDark} />
      {/* bufanda */}
      <rect x={80} y={234} width={30} height={9} rx={3} fill={P.red} />
      {[86, 94, 102].map((x) => (
        <rect key={x} x={x} y={234} width={3} height={9} fill={P.cream} opacity={0.7} />
      ))}
      <path d="M106 243 v6 M109 243 v5" stroke={P.red} strokeWidth={1.5} />
      {/* cinturón */}
      <ellipse cx={136} cy={238} rx={12} ry={5} fill="none" stroke={P.woodDark} strokeWidth={4} />
      <rect x={144} y={234} width={7} height={8} rx={1} fill={P.mustard} />
      {/* corbata */}
      <path d="M170 228 h8 l-2 4 l4 12 l-6 4 l-6 -4 l4 -12 Z" fill={P.navy} />
      <path d="M170 236 l8 4" stroke={P.sky} strokeWidth={1.2} />
      {/* gafas de sol */}
      <circle cx={202} cy={238} r={6} fill={P.ink} />
      <circle cx={218} cy={238} r={6} fill={P.ink} />
      <path d="M208 237 h4 M196 236 l-4 -3 M224 236 l4 -3" stroke={P.ink} strokeWidth={1.5} />
      <circle cx={200} cy={236} r={1.5} fill="#FFFFFF" opacity={0.5} />
      {/* bolso */}
      <path d="M240 228 q10 -14 20 0" stroke={P.coralDark} strokeWidth={2.5} fill="none" />
      <rect x={236} y={228} width={28} height={16} rx={4} fill={P.coral} />
      <rect x={248} y={232} width={4} height={4} rx={1} fill={P.mustard} />
      <rect x={238} y={230} width={24} height={4} rx={2} fill="#FFFFFF" opacity={0.2} />
      {/* billetera */}
      <rect x={282} y={234} width={22} height={10} rx={2} fill={P.woodDark} />
      <rect x={282} y={234} width={22} height={4} rx={1.5} fill="#6E4628" />
      {/* bolsa de compras */}
      {shadow(372, 296, 18)}
      <path d="M356 262 H388 L390 296 H354 Z" fill={P.teal} />
      <path d="M364 262 q8 -14 16 0" stroke={P.tealDark} strokeWidth={2.5} fill="none" />
      <circle cx={372} cy={278} r={5} fill={P.cream} opacity={0.8} />
      <path d="M358 264 H362 L360 294 H356 Z" fill="#FFFFFF" opacity={0.18} />
      {sideShade(378, 262, 12, 34)}
      <path d="M362 262 q-2 -8 4 -10 l2 10 Z" fill={P.pink} />
      <Plant x={26} y={298} s={0.75} pot={P.coral} />
    </g>
  );
}

export const ropa: SceneArt = {
  Art,
  items: [
    { en: "fitting room", es: "probador", x: 41, y: 128, r: 30 },
    { en: "mirror", es: "espejo", x: 99, y: 140, r: 22 },
    { en: "clothes rack", es: "perchero", x: 290, y: 150, ax: 290, ay: 168, r: 18 },
    { en: "hanger", es: "gancho", x: 128, y: 32, ax: 148, ay: 55, r: 12 },
    { en: "T-shirt", es: "camiseta", x: 150, y: 82, r: 15 },
    { en: "shirt", es: "camisa", x: 182, y: 84, r: 15 },
    { en: "dress", es: "vestido", x: 214, y: 92, r: 18 },
    { en: "price tag", es: "etiqueta de precio", x: 214, y: 140, ax: 227, ay: 115, r: 9 },
    { en: "skirt", es: "falda", x: 246, y: 84, r: 15 },
    { en: "jacket", es: "chaqueta", x: 276, y: 82, r: 17 },
    { en: "sneakers", es: "tenis", x: 157, y: 176, ax: 156, ay: 187, r: 13 },
    { en: "shoes", es: "zapatos", x: 205, y: 176, ax: 205, ay: 187, r: 13 },
    { en: "boots", es: "botas", x: 254, y: 178, r: 14 },
    { en: "cap", es: "gorra", x: 326, y: 41, r: 14 },
    { en: "hat", es: "sombrero", x: 370, y: 38, r: 15 },
    { en: "sweaters", es: "suéteres, sacos", x: 346, y: 76, r: 20 },
    { en: "jeans", es: "jeans, vaqueros", x: 348, y: 116, r: 20 },
    { en: "shorts", es: "pantalonetas, shorts", x: 348, y: 157, r: 20 },
    { en: "socks", es: "medias, calcetines", x: 342, y: 200, r: 18 },
    { en: "scarf", es: "bufanda", x: 95, y: 222, ax: 95, ay: 236, r: 14 },
    { en: "belt", es: "cinturón", x: 136, y: 222, ax: 136, ay: 236, r: 14 },
    { en: "tie", es: "corbata", x: 174, y: 216, ax: 174, ay: 230, r: 12 },
    { en: "sunglasses", es: "gafas de sol", x: 210, y: 222, ax: 210, ay: 238, r: 14 },
    { en: "handbag", es: "bolso, cartera", x: 250, y: 214, ax: 250, ay: 228, r: 15 },
    { en: "wallet", es: "billetera", x: 293, y: 222, ax: 293, ay: 238, r: 12 },
    { en: "shopping bag", es: "bolsa de compras", x: 372, y: 282, r: 18 },
    { en: "plant", es: "planta", x: 26, y: 272, r: 16 },
  ],
};
