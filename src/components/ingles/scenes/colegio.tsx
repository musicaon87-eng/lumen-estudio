import { BookRow, Bust, P, Person, Plant, Room, WallClock, Window, shadow } from "../art";
import type { SceneArt } from "./types";

function Art() {
  return (
    <g>
      <Room floorY={226} />
      {/* cartel del abecedario */}
      <rect x={120} y={6} width={176} height={18} rx={4} fill={P.cream} />
      {"ABCDEFG".split("").map((c, i) => (
        <text key={c} x={132 + i * 21} y={20} fontSize={11} fontWeight={700} textAnchor="middle" fill={[P.coral, P.teal, P.mustardDark, P.lavenderDark, P.navy, P.greenDark, P.red][i]} fontFamily="Inter, sans-serif">
          {c}
        </text>
      ))}
      {/* pizarra */}
      <rect x={106} y={29} width={178} height={88} rx={5} fill={P.woodDark} />
      <rect x={111} y={34} width={168} height={78} rx={3} fill="#3F6B57" />
      <text x={150} y={64} fontSize={15} fill="#F4F1E6" fontFamily="Caveat, cursive" opacity={0.95}>2 + 2 = 4</text>
      <path d="M200 82 L222 46 L244 82 Z" stroke="#F4F1E6" strokeWidth={1.5} fill="none" opacity={0.9} />
      <text x={130} y={96} fontSize={12} fill="#F4F1E6" fontFamily="Caveat, cursive" opacity={0.85}>Hello!</text>
      <rect x={104} y={114} width={182} height={5} rx={2} fill={P.wood} />
      <rect x={222} y={110} width={11} height={4} rx={1.5} fill={P.cream} />
      <rect x={249} y={107} width={17} height={7} rx={1.5} fill={P.navy} />
      <rect x={249} y={111} width={17} height={3} fill={P.grey} />
      {/* mapa */}
      <rect x={14} y={22} width={78} height={52} rx={3} fill={P.cream} />
      <rect x={18} y={26} width={70} height={44} fill="#A9D3E8" />
      <path d="M24 36 q8 -6 14 0 q4 8 -2 12 q-8 2 -12 -4 Z M48 34 q10 -4 16 2 q2 8 -6 14 q-2 10 -6 4 q-6 -10 -4 -20 Z M68 50 q8 -2 12 4 q-2 8 -10 6 Z" fill={P.green} />
      <rect x={14} y={18} width={78} height={5} rx={2} fill={P.woodDark} />
      {/* reloj y ventana */}
      <WallClock x={318} y={40} r={13} />
      <Window x={302} y={70} w={80} h={68} />
      {/* estantería con planta */}
      <rect x={14} y={124} width={78} height={102} rx={3} fill={P.wood} />
      <rect x={19} y={129} width={68} height={92} fill={P.woodDark} />
      <rect x={19} y={157} width={68} height={4} fill={P.wood} />
      <rect x={19} y={191} width={68} height={4} fill={P.wood} />
      <BookRow x={21} y={157} w={64} />
      <BookRow x={21} y={191} w={64} colors={[P.sky, P.mustard, P.coral, P.teal, P.lavender]} />
      <rect x={24} y={206} width={22} height={15} rx={2} fill={P.mustard} />
      <rect x={52} y={204} width={30} height={17} rx={2} fill={P.coral} />
      <Plant x={40} y={124} s={0.62} pot={P.teal} />
      {/* escritorio de la profesora */}
      {shadow(155, 229, 60)}
      <rect x={102} y={166} width={106} height={8} rx={2} fill={P.woodLight} />
      <rect x={106} y={174} width={98} height={52} rx={2} fill={P.wood} />
      <rect x={112} y={182} width={40} height={16} rx={2} fill={P.woodLight} opacity={0.6} />
      <circle cx={132} cy={190} r={2} fill={P.woodDark} />
      {/* globo terráqueo */}
      <rect x={116} y={161} width={14} height={5} rx={2} fill={P.woodDark} />
      <rect x={121.5} y={152} width={3} height={10} fill={P.woodDark} />
      <circle cx={123} cy={142} r={12} fill="#7FB8D8" />
      <path d="M115 137 q6 -6 12 -2 q2 6 -4 8 q-6 0 -8 -6 Z M126 146 q6 -2 8 4 q-4 4 -8 0 Z" fill={P.green} />
      <path d="M110 140 a13 13 0 0 0 26 4" stroke={P.mustardDark} strokeWidth={2} fill="none" />
      {/* libros apilados */}
      <rect x={152} y={159} width={30} height={7} rx={1.5} fill={P.coral} />
      <rect x={155} y={152} width={26} height={7} rx={1.5} fill={P.teal} />
      <rect x={153} y={145} width={28} height={7} rx={1.5} fill={P.mustard} />
      {/* manzana */}
      <circle cx={195} cy={159} r={7} fill={P.red} />
      <path d="M195 152 q1 -4 4 -5" stroke={P.woodDark} strokeWidth={1.5} fill="none" />
      <path d="M197 150 q5 -3 7 1 q-4 2 -7 -1 Z" fill={P.green} />
      {/* profesora */}
      <Person x={232} y={228} skin={P.skin2} hair={P.hair1} shirt={P.lavender} pants={P.navy} style="bun" glasses />
      {/* pupitre del estudiante (derecha) */}
      <Bust x={300} y={240} skin={P.skin1} hair={P.hair3} shirt={P.mustard} style="short" />
      {shadow(300, 292, 50)}
      <path d="M252 236 H348 L344 244 H256 Z" fill={P.woodLight} />
      <rect x={258} y={244} width={84} height={20} rx={2} fill={P.wood} />
      <rect x={262} y={264} width={6} height={28} fill={P.greyDark} />
      <rect x={332} y={264} width={6} height={28} fill={P.greyDark} />
      <rect x={265} y={231} width={22} height={7} rx={3} fill={P.lavenderDark} />
      <rect x={329} y={232} width={12} height={6} rx={1.5} fill={P.sky} />
      <circle cx={335} cy={235} r={1.5} fill={P.ink} />
      {/* pupitre de adelante (izquierda) con útiles */}
      {shadow(115, 296, 90)}
      <path d="M28 244 H204 L198 254 H34 Z" fill={P.woodLight} />
      <rect x={36} y={254} width={160} height={18} rx={2} fill={P.wood} />
      <rect x={42} y={272} width={7} height={24} fill={P.greyDark} />
      <rect x={183} y={272} width={7} height={24} fill={P.greyDark} />
      <path d="M42 236 L66 234 L68 248 L44 250 Z" fill={P.coral} />
      <path d="M45 238 L64 236.5" stroke={P.cream} strokeWidth={1} />
      <rect x={76} y={244} width={26} height={4} rx={2} fill={P.mustard} transform="rotate(-12 89 246)" />
      <path d="M100 240 l6 1 l-5 3 Z" fill={P.ink} transform="rotate(-12 89 246)" />
      <rect x={108} y={240} width={34} height={6} rx={1} fill={P.mustard} opacity={0.85} />
      {[112, 117, 122, 127, 132, 137].map((t) => (
        <rect key={t} x={t} y={240} width={0.8} height={3} fill={P.ink} />
      ))}
      <rect x={148} y={232} width={18} height={14} rx={2} fill={P.navy} />
      <rect x={151} y={235} width={12} height={3} fill={P.skyLight} />
      {[0, 1, 2].map((c) => (
        <rect key={c} x={151 + c * 4.2} y={240} width={3} height={2} fill={P.cream} />
      ))}
      <rect x={174} y={233} width={20} height={14} rx={1.5} fill={P.cream} />
      {[P.red, P.mustard, P.teal, P.lavenderDark, P.coral].map((c, i) => (
        <rect key={c} x={176 + i * 3.6} y={228 - (i % 2) * 2} width={2.6} height={8} rx={1} fill={c} />
      ))}
      {/* mochila */}
      {shadow(226, 294, 18)}
      <rect x={210} y={254} width={32} height={40} rx={10} fill={P.teal} />
      <rect x={215} y={272} width={22} height={14} rx={5} fill={P.tealDark} />
      <path d="M216 256 q10 -12 20 0" stroke={P.tealDark} strokeWidth={3} fill="none" />
      {/* papelera */}
      {shadow(372, 294, 16)}
      <path d="M358 258 H386 L383 294 H361 Z" fill={P.greyDark} />
      <rect x={356} y={255} width={32} height={5} rx={2} fill={P.grey} />
      <path d="M366 262 V290 M372 262 V290 M378 262 V290" stroke="#000" strokeOpacity={0.12} />
    </g>
  );
}

