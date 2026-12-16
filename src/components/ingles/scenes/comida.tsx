import { P, Person, gloss, shadow, sideShade } from "../art";
import type { SceneArt } from "./types";

function Art() {
  return (
    <g>
      <rect x={0} y={0} width={400} height={232} fill="#FBEFE2" />
      <rect x={0} y={0} width={400} height={232} fill="url(#lx-wall)" />
      {/* azulejos detrás del mostrador */}
      <rect x={0} y={100} width={400} height={66} fill="#FFFFFF" opacity={0.45} />
      {Array.from({ length: 6 }).map((_, j) =>
        Array.from({ length: 21 }).map((__, i) => <rect key={`az${i}-${j}`} x={i * 20 - (j % 2) * 10} y={100 + j * 11} width={19} height={10} rx={1.5} fill="#F6DCCB" opacity={0.55} />),
      )}
      <rect x={0} y={96} width={400} height={4} fill={P.coral} opacity={0.5} />
      {/* lámparas colgantes */}
      {[40, 352].map((x) => (
        <g key={`lp${x}`}>
          <rect x={x - 0.7} y={0} width={1.4} height={18} fill={P.ink} />
          <path d={`M${x - 12} 30 Q${x - 12} 17 ${x} 17 Q${x + 12} 17 ${x + 12} 30 Z`} fill={P.teal} />
          <path d={`M${x - 8} 21 Q${x - 4} 18 ${x} 18`} stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.2} fill="none" />
          <ellipse cx={x} cy={30} rx={12} ry={2.4} fill="#FFF4C8" />
          <path d={`M${x - 12} 31 L${x - 30} 80 H${x + 30} L${x + 12} 31 Z`} fill="#FFF4C8" opacity={0.14} />
        </g>
      ))}
      {/* piso a cuadros */}
      <rect x={0} y={232} width={400} height={68} fill="#F4E9DC" />
      {Array.from({ length: 20 }).map((_, i) =>
        Array.from({ length: 4 }).map((__, j) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={i * 20} y={232 + j * 17} width={20} height={17} fill={P.coral} opacity={0.35} /> : null)),
      )}
      <rect x={0} y={232} width={400} height={68} fill="url(#lx-floor)" />
      {[70, 180, 300].map((x) => (
        <path key={`fr${x}`} d={`M${x} 236 L${x + 16} 236 L${x + 4} 298 L${x - 12} 298 Z`} fill="#FFFFFF" opacity={0.14} />
      ))}
      {/* menú */}
      <rect x={120} y={11} width={170} height={60} rx={5} fill="#000" opacity={0.12} />
      <rect x={118} y={8} width={170} height={60} rx={5} fill="#2F2A28" />
      <rect x={120} y={10} width={166} height={14} rx={4} fill="#FFFFFF" opacity={0.06} />
      <text x={203} y={22} fontSize={9} fontWeight={800} textAnchor="middle" fill={P.mustard} fontFamily="Inter, sans-serif" letterSpacing={2}>
        MENU
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={128 + i * 54} y={28} width={44} height={34} rx={3} fill="#3D3633" />
          <text x={150 + i * 54} y={58} fontSize={7} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif">
            {["Burger $5", "Pizza $4", "Combo $7"][i]}
          </text>
        </g>
      ))}
      <path d="M140 42 q10 -9 20 0 Z" fill={P.mustardDark} />
      <rect x={140} y={42} width={20} height={3} fill={P.greenDark} />
      <rect x={140} y={45} width={20} height={3} fill={P.woodDark} />
      <path d="M140 48 h20 q-2 4 -10 4 q-8 0 -10 -4 Z" fill={P.mustardDark} />
      <path d="M194 50 L204 32 L214 50 Z" fill={P.mustard} />
      <circle cx={204} cy={44} r={2} fill={P.red} />
      <circle cx={208} cy={47} r={1.6} fill={P.red} />
      <rect x={246} y={36} width={10} height={14} rx={1} fill={P.red} />
      <rect x={258} y={38} width={10} height={12} rx={1} fill={P.mustard} />
      {/* freidora y cocinero */}
      <rect x={12} y={124} width={46} height={46} rx={3} fill="#A8B2B8" />
      <rect x={14} y={126} width={4} height={40} rx={2} fill="#FFFFFF" opacity={0.3} />
      {sideShade(44, 124, 14, 46, 3)}
      <rect x={16} y={128} width={38} height={14} rx={2} fill="#7C878E" />
      <rect x={20} y={120} width={12} height={12} fill="none" stroke={P.ink} strokeWidth={1} />
      <rect x={38} y={120} width={12} height={12} fill="none" stroke={P.ink} strokeWidth={1} />
      <path d="M26 120 V108 M44 120 V108" stroke={P.ink} strokeWidth={1.5} />
      <Person x={80} y={212} skin={P.skin1} hair={P.hair1} shirt={P.cream} pants={P.ink} style="short" />
      <path d="M66 110 Q66 90 74 94 Q80 84 86 94 Q94 90 94 110 Z" fill="#FFFFFF" />
      <rect x={66} y={107} width={28} height={6} rx={1} fill="#F2F2F2" />
      <path d="M86 94 Q94 90 94 110 H86 Z" fill="#000" opacity={0.05} />
      <path d="M70 100 Q72 94 76 95" stroke="#000" strokeOpacity={0.06} strokeWidth={1.5} fill="none" />
      {/* cajero */}
      <Person x={230} y={212} skin={P.skin2} hair={P.hair2} shirt={P.red} pants={P.ink} style="short" />
      <path d="M213.5 112 Q230 94 246.5 112 Z" fill={P.red} />
      <path d="M218 104 Q226 98 234 99" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d="M232 109 H252 Q253 113 249 113 H232 Z" fill={P.coralDark} />
      <circle cx={230} cy={103.6} r={1.6} fill={P.coralDark} />
      {/* dispensador de bebidas */}
      <rect x={316} y={74} width={60} height={96} rx={4} fill="#C8D3DA" />
      <rect x={318} y={76} width={4} height={90} rx={2} fill="#FFFFFF" opacity={0.35} />
      {sideShade(362, 74, 14, 96, 4)}
      <rect x={320} y={80} width={52} height={30} rx={2} fill={P.navy} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={324 + i * 16} y={84} width={12} height={22} rx={2} fill={[P.red, P.mustard, P.green][i]} />
          <rect x={328 + i * 16} y={110} width={4} height={8} fill={P.greyDark} />
        </g>
      ))}
      {/* mostrador */}
      <rect x={6} y={166} width={388} height={8} rx={2} fill={P.woodLight} />
      {gloss(6, 166, 388, 4)}
      <rect x={10} y={174} width={380} height={58} fill={P.coral} />
      <rect x={10} y={174} width={380} height={4} fill="#000" opacity={0.14} />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <rect x={18 + i * 42} y={182} width={34} height={42} rx={3} fill={P.coralDark} opacity={0.35} />
          <rect x={18 + i * 42} y={182} width={34} height={2} rx={1} fill="#000" opacity={0.1} />
          <rect x={18 + i * 42} y={222} width={34} height={2} rx={1} fill="#FFFFFF" opacity={0.25} />
        </g>
      ))}
      <rect x={10} y={226} width={380} height={6} fill="#000" opacity={0.08} />
      {/* servilletero */}
      <rect x={102} y={150} width={18} height={16} rx={2} fill={P.greyDark} />
      <rect x={103.5} y={152} width={2.5} height={12} rx={1.2} fill="#FFFFFF" opacity={0.35} />
      <rect x={105} y={145} width={12} height={8} fill="#FFFFFF" />
      {/* bandeja con combo */}
      <rect x={128} y={162} width={80} height={6} rx={2} fill="#E06C5A" />
      <rect x={128} y={162} width={80} height={2} rx={1} fill="#FFFFFF" opacity={0.35} />
      <path d="M138 160 q12 -16 26 0 Z" fill={P.mustardDark} />
      <rect x={138} y={153} width={26} height={3} fill={P.greenDark} />
      <rect x={138} y={156} width={26} height={3} fill="#7A4A2A" />
      <rect x={140} y={150} width={22} height={2.5} fill={P.mustard} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={170 + i * 3} y={138 + (i % 2) * 3} width={2.5} height={14} fill="#F4C64E" />
      ))}
      <path d="M168 148 h18 l-2 14 h-14 Z" fill={P.red} />
      <path d="M192 140 h14 l-2 22 h-10 Z" fill="#FFFFFF" />
      <rect x={192} y={146} width={14} height={6} fill={P.red} />
      <rect x={194} y={142} width={2.2} height={18} rx={1.1} fill="#FFFFFF" opacity={0.55} />
      <rect x={200} y={128} width={2} height={14} fill={P.sky} transform="rotate(10 201 135)" />
      {/* caja registradora */}
      <rect x={246} y={150} width={40} height={16} rx={2} fill={P.greyDark} />
      <rect x={252} y={136} width={24} height={14} rx={2} fill="#5C6E85" />
      <rect x={255} y={139} width={18} height={6} fill="#B9E3A1" />
      {[0, 1, 2, 3].map((c) => (
        <rect key={c} x={250 + c * 9} y={154} width={6} height={3} fill={P.grey} />
      ))}
      {/* vitrina de postres */}
      <rect x={298} y={126} width={92} height={42} rx={4} fill="#DDEFF7" opacity={0.85} />
      <rect x={298} y={126} width={92} height={42} rx={4} fill="none" stroke={P.greyDark} strokeWidth={2} />
      <rect x={300} y={150} width={88} height={2} fill={P.greyDark} opacity={0.5} />
      <path d="M304 166 L322 128 H330 L312 166 Z M352 166 L366 136 H370 L356 166 Z" fill="#FFFFFF" opacity={0.35} />
      <circle cx={316} cy={142} r={8} fill="#E9A86B" />
      <circle cx={316} cy={142} r={7} fill={P.pink} />
      <circle cx={316} cy={142} r={2.5} fill="#E9A86B" />
      {[[313, 139], [319, 140], [315, 146]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width={2} height={1} fill={P.teal} />
      ))}
      <path d="M335 146 L341 162 L347 146 Z" fill="#E3B677" />
      <circle cx={341} cy={142} r={6} fill="#F7E3EC" />
      <circle cx={338} cy={137} r={4} fill={P.pink} />
      <path d="M359 146 h14 l-2 10 h-10 Z" fill={P.lavenderDark} />
      <path d="M358 146 q8 -12 16 0 Z" fill={P.cream} />
      <circle cx={366} cy={137} r={2} fill={P.red} />
      {/* mesa con comida */}
      {shadow(200, 296, 120)}
      <rect x={96} y={244} width={208} height={8} rx={3} fill={P.wood} />
      {gloss(96, 244, 208, 3)}
      <rect x={96} y={250} width={208} height={2} fill="#000" opacity={0.12} />
      <rect x={192} y={252} width={16} height={36} fill={P.woodDark} />
      <ellipse cx={200} cy={290} rx={34} ry={5} fill={P.woodDark} />
      {/* sillas */}
      {[62, 338].map((x) => (
        <g key={x}>
          {shadow(x, 294, 18)}
          <rect x={x - 16} y={256} width={32} height={6} rx={2} fill={P.teal} />
          <rect x={x - 14} y={226} width={28} height={30} rx={6} fill={P.teal} />
          <rect x={x - 11} y={229} width={22} height={8} rx={4} fill="#FFFFFF" opacity={0.16} />
          {sideShade(x + 4, 226, 10, 30, 6)}
          <rect x={x - 13} y={262} width={4} height={30} fill={P.greyDark} />
          <rect x={x + 9} y={262} width={4} height={30} fill={P.greyDark} />
        </g>
      ))}
      {/* pizza */}
      <path d="M106 244 L124 230 L134 244 Z" fill="#F2C14E" />
      <path d="M106 244 L124 230 L134 244" stroke="#C98A3A" strokeWidth={2} fill="none" />
      <circle cx={121} cy={239} r={2} fill={P.red} />
      <circle cx={127} cy={241} r={1.7} fill={P.red} />
      {/* perro caliente */}
      <rect x={140} y={236} width={28} height={8} rx={4} fill="#E3B677" />
      <rect x={142} y={234} width={24} height={5} rx={2.5} fill="#C0563F" />
      <path d="M144 236 q4 -2 6 0 t6 0 t6 0" stroke={P.mustard} strokeWidth={1.2} fill="none" />
      {/* sándwich */}
      <path d="M174 244 L186 228 L198 244 Z" fill="#F3DDB0" />
      <path d="M176 242 L186 230 L196 242" stroke={P.green} strokeWidth={1.5} fill="none" />
      {/* ensalada */}
      <path d="M204 238 h26 q-2 7 -13 7 q-11 0 -13 -7 Z" fill={P.cream} />
      <circle cx={210} cy={236} r={4} fill={P.green} />
      <circle cx={218} cy={234} r={4.5} fill={P.greenDark} />
      <circle cx={225} cy={236} r={3.5} fill={P.green} />
      <circle cx={215} cy={238} r={2} fill={P.red} />
      {/* malteada */}
      <path d="M238 224 h14 l-2 20 h-10 Z" fill="#F7C6D3" />
      <rect x={239.5} y={226} width={2} height={15} rx={1} fill="#FFFFFF" opacity={0.5} />
      <path d="M237 224 q8 -10 16 0 Z" fill={P.cream} />
      <circle cx={245} cy={216} r={2.2} fill={P.red} />
      <rect x={247} y={208} width={1.8} height={14} fill={P.sky} transform="rotate(12 248 215)" />
      {/* salsa de tomate y mostaza */}
      <rect x={264} y={226} width={9} height={18} rx={3} fill={P.red} />
      <rect x={265.5} y={228} width={2} height={13} rx={1} fill="#FFFFFF" opacity={0.45} />
      <rect x={266} y={221} width={5} height={6} rx={1} fill="#A63B2E" />
      <rect x={282} y={226} width={9} height={18} rx={3} fill="#F2C230" />
      <rect x={283.5} y={228} width={2} height={13} rx={1} fill="#FFFFFF" opacity={0.5} />
      <rect x={284} y={221} width={5} height={6} rx={1} fill="#C99A1A" />
    </g>
  );
}

