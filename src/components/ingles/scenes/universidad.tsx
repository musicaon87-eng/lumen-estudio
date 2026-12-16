import { Bust, P, Person, Plant, Room, WallClock, gloss, shadow, sideShade } from "../art";
import type { SceneArt } from "./types";

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 0.8} y={0} width={1.6} height={8} fill={P.greyDark} />
      <path d={`M${x - 13} 18 L${x - 6} 7 H${x + 6} L${x + 13} 18 Z`} fill={P.mustard} />
      <ellipse cx={x} cy={18} rx={13} ry={2.5} fill="#FFF4C8" />
      <path d={`M${x - 13} 19 L${x - 34} 70 H${x + 34} L${x + 13} 19 Z`} fill="#FFF4C8" opacity={0.16} />
      <ellipse cx={x} cy={19} rx={18} ry={6} fill="#FFF4C8" opacity={0.35} />
    </g>
  );
}

function Art() {
  return (
    <g>
      <Room floorY={232} wall="#E7E9EF" floor="#C9AE8B" />
      <rect x={0} y={0} width={400} height={4} fill="#D5D8E0" />
      <Lamp x={80} />
      <Lamp x={322} />
      {/* proyector colgado */}
      <rect x={199} y={0} width={2} height={6} fill={P.greyDark} />
      <rect x={184} y={5} width={32} height={12} rx={3} fill={P.ink} />
      <circle cx={210} cy={11} r={3.5} fill={P.skyLight} />
      <path d="M206 17 L150 30 H250 Z" fill="#FFFFFF" opacity={0.18} />
      {/* pantalla con gráfico */}
      <rect x={114} y={24} width={172} height={88} rx={3} fill="#000" opacity={0.08} transform="translate(2 3)" />
      <rect x={114} y={24} width={172} height={88} rx={3} fill={P.greyDark} />
      <rect x={118} y={28} width={164} height={80} fill="#FBFBFD" />
      <rect x={184} y={42} width={78} height={56} fill="#F2F4F8" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={192 + i * 17} y={90 - (i + 1) * 9} width={10} height={(i + 1) * 9} rx={1.5} fill={[P.sky, P.teal, P.mustard, P.coral][i]} />
      ))}
      <path d="M190 84 L210 70 L226 74 L256 50" stroke={P.lavenderDark} strokeWidth={2} fill="none" />
      <rect x={128} y={46} width={44} height={4} rx={2} fill={P.navy} />
      <rect x={128} y={56} width={36} height={3} rx={1.5} fill={P.grey} />
      <rect x={128} y={64} width={40} height={3} rx={1.5} fill={P.grey} />
      <rect x={128} y={72} width={30} height={3} rx={1.5} fill={P.grey} />
      <rect x={128} y={84} width={20} height={14} rx={2} fill={P.skyLight} />
      <circle cx={162} cy={91} r={7} fill={P.mustard} opacity={0.8} />
      <path d="M162 91 V84 A7 7 0 0 1 168.5 93.5 Z" fill={P.coral} />
      <rect x={118} y={28} width={164} height={80} fill="url(#lx-glass)" opacity={0.35} />
      {/* salida y cartelera */}
      <rect x={6} y={14} width={42} height={16} rx={3} fill="#2F8F5B" />
      <text x={27} y={26} fontSize={10} fontWeight={800} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif">EXIT</text>
      <rect x={12} y={44} width={84} height={62} rx={3} fill={P.woodDark} />
      <rect x={16} y={48} width={76} height={54} fill="#D2AE84" />
      {[[24, 60], [40, 92], [70, 50], [84, 96], [56, 76]].map(([x, y]) => (
        <circle key={`d${x}`} cx={x} cy={y} r={0.9} fill="#8C5E3C" opacity={0.5} />
      ))}
      <rect x={22} y={54} width={22} height={18} fill={P.cream} transform="rotate(-4 33 63)" />
      <rect x={50} y={52} width={18} height={22} fill="#FFE7A3" />
      <rect x={72} y={58} width={16} height={14} fill={P.skyLight} transform="rotate(5 80 65)" />
      <rect x={26} y={78} width={26} height={18} fill={P.pink} transform="rotate(3 39 87)" />
      <rect x={60} y={80} width={24} height={16} fill={P.cream} />
      {[[33, 55], [59, 53], [80, 59], [39, 79], [72, 81]].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r={1.8} fill={P.red} />
      ))}
      {/* diploma, estante con birrete y reloj */}
      <rect x={300} y={36} width={46} height={36} rx={2} fill={P.woodDark} />
      <rect x={304} y={40} width={38} height={28} fill={P.cream} />
      <rect x={310} y={46} width={26} height={2.5} fill={P.greyDark} />
      <rect x={312} y={52} width={22} height={2} fill={P.grey} />
      <circle cx={334} cy={62} r={4} fill={P.red} />
      <path d="M332 65 l-1.5 5 l2 -1.2 l1.2 1.8 Z M336 65 l1.5 5 l-2 -1.2 l-1.2 1.8 Z" fill={P.red} />
      <rect x={304} y={40} width={38} height={28} fill="url(#lx-glass)" opacity={0.5} />
      <rect x={296} y={100} width={54} height={4} rx={1} fill={P.woodDark} />
      <path d="M306 88 L322 82 L338 88 L322 94 Z" fill={P.ink} />
      <path d="M313 91 V98 Q322 102 331 98 V91" fill={P.ink} />
      <path d="M336 88 V96" stroke={P.mustard} strokeWidth={1.5} />
      <circle cx={336} cy={97} r={1.8} fill={P.mustard} />
      <WallClock x={372} y={50} r={12} />
      {/* extintor */}
      {shadow(28, 232, 10)}
      <rect x={20} y={180} width={16} height={50} rx={6} fill={P.red} />
      <rect x={24} y={173} width={8} height={8} rx={2} fill={P.ink} />
      <path d="M32 176 q10 2 8 14" stroke={P.ink} strokeWidth={2.5} fill="none" />
      <rect x={20} y={198} width={16} height={8} fill={P.cream} opacity={0.8} />
      <rect x={22} y={184} width={3.5} height={42} rx={1.7} fill="#FFFFFF" opacity={0.35} />
      {sideShade(30, 180, 6, 50, 3)}
      {/* atril, micrófono y profesor */}
      <Person x={368} y={234} skin={P.skin3} hair={P.hair2} shirt={P.navy} pants={P.ink} style="short" glasses arms="wave" s={0.98} />
      {shadow(323, 236, 26)}
      <path d="M298 148 H348 L342 236 H304 Z" fill={P.wood} />
      <rect x={294} y={144} width={58} height={8} rx={2} fill={P.woodDark} />
      {gloss(294, 144, 58, 3)}
      <path d="M298 148 H348 L342 236 H304 Z" fill="url(#lx-side)" />
      <path d="M302 152 H344" stroke="#000" strokeOpacity={0.12} strokeWidth={3} />
      <path d="M313 168 H333 V182 Q333 192 323 196 Q313 192 313 182 Z" fill={P.mustard} />
      <path d="M317 172 H329 V181 Q329 188 323 191 Q317 188 317 181 Z" fill={P.navy} />
      <path d="M319.5 179 L323 175.5 L326.5 179 L323 186 Z" fill={P.cream} />
      <path d="M316 144 L311 132" stroke={P.ink} strokeWidth={2} />
      <ellipse cx={310} cy={129} rx={3.5} ry={4.5} fill={P.ink} />
      {/* mesa larga con estudiantes */}
      <Bust x={122} y={242} skin={P.skin2} hair={P.hair1} shirt={P.coral} style="long" />
      <Bust x={262} y={242} skin={P.skin1} hair={P.hair3} shirt={P.teal} style="short" />
      {/* audífonos */}
      <path d="M245 188 Q262 162 279 188" stroke={P.ink} strokeWidth={3} fill="none" />
      <rect x={241} y={184} width={7} height={11} rx={3} fill={P.lavenderDark} />
      <rect x={276} y={184} width={7} height={11} rx={3} fill={P.lavenderDark} />
      {shadow(205, 296, 165)}
      <path d="M48 236 H362 L358 246 H52 Z" fill={P.woodLight} />
      <path d="M50 236.6 H360" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1.2} />
      <rect x={54} y={246} width={302} height={30} rx={2} fill={P.wood} />
      <rect x={54} y={246} width={302} height={3.5} fill="#000" opacity={0.13} />
      {sideShade(320, 246, 36, 30)}
      {[0, 1, 2].map((i) => (
        <rect key={`p${i}`} x={70 + i * 100} y={254} width={80} height={16} rx={2} fill="#FFFFFF" opacity={0.08} />
      ))}
      <rect x={60} y={276} width={8} height={20} fill={P.greyDark} />
      <rect x={342} y={276} width={8} height={20} fill={P.greyDark} />
      {/* portátil */}
      <path d="M62 214 H100 L102 238 H60 Z" fill={P.greyDark} />
      <path d="M65 217 H97 L98.5 235 H63.5 Z" fill={P.skyLight} />
      <rect x={68} y={221} width={14} height={2} rx={1} fill={P.navy} opacity={0.7} />
      <rect x={68} y={226} width={24} height={1.6} rx={0.8} fill={P.navy} opacity={0.35} />
      <rect x={68} y={230} width={20} height={1.6} rx={0.8} fill={P.navy} opacity={0.35} />
      <path d="M65 217 H97 L98.5 235 H63.5 Z" fill="url(#lx-glass)" opacity={0.6} />
      <rect x={58} y={237} width={48} height={4} rx={1.5} fill={P.grey} />
      {/* libro de texto */}
      <path d="M150 228 L180 226 L182 240 L152 242 Z" fill={P.navy} />
      <path d="M153 230 L178 228.5" stroke={P.mustard} strokeWidth={2} />
      {/* café */}
      <rect x={190} y={226} width={11} height={13} rx={2} fill={P.cream} />
      <path d="M201 229 q5 1 0 7" stroke={P.cream} strokeWidth={2} fill="none" />
      <rect x={190} y={230} width={11} height={4} fill={P.coral} />
      <rect x={191} y={227} width={2} height={10} rx={1} fill="#FFFFFF" opacity={0.6} />
      <path d="M193 222 q-2 -4 1 -7 M198 222 q-2 -4 1 -7" stroke={P.grey} strokeWidth={1} fill="none" />
      {/* celular */}
      <rect x={210} y={236} width={14} height={6} rx={1.5} fill={P.ink} transform="rotate(-8 217 239)" />
      {/* botella */}
      <rect x={229} y={218} width={10} height={22} rx={3} fill="#9FD0E6" />
      <rect x={230.5} y={221} width={2.2} height={16} rx={1.1} fill="#FFFFFF" opacity={0.6} />
      <rect x={229} y={226} width={10} height={6} fill={P.navy} opacity={0.35} />
      <rect x={231} y={213} width={6} height={6} rx={1} fill={P.navy} />
      {/* cuaderno y bolígrafo */}
      <path d="M296 230 L326 229 L327 242 L297 243 Z" fill={P.cream} />
      <path d="M300 233 H322 M300 236.5 H320 M300 240 H318" stroke={P.sky} strokeWidth={0.8} />
      <rect x={332} y={236} width={20} height={3} rx={1.5} fill={P.navy} transform="rotate(-15 342 237)" />
      {/* mochila */}
      {shadow(30, 294, 16)}
      <rect x={14} y={252} width={32} height={42} rx={10} fill={P.lavender} />
      <rect x={19} y={270} width={22} height={14} rx={5} fill={P.lavenderDark} />
      <path d="M20 254 q10 -12 20 0" stroke={P.lavenderDark} strokeWidth={3} fill="none" />
      <rect x={16} y={256} width={8} height={32} rx={4} fill="#FFFFFF" opacity={0.18} />
      <path d="M21 277 H39" stroke={P.mustard} strokeWidth={1.3} strokeDasharray="2 1.5" />
    </g>
  );
}

