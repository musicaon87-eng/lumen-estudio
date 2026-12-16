import { P, Person, Plant, gloss, shadow, sideShade } from "../art";
import type { SceneArt } from "./types";

function Sign({ x, w, text, color }: { x: number; w: number; text: string; color: string }) {
  return (
    <g>
      <rect x={x} y={20} width={w} height={16} rx={3} fill={color} />
      <rect x={x + 1} y={21} width={w - 2} height={6} rx={2.5} fill="#FFFFFF" opacity={0.18} />
      <text x={x + w / 2 - 6} y={31.5} fontSize={9.5} fontWeight={800} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif" letterSpacing={1.5}>
        {text}
      </text>
    </g>
  );
}

function Art() {
  return (
    <g>
      {/* paredes y pisos */}
      <rect x={0} y={0} width={400} height={300} fill="#EEE8F3" />
      <rect x={0} y={236} width={400} height={64} fill="#D9D2C6" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={i * 52} y={236} width={1.5} height={64} fill="#000" opacity={0.06} />
      ))}
      <rect x={0} y={262} width={400} height={1.5} fill="#000" opacity={0.05} />
      <rect x={0} y={0} width={400} height={236} fill="url(#lx-wall)" />
      <rect x={0} y={236} width={400} height={64} fill="url(#lx-floor)" />
      {/* reflejos del piso brillante */}
      {[60, 150, 250, 330].map((x) => (
        <path key={`rf${x}`} d={`M${x} 242 L${x + 14} 242 L${x + 4} 298 L${x - 10} 298 Z`} fill="#FFFFFF" opacity={0.12} />
      ))}
      <rect x={0} y={236} width={400} height={3} fill="#000" opacity={0.08} />
      {/* tragaluz */}
      <rect x={0} y={0} width={400} height={14} fill="url(#lx-sky)" />
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x={i * 32} y={0} width={2} height={14} fill="#FFFFFF" opacity={0.8} />
      ))}
      <rect x={0} y={13} width={400} height={3} fill="#CFC6DA" />
      {/* tiendas del piso de arriba */}
      <rect x={10} y={18} width={104} height={70} rx={2} fill="#F7F1E8" />
      <Sign x={14} w={96} text="SHOES" color={P.coral} />
      <rect x={18} y={40} width={88} height={44} fill={P.skyLight} opacity={0.7} />
      <path d="M24 82 L44 42 H52 L32 82 Z M86 82 L102 50 V60 L94 82 Z" fill="#FFFFFF" opacity={0.25} />
      <rect x={22} y={62} width={80} height={3} fill={P.wood} />
      <path d="M30 60 q2 -8 10 -6 l10 2 q4 2 2 4 Z" fill={P.coral} />
      <path d="M58 60 q1 -9 12 -6 l8 3 q3 2 1 3 Z" fill={P.navy} />
      <path d="M84 60 v-12 h6 v8 q8 1 8 4 Z" fill={P.woodDark} />
      <path d="M36 80 q2 -7 9 -5 l9 2 q3 2 1 3 Z" fill={P.teal} />
      <path d="M66 80 q2 -7 9 -5 l9 2 q3 2 1 3 Z" fill={P.lavenderDark} />
      <rect x={124} y={18} width={122} height={70} rx={2} fill="#3B3150" />
      <rect x={128} y={20} width={114} height={16} rx={3} fill="#2A2238" />
      <text x={179} y={31.5} fontSize={10} fontWeight={800} textAnchor="middle" fill={P.mustard} fontFamily="Inter, sans-serif" letterSpacing={2}>
        CINEMA
      </text>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i}>
          <circle cx={132 + i * 9.5} cy={38} r={3} fill={P.mustard} opacity={0.2} />
          <circle cx={132 + i * 9.5} cy={38} r={1.4} fill={P.mustard} />
        </g>
      ))}
      <rect x={136} y={44} width={34} height={40} rx={2} fill={P.coral} />
      <circle cx={153} cy={58} r={8} fill={P.mustard} />
      <path d="M140 80 L153 64 L166 80 Z" fill={P.coralDark} />
      <rect x={180} y={44} width={56} height={40} rx={2} fill="#4A3F63" />
      <rect x={196} y={56} width={24} height={28} rx={2} fill="#2A2238" />
      <rect x={256} y={18} width={90} height={70} rx={2} fill="#FBF3E4" />
      <Sign x={260} w={82} text="TOYS" color={P.teal} />
      <rect x={264} y={40} width={74} height={44} fill={P.skyLight} opacity={0.7} />
      <path d="M268 82 L286 44 H292 L274 82 Z" fill="#FFFFFF" opacity={0.25} />
      {/* osito */}
      <circle cx={288} cy={56} r={4} fill="#B07D52" />
      <circle cx={304} cy={56} r={4} fill="#B07D52" />
      <circle cx={296} cy={62} r={9} fill="#C68E5E" />
      <ellipse cx={296} cy={78} rx={10} ry={8} fill="#C68E5E" />
      <circle cx={293} cy={61} r={1.2} fill={P.ink} />
      <circle cx={299} cy={61} r={1.2} fill={P.ink} />
      <ellipse cx={296} cy={65} rx={2.5} ry={2} fill="#E9C9A3" />
      <rect x={316} y={70} width={10} height={10} fill={P.mustard} />
      <rect x={324} y={62} width={10} height={10} fill={P.red} />
      <circle cx={322} cy={53} r={6} fill={P.sky} />
      <path d="M316 53 h12" stroke="#FFFFFF" strokeWidth={1.4} />
      {/* piso intermedio y baranda de vidrio */}
      <rect x={0} y={100} width={360} height={12} fill="#CFC6DA" />
      <rect x={0} y={112} width={360} height={5} fill="#000" opacity={0.06} />
      <rect x={0} y={100} width={360} height={2} fill="#FFFFFF" opacity={0.5} />
      <rect x={0} y={84} width={300} height={16} fill="#BFDDF0" opacity={0.45} />
      <rect x={0} y={82} width={300} height={3} rx={1.5} fill={P.greyDark} />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 50} y={84} width={1.5} height={16} fill={P.greyDark} opacity={0.6} />
      ))}
      {/* ascensor */}
      <rect x={354} y={16} width={40} height={220} fill="#BFDDF0" opacity={0.55} />
      <rect x={354} y={16} width={3} height={220} fill={P.greyDark} />
      <rect x={391} y={16} width={3} height={220} fill={P.greyDark} />
      <path d="M360 230 L380 20 H386 L366 230 Z" fill="#FFFFFF" opacity={0.18} />
      <rect x={360} y={130} width={28} height={36} rx={3} fill="#9FB3C8" />
      <rect x={360} y={130} width={28} height={4} rx={2} fill="#FFFFFF" opacity={0.3} />
      <rect x={364} y={134} width={20} height={14} rx={2} fill={P.skyLight} />
      <rect x={373} y={16} width={1.5} height={114} fill={P.greyDark} />
      {/* tienda de ropa del primer piso */}
      <rect x={10} y={118} width={114} height={118} rx={2} fill="#F7EDE4" />
      <rect x={14} y={122} width={106} height={110} fill={P.skyLight} opacity={0.6} />
      <path d="M18 230 L64 124 H76 L30 230 Z M96 230 L118 178 V200 L108 230 Z" fill="#FFFFFF" opacity={0.2} />
      <rect x={14} y={226} width={106} height={6} fill={P.wood} />
      {/* maniquí */}
      <rect x={58.5} y={212} width={3} height={14} fill={P.greyDark} />
      <ellipse cx={60} cy={226} rx={10} ry={2.5} fill={P.greyDark} />
      <path d="M48 168 Q60 162 72 168 L76 212 H44 Z" fill={P.lavender} />
      <rect x={56} y={158} width={8} height={10} fill="#E8DCCF" />
      <circle cx={60} cy={150} r={10} fill="#E8DCCF" />
      <path d="M46 172 L40 196 M74 172 L80 196" stroke="#E8DCCF" strokeWidth={4} strokeLinecap="round" />
      {/* letrero de rebajas */}
      <path d="M95 122 V130 M113 122 V130" stroke={P.greyDark} strokeWidth={0.8} />
      <rect x={90} y={130} width={28} height={16} rx={2} fill={P.red} />
      <text x={104} y={141} fontSize={7.5} fontWeight={800} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif">
        SALE
      </text>
      {/* letrero de baños */}
      <path d="M185 112 V118" stroke={P.greyDark} />
      <rect x={170} y={118} width={30} height={16} rx={3} fill={P.navy} />
      <circle cx={180} cy={123} r={2} fill={P.cream} />
      <path d="M177 132 l3 -7 l3 7 Z" fill={P.cream} />
      <circle cx={191} cy={123} r={2} fill={P.cream} />
      <rect x={189} y={125} width={4} height={7} rx={1} fill={P.cream} />
      {/* directorio */}
      <rect x={136} y={144} width={30} height={60} rx={4} fill={P.navy} />
      <rect x={140} y={148} width={22} height={34} rx={2} fill={P.cream} />
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => <rect key={`${r}${c}`} x={142 + c * 10} y={151 + r * 10} width={8} height={7} fill={[P.coral, P.teal, P.mustard, P.lavender, P.sky, P.green][r * 2 + c]} />),
      )}
      <circle cx={147} cy={178} r={2} fill={P.red} />
      <rect x={146} y={204} width={10} height={30} fill={P.navy} />
      {sideShade(158, 144, 8, 60, 4)}
      <rect x={140} y={148} width={22} height={34} rx={2} fill="url(#lx-glass)" opacity={0.6} />
      {/* escalera eléctrica */}
      <path d="M170 236 L296 104 L318 104 L196 236 Z" fill="#B8B2C2" />
      <path d="M190 236 L312 104 L318 104 L196 236 Z" fill="#000" opacity={0.08} />
      <path d="M170 236 L296 104 L296 90 L170 222 Z" fill="#BFDDF0" opacity={0.55} />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${178 + i * 9} ${228 - i * 9.4} h19`} stroke="#8E879B" strokeWidth={1.6} />
      ))}
      <path d="M196 236 L318 104 L318 90 L196 222 Z" fill="#BFDDF0" opacity={0.4} />
      <path d="M170 222 L296 90 M196 222 L318 90" stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M170 236 L170 222 M196 236 L196 222" stroke={P.greyDark} strokeWidth={2} />
      {/* cajero automático */}
      {shadow(328, 236, 20)}
      <rect x={310} y={148} width={36} height={88} rx={3} fill="#5C6E85" />
      {sideShade(334, 148, 12, 88, 3)}
      <rect x={312} y={150} width={3} height={84} rx={1.5} fill="#FFFFFF" opacity={0.18} />
      <rect x={315} y={154} width={26} height={18} rx={2} fill={P.skyLight} />
      <rect x={318} y={158} width={14} height={2} rx={1} fill={P.navy} opacity={0.6} />
      <rect x={318} y={163} width={18} height={1.6} rx={0.8} fill={P.navy} opacity={0.35} />
      <rect x={315} y={154} width={26} height={18} rx={2} fill="url(#lx-glass)" opacity={0.6} />
      <rect x={316} y={178} width={24} height={14} rx={1} fill="#4A5A6E" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={318 + c * 7.5} y={180 + r * 4} width={5} height={2.5} fill={P.grey} />))}
      <rect x={318} y={198} width={20} height={3} rx={1} fill={P.ink} />
      <text x={328} y={226} fontSize={8} fontWeight={800} textAnchor="middle" fill={P.cream} fontFamily="Inter, sans-serif">
        ATM
      </text>
      {/* banca y caneca */}
      {shadow(50, 286, 34)}
      <rect x={18} y={258} width={64} height={6} rx={2} fill={P.wood} />
      <rect x={18} y={266} width={64} height={6} rx={2} fill={P.wood} />
      {gloss(18, 258, 64, 3)}
      {gloss(18, 266, 64, 3)}
      <rect x={24} y={272} width={4} height={14} fill={P.greyDark} />
      <rect x={72} y={272} width={4} height={14} fill={P.greyDark} />
      {shadow(98, 292, 11)}
      <path d="M89 268 H107 L105 292 H91 Z" fill={P.greenDark} />
      <rect x={87} y={265} width={22} height={4} rx={2} fill={P.green} />
      <rect x={91} y={270} width={3} height={20} rx={1.5} fill="#FFFFFF" opacity={0.22} />
      <path d="M95 280 l3 -4 l3 4 l-3 -1.5 Z" fill="#FFFFFF" opacity={0.6} />
      {/* fuente */}
      {shadow(208, 292, 44)}
      <ellipse cx={208} cy={280} rx={42} ry={10} fill="#9FB3C8" />
      <path d="M166 280 V288 Q208 300 250 288 V280" fill="#B8C7D6" />
      <ellipse cx={208} cy={279} rx={36} ry={7} fill="#8CC5E3" />
      <rect x={205} y={256} width={6} height={22} fill="#B8C7D6" />
      <path d="M208 256 Q188 246 180 276 M208 256 Q228 246 236 276 M208 256 Q208 240 208 252" stroke="#8CC5E3" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <path d="M208 256 Q190 248 182 274 M208 256 Q226 248 234 274" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={0.8} fill="none" />
      <ellipse cx={196} cy={278} rx={10} ry={2} fill="#FFFFFF" opacity={0.4} />
      <ellipse cx={224} cy={281} rx={7} ry={1.5} fill="#FFFFFF" opacity={0.35} />
      {[[184, 270], [232, 271], [208, 246]].map(([x, y]) => (
        <circle key={`dr${x}`} cx={x} cy={y} r={1.3} fill="#FFFFFF" opacity={0.8} />
      ))}
      {/* comprador con bolsas */}
      <Person x={142} y={294} s={0.85} skin={P.skin1} hair={P.hair3} shirt={P.mustard} pants={P.navy} style="long" />
      <path d="M120 262 h14 l2 18 h-18 Z" fill={P.coral} />
      <path d="M124 262 q3 -6 6 0" stroke={P.coralDark} strokeWidth={1.4} fill="none" />
      <path d="M150 262 h16 l2 20 h-20 Z" fill={P.lavenderDark} />
      <path d="M154 262 q4 -6 8 0" stroke={P.lavender} strokeWidth={1.4} fill="none" />
      <rect x={122} y={264} width={3} height={14} rx={1.5} fill="#FFFFFF" opacity={0.3} />
      <rect x={152} y={264} width={3} height={16} rx={1.5} fill="#FFFFFF" opacity={0.25} />
      {/* niño con globo */}
      <path d="M270 258 Q276 232 282 214" stroke={P.greyDark} strokeWidth={0.8} fill="none" />
      <ellipse cx={283} cy={203} rx={9} ry={11} fill={P.red} />
      <path d="M281 214 l2 3 l2 -3 Z" fill={P.red} />
      <circle cx={280} cy={199} r={2.5} fill="#FFFFFF" opacity={0.4} />
      <Person x={266} y={294} s={0.6} skin={P.skin2} hair={P.hair1} shirt={P.teal} pants={P.mustardDark} style="short" arms="wave" />
      {/* guardia de seguridad */}
      <Person x={342} y={294} s={0.92} skin={P.skin3} hair={P.hair2} shirt="#34495E" pants="#2C3E50" style="short" />
      <rect x={333} y={244} width={7} height={5} rx={1} fill={P.mustard} />
      <path d="M327 204 Q342 193 357 204 L356 208 H328 Z" fill="#2C3E50" />
      <path d="M340 207 H360 Q360 210 356 210 H340 Z" fill="#22303E" />
      <circle cx={342} cy={200} r={2} fill={P.mustard} />
      <Plant x={384} y={294} s={0.9} pot={P.teal} />
    </g>
  );
}

export const centroComercial: SceneArt = {
  Art,
  items: [
    { en: "skylight", es: "tragaluz, claraboya", x: 216, y: 9, r: 14 },
    { en: "shoe store", es: "zapatería", x: 104, y: 28, r: 20 },
    { en: "sneakers", es: "tenis", x: 48, y: 72, ax: 41, ay: 78, r: 12 },
    { en: "movie theater", es: "cine", x: 236, y: 28, r: 20 },
    { en: "movie poster", es: "afiche de película", x: 153, y: 72, r: 16 },
    { en: "toy store", es: "juguetería", x: 336, y: 28, r: 20 },
    { en: "teddy bear", es: "oso de peluche", x: 296, y: 72, r: 14 },
    { en: "railing", es: "baranda", x: 20, y: 92, r: 14 },
    { en: "elevator", es: "ascensor", x: 374, y: 186, r: 22 },
    { en: "escalator", es: "escalera eléctrica", x: 246, y: 170, r: 26 },
    { en: "shop window", es: "vitrina", x: 30, y: 135, r: 22 },
    { en: "mannequin", es: "maniquí", x: 60, y: 188, r: 22 },
    { en: "sale sign", es: "letrero de rebajas", x: 104, y: 160, ax: 104, ay: 146, r: 12 },
    { en: "restroom sign", es: "letrero de baños", x: 213, y: 124, ax: 200, ay: 126, r: 14 },
    { en: "directory", es: "directorio, mapa", x: 151, y: 194, r: 18 },
    { en: "ATM", es: "cajero automático", x: 328, y: 163, r: 22 },
    { en: "bench", es: "banca", x: 50, y: 270, r: 22 },
    { en: "trash can", es: "caneca", x: 98, y: 252, ax: 98, ay: 268, r: 12 },
    { en: "shopper", es: "compradora", x: 142, y: 252, r: 22 },
    { en: "shopping bags", es: "bolsas de compras", x: 158, y: 276, r: 14 },
    { en: "fountain", es: "fuente", x: 208, y: 282, r: 26 },
    { en: "child", es: "niño", x: 266, y: 272, r: 16 },
    { en: "balloon", es: "globo", x: 283, y: 203, r: 13 },
    { en: "security guard", es: "guardia de seguridad", x: 342, y: 248, r: 22 },
    { en: "plant", es: "planta", x: 384, y: 262, r: 16 },
  ],
};
