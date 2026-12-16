import { Bust, P, Person, Plant, Room, WallClock, Window, shadow } from "../art";
import type { SceneArt } from "./types";

/** Piernas de una persona sentada: muslos sobre el cojín (lap) y pantorrillas al frente (shins). */
function Lap({ x, y, pants }: { x: number; y: number; pants: string }) {
  return <rect x={x - 16} y={y} width={32} height={15} rx={7} fill={pants} />;
}

function Shins({ x, y, pants, shoes = P.ink }: { x: number; y: number; pants: string; shoes?: string }) {
  return (
    <g>
      <rect x={x - 13} y={y} width={11} height={224 - y} rx={5} fill={pants} />
      <rect x={x + 2} y={y} width={11} height={224 - y} rx={5} fill={pants} />
      <ellipse cx={x - 8} cy={224} rx={8} ry={3.5} fill={shoes} />
      <ellipse cx={x + 8} cy={224} rx={8} ry={3.5} fill={shoes} />
    </g>
  );
}

function Art() {
  return (
    <g>
      <Room floorY={226} wall="#E6F0EA" floor="#D3B38A" />
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={i * 20 + 9} y={0} width={2} height={221} fill="#FFFFFF" opacity={0.35} />
      ))}
      {/* ventana con cortinas */}
      <Window x={30} y={40} w={58} h={66} curtain={P.coral} />
      {/* cuadro */}
      <rect x={124} y={34} width={62} height={46} rx={2} fill={P.woodDark} />
      <rect x={128} y={38} width={54} height={38} fill="#CFE3F0" />
      <path d="M128 76 L146 54 L158 66 L168 56 L182 76 Z" fill={P.greenDark} />
      <circle cx={170} cy={47} r={5} fill={P.mustard} />
      <WallClock x={226} y={46} r={12} />
      {/* lámpara de pie */}
      <rect x={100.5} y={110} width={3} height={114} fill={P.ink} />
      <ellipse cx={102} cy={224} rx={10} ry={3} fill={P.ink} />
      <path d="M88 112 L94 90 H110 L116 112 Z" fill={P.mustard} />
      {/* sillón con la abuela */}
      {shadow(50, 226, 38)}
      <rect x={16} y={128} width={68} height={70} rx={14} fill={P.lavenderDark} />
      <Bust x={50} y={188} skin={P.skin1} hair={P.hairGrey} shirt={P.coral} style="bun" glasses />
      <rect x={20} y={182} width={60} height={16} rx={6} fill={P.lavender} />
      <Lap x={50} y={180} pants={P.navy} />
      <rect x={10} y={150} width={14} height={58} rx={6} fill={P.lavender} />
      <rect x={76} y={150} width={14} height={58} rx={6} fill={P.lavender} />
      <rect x={20} y={196} width={60} height={14} rx={3} fill={P.lavenderDark} />
      <Shins x={50} y={194} pants={P.navy} />
      {/* abuelo */}
      <Person x={298} y={226} skin={P.skin1} hair={P.hairGrey} shirt={P.mustardDark} pants={P.woodDark} style="bald" glasses />
      <rect x={312} y={186} width={9} height={11} rx={2} fill={P.cream} />
      <path d="M321 189 q4 1 0 6" stroke={P.cream} strokeWidth={1.5} fill="none" />
      {/* sofá con papá y mamá */}
      {shadow(192, 226, 90)}
      <rect x={118} y={128} width={150} height={56} rx={14} fill={P.teal} />
      <Bust x={160} y={188} skin={P.skin2} hair={P.hair2} shirt={P.sky} style="short" />
      <Bust x={222} y={188} skin={P.skin2} hair={P.hair1} shirt={P.pink} style="long" />
      <rect x={116} y={180} width={156} height={18} rx={6} fill="#5E9D92" />
      <Lap x={160} y={180} pants={P.navy} />
      <Lap x={222} y={180} pants={P.ink} />
      <rect x={116} y={196} width={156} height={16} rx={4} fill={P.tealDark} />
      <rect x={108} y={150} width={18} height={62} rx={8} fill={P.teal} />
      <rect x={262} y={150} width={18} height={62} rx={8} fill={P.teal} />
      <rect x={124} y={212} width={6} height={12} fill={P.woodDark} />
      <rect x={258} y={212} width={6} height={12} fill={P.woodDark} />
      <Shins x={160} y={194} pants={P.navy} />
      <Shins x={222} y={194} pants={P.ink} shoes={P.red} />
      {/* cojín */}
      <rect x={242} y={156} width={22} height={22} rx={6} fill={P.mustard} transform="rotate(12 253 167)" />
      <circle cx={253} cy={167} r={3} fill={P.mustardDark} />
      {/* gato sobre el brazo del sofá */}
      <ellipse cx={271} cy={145} rx={12} ry={7} fill="#E3A35E" />
      <circle cx={282} cy={137} r={7} fill="#E3A35E" />
      <path d="M277 132 l2 -6 l3 4 Z M284 131 l3 -5 l1 6 Z" fill="#E3A35E" />
      <circle cx={280} cy={137} r={1} fill={P.ink} />
      <circle cx={285} cy={137} r={1} fill={P.ink} />
      <path d="M259 146 q-8 -2 -6 -12" stroke="#E3A35E" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* televisor y mueble */}
      <rect x={318} y={96} width={72} height={48} rx={4} fill={P.ink} />
      <rect x={322} y={100} width={64} height={40} rx={2} fill="#9FD0E6" />
      <circle cx={344} cy={122} r={7} fill={P.mustard} />
      <path d="M322 140 L340 124 L352 134 L366 118 L386 140 Z" fill={P.green} />
      <rect x={350} y={144} width={8} height={6} fill={P.ink} />
      {shadow(355, 226, 36)}
      <rect x={322} y={150} width={66} height={74} rx={3} fill={P.wood} />
      <rect x={327} y={156} width={56} height={28} rx={2} fill={P.woodLight} />
      <rect x={327} y={190} width={56} height={28} rx={2} fill={P.woodLight} />
      <circle cx={355} cy={170} r={2} fill={P.woodDark} />
      <circle cx={355} cy={204} r={2} fill={P.woodDark} />
      {/* tapete */}
      <ellipse cx={200} cy={268} rx={156} ry={26} fill={P.lavender} opacity={0.75} />
      <ellipse cx={200} cy={268} rx={140} ry={20} fill="none" stroke={P.cream} strokeWidth={2} strokeDasharray="6 5" opacity={0.8} />
      {/* mesa de centro con florero */}
      {shadow(200, 266, 46)}
      <rect x={156} y={238} width={88} height={7} rx={3} fill={P.woodDark} />
      <rect x={162} y={245} width={5} height={18} fill={P.woodDark} />
      <rect x={233} y={245} width={5} height={18} fill={P.woodDark} />
      <path d="M194 238 q-4 -10 2 -14 h8 q6 4 2 14 Z" fill={P.sky} />
      {[[-8, -26, P.red], [0, -32, P.mustard], [8, -26, P.pink], [-3, -20, P.coral], [5, -19, P.lavenderDark]].map(([dx, dy, c], i) => (
        <g key={i}>
          <path d={`M200 224 L${200 + Number(dx)} ${238 + Number(dy) + 4}`} stroke={P.greenDark} strokeWidth={1.2} />
          <circle cx={200 + Number(dx)} cy={238 + Number(dy)} r={4} fill={String(c)} />
        </g>
      ))}
      {/* bebé */}
      <ellipse cx={200} cy={288} rx={13} ry={9} fill={P.skyLight} />
      <circle cx={200} cy={270} r={10} fill={P.skin1} />
      <path d="M190 268 q10 -12 20 0" fill={P.hair3} opacity={0.8} />
      <circle cx={196} cy={271} r={1.3} fill={P.ink} />
      <circle cx={204} cy={271} r={1.3} fill={P.ink} />
      <circle cx={200} cy={276} r={2.2} fill={P.coral} />
      <circle cx={190} cy={288} r={3.5} fill={P.skin1} />
      <circle cx={210} cy={288} r={3.5} fill={P.skin1} />
      {/* hermano con pelota */}
      <Person x={124} y={294} s={0.62} skin={P.skin2} hair={P.hair1} shirt={P.red} pants={P.navy} style="short" arms="wave" />
      <circle cx={152} cy={286} r={8} fill={P.mustard} />
      <path d="M144 286 h16 M152 278 q-5 8 0 16" stroke={P.red} strokeWidth={1.5} fill="none" />
      {/* hermana con libro */}
      <Person x={276} y={294} s={0.62} skin={P.skin2} hair={P.hair1} shirt={P.lavender} style="long" dress />
      <rect x={278} y={252} width={16} height={12} rx={1.5} fill={P.teal} transform="rotate(-8 286 258)" />
      <rect x={285} y={252} width={1.5} height={12} fill={P.cream} transform="rotate(-8 286 258)" />
      {/* perro */}
      {shadow(346, 296, 26)}
      <ellipse cx={342} cy={284} rx={22} ry={11} fill="#C79A6B" />
      <circle cx={366} cy={276} r={10} fill="#C79A6B" />
      <ellipse cx={360} cy={272} rx={5} ry={9} fill="#9E7449" transform="rotate(20 360 272)" />
      <circle cx={369} cy={275} r={1.3} fill={P.ink} />
      <circle cx={375} cy={279} r={2} fill={P.ink} />
      <path d="M320 282 q-8 -6 -4 -12" stroke="#C79A6B" strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={326} y={290} width={8} height={6} rx={3} fill="#9E7449" />
      <rect x={350} y={290} width={8} height={6} rx={3} fill="#9E7449" />
      <Plant x={24} y={296} s={0.8} pot={P.mustardDark} />
    </g>
  );
}