export const colegio: SceneArt = {
  Art,
  items: [
    { en: "alphabet poster", es: "cartel del abecedario", x: 284, y: 15, r: 16 },
    { en: "chalkboard", es: "pizarra", x: 132, y: 47, r: 30 },
    { en: "chalk", es: "tiza", x: 210, y: 99, ax: 227, ay: 112, r: 9 },
    { en: "eraser", es: "borrador", x: 272, y: 98, ax: 257, ay: 110, r: 11 },
    { en: "map", es: "mapa", x: 52, y: 48, r: 26 },
    { en: "clock", es: "reloj", x: 318, y: 40, r: 18 },
    { en: "window", es: "ventana", x: 360, y: 118, r: 28 },
    { en: "plant", es: "planta", x: 40, y: 100, r: 18 },
    { en: "bookshelf", es: "estantería", x: 70, y: 175, r: 30 },
    { en: "teacher", es: "profesora", x: 232, y: 178, r: 26 },
    { en: "teacher's desk", es: "escritorio", x: 178, y: 196, r: 30 },
    { en: "globe", es: "globo terráqueo", x: 123, y: 141, r: 15 },
    { en: "books", es: "libros", x: 167, y: 155, r: 14 },
    { en: "apple", es: "manzana", x: 196, y: 159, r: 10 },
    { en: "student", es: "estudiante", x: 300, y: 218, r: 24 },
    { en: "desk", es: "pupitre", x: 115, y: 264, r: 30 },
    { en: "pencil case", es: "estuche", x: 262, y: 213, ax: 276, ay: 234, r: 12 },
    { en: "pencil sharpener", es: "sacapuntas", x: 348, y: 214, ax: 335, ay: 235, r: 9 },
    { en: "notebook", es: "cuaderno", x: 46, y: 221, ax: 55, ay: 242, r: 14 },
    { en: "pencil", es: "lápiz", x: 80, y: 221, ax: 89, ay: 245, r: 12 },
    { en: "ruler", es: "regla", x: 116, y: 221, ax: 125, ay: 243, r: 16 },
    { en: "calculator", es: "calculadora", x: 150, y: 218, ax: 157, ay: 239, r: 10 },
    { en: "crayons", es: "crayones", x: 196, y: 214, ax: 184, ay: 234, r: 10 },
    { en: "backpack", es: "mochila", x: 226, y: 270, r: 20 },
    { en: "trash can", es: "papelera, caneca", x: 372, y: 275, r: 18 },
  ],
};