export const comida: SceneArt = {
  Art,
  items: [
    { en: "menu board", es: "tablero del menú", x: 118, y: 12, r: 20 },
    { en: "cook", es: "cocinero", x: 80, y: 152, r: 22 },
    { en: "chef's hat", es: "gorro de cocinero", x: 80, y: 96, r: 14 },
    { en: "fryer", es: "freidora", x: 35, y: 150, r: 20 },
    { en: "cashier", es: "cajero", x: 230, y: 152, r: 22 },
    { en: "cash register", es: "caja registradora", x: 264, y: 132, r: 18 },
    { en: "counter", es: "mostrador", x: 60, y: 204, r: 28 },
    { en: "napkins", es: "servilletas", x: 111, y: 136, ax: 111, ay: 148, r: 11 },
    { en: "tray", es: "bandeja", x: 140, y: 184, ax: 140, ay: 166, r: 14 },
    { en: "hamburger", es: "hamburguesa", x: 151, y: 140, ax: 151, ay: 154, r: 14 },
    { en: "french fries", es: "papas fritas", x: 176, y: 152, r: 13 },
    { en: "soda", es: "gaseosa, refresco", x: 199, y: 154, r: 12 },
    { en: "straw", es: "pitillo, pajilla", x: 188, y: 118, ax: 201, ay: 130, r: 8 },
    { en: "drink dispenser", es: "dispensador de bebidas", x: 346, y: 96, r: 26 },
    { en: "display case", es: "vitrina", x: 386, y: 130, r: 24 },
    { en: "donut", es: "dona, rosquilla", x: 316, y: 142, r: 11 },
    { en: "ice cream", es: "helado", x: 341, y: 150, r: 11 },
    { en: "cupcake", es: "ponquecito, cupcake", x: 366, y: 150, r: 11 },
    { en: "table", es: "mesa", x: 200, y: 270, r: 26 },
    { en: "chair", es: "silla", x: 62, y: 240, r: 20 },
    { en: "pizza", es: "pizza", x: 120, y: 218, ax: 121, ay: 238, r: 12 },
    { en: "hot dog", es: "perro caliente", x: 154, y: 220, ax: 154, ay: 236, r: 12 },
    { en: "sandwich", es: "sándwich", x: 186, y: 214, ax: 186, ay: 236, r: 12 },
    { en: "salad", es: "ensalada", x: 217, y: 220, ax: 217, ay: 238, r: 12 },
    { en: "milkshake", es: "malteada", x: 245, y: 232, r: 12 },
    { en: "ketchup", es: "salsa de tomate", x: 268, y: 206, ax: 268, ay: 230, r: 10 },
    { en: "mustard", es: "mostaza", x: 296, y: 212, ax: 287, ay: 232, r: 10 },
  ],
};