export const casa: SceneArt = {
  Art,
  items: [
    { en: "window", es: "ventana", x: 46, y: 62, r: 26 },
    { en: "curtains", es: "cortinas", x: 26, y: 98, r: 18 },
    { en: "painting", es: "cuadro, pintura", x: 155, y: 58, r: 24 },
    { en: "clock", es: "reloj", x: 226, y: 46, r: 15 },
    { en: "floor lamp", es: "lámpara de pie", x: 102, y: 101, r: 16 },
    { en: "armchair", es: "sillón, poltrona", x: 17, y: 182, r: 26 },
    { en: "grandmother", es: "abuela", x: 50, y: 172, r: 20 },
    { en: "sofa", es: "sofá", x: 132, y: 168, r: 26 },
    { en: "cushion", es: "cojín", x: 253, y: 167, r: 13 },
    { en: "father", es: "papá", x: 160, y: 172, r: 22 },
    { en: "mother", es: "mamá", x: 222, y: 172, r: 22 },
    { en: "cat", es: "gato", x: 262, y: 118, ax: 270, ay: 142, r: 14 },
    { en: "grandfather", es: "abuelo", x: 298, y: 178, r: 22 },
    { en: "TV", es: "televisor", x: 372, y: 112, r: 26 },
    { en: "TV stand", es: "mueble del televisor", x: 355, y: 204, r: 26 },
    { en: "rug", es: "tapete, alfombra", x: 82, y: 268, r: 22 },
    { en: "coffee table", es: "mesa de centro", x: 236, y: 254, ax: 236, ay: 242, r: 20 },
    { en: "vase", es: "florero", x: 218, y: 220, ax: 202, ay: 231, r: 14 },
    { en: "baby", es: "bebé", x: 200, y: 288, r: 16 },
    { en: "brother", es: "hermano", x: 124, y: 266, r: 18 },
    { en: "ball", es: "pelota", x: 158, y: 286, ax: 152, ay: 286, r: 11 },
    { en: "sister", es: "hermana", x: 270, y: 272, r: 18 },
    { en: "book", es: "libro", x: 300, y: 248, ax: 289, ay: 257, r: 11 },
    { en: "dog", es: "perro", x: 340, y: 283, r: 22 },
    { en: "plant", es: "planta", x: 24, y: 266, r: 16 },
  ],
};