export const universidad: SceneArt = {
  Art,
  items: [
    { en: "ceiling light", es: "lámpara de techo", x: 80, y: 14, r: 16 },
    { en: "projector", es: "proyector", x: 194, y: 11, r: 18 },
    { en: "projector screen", es: "pantalla de proyección", x: 132, y: 38, r: 30 },
    { en: "chart", es: "gráfico", x: 224, y: 60, r: 24 },
    { en: "exit sign", es: "letrero de salida", x: 53, y: 24, ax: 46, ay: 22, r: 20 },
    { en: "bulletin board", es: "cartelera", x: 54, y: 75, r: 30 },
    { en: "diploma", es: "diploma", x: 323, y: 54, r: 20 },
    { en: "clock", es: "reloj", x: 372, y: 50, r: 15 },
    { en: "graduation cap", es: "birrete", x: 322, y: 86, r: 14 },
    { en: "fire extinguisher", es: "extintor", x: 28, y: 204, r: 20 },
    { en: "lectern", es: "atril", x: 323, y: 196, r: 26 },
    { en: "microphone", es: "micrófono", x: 296, y: 124, ax: 310, ay: 130, r: 10 },
    { en: "professor", es: "profesor", x: 368, y: 196, r: 26 },
    { en: "glasses", es: "gafas", x: 348, y: 126, ax: 362, ay: 147, r: 10 },
    { en: "student", es: "estudiante", x: 122, y: 222, r: 24 },
    { en: "headphones", es: "audífonos", x: 262, y: 166, r: 20 },
    { en: "laptop", es: "portátil", x: 81, y: 225, r: 22 },
    { en: "textbook", es: "libro de texto", x: 166, y: 234, r: 16 },
    { en: "coffee cup", es: "taza de café", x: 182, y: 212, ax: 195, ay: 230, r: 11 },
    { en: "cell phone", es: "celular", x: 212, y: 218, ax: 217, ay: 238, r: 10 },
    { en: "water bottle", es: "botella de agua", x: 234, y: 230, r: 12 },
    { en: "notebook", es: "cuaderno", x: 311, y: 236, r: 15 },
    { en: "pen", es: "bolígrafo", x: 352, y: 222, ax: 342, ay: 237, r: 10 },
    { en: "desk", es: "mesa", x: 205, y: 262, r: 32 },
    { en: "backpack", es: "mochila", x: 30, y: 272, r: 20 },
  ],
};
