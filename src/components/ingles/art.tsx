/**
 * Piezas de dibujo compartidas por las escenas del diccionario visual.
 * Estilo de libro ilustrado: formas redondeadas, sin contornos, volumen con luces y sombras suaves,
 * luz cálida que entra desde arriba a la izquierda.
 * Todas las escenas usan un lienzo de 400 × 300.
 */
import type { ReactNode } from "react";

export const P = {
  wall: "#F3E8D6",
  wall2: "#EADBC3",
  floor: "#D8B88E",
  floor2: "#CBA77B",
  wood: "#B07D52",
  woodDark: "#8C5E3C",
  woodLight: "#D4A373",
  teal: "#4F8F84",
  tealDark: "#3A6E66",
  coral: "#E08E79",
  coralDark: "#C46E5A",
  mustard: "#E3B85C",
  mustardDark: "#C99A3A",
  sky: "#8CB6D3",
  skyLight: "#CFE3F0",
  navy: "#3F5D7D",
  lavender: "#B3A4D0",
  lavenderDark: "#8E7DB3",
  green: "#8DBF7A",
  greenDark: "#5E9A55",
  red: "#D9675B",
  pink: "#F2B5B0",
  cream: "#FFF8EC",
  white: "#FFFFFF",
  grey: "#C9C3BA",
  greyDark: "#8D867C",
  ink: "#3D3A36",
  skin1: "#F5CDA8",
  skin2: "#D9A77E",
  skin3: "#A8714D",
  hair1: "#4A3426",
  hair2: "#2E2A28",
  hair3: "#C98B4A",
  hairGrey: "#D8D3CC",
};

/* ------------------------------------------------------------------ */
/* Definiciones (degradados) y marco de la escena                       */
/* ------------------------------------------------------------------ */

/** Degradados compartidos. Los ids son fijos: si hay varias escenas en la página, todas usan las mismas definiciones. */
export function SceneDefs() {
  return (
    <defs>
      <radialGradient id="lx-soft" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#2B1D10" stopOpacity={0.26} />
        <stop offset="60%" stopColor="#2B1D10" stopOpacity={0.12} />
        <stop offset="100%" stopColor="#2B1D10" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="lx-light" cx="18%" cy="8%" r="75%">
        <stop offset="0%" stopColor="#FFF4D8" stopOpacity={0.42} />
        <stop offset="55%" stopColor="#FFF4D8" stopOpacity={0.08} />
        <stop offset="100%" stopColor="#FFF4D8" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="lx-vignette" cx="50%" cy="46%" r="72%">
        <stop offset="62%" stopColor="#3A2614" stopOpacity={0} />
        <stop offset="100%" stopColor="#3A2614" stopOpacity={0.16} />
      </radialGradient>
      <linearGradient id="lx-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.16} />
        <stop offset="100%" stopColor="#7A5634" stopOpacity={0.06} />
      </linearGradient>
      <linearGradient id="lx-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3A2614" stopOpacity={0.14} />
        <stop offset="22%" stopColor="#3A2614" stopOpacity={0.02} />
        <stop offset="100%" stopColor="#3A2614" stopOpacity={0.1} />
      </linearGradient>
      <linearGradient id="lx-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9FCBE6" />
        <stop offset="100%" stopColor="#E6F2F8" />
      </linearGradient>
      <linearGradient id="lx-gloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="lx-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#000000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000000" stopOpacity={0.14} />
      </linearGradient>
      {/* texturas de libro ilustrado */}
      <filter id="lx-grain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0.22  0 0 0 0 0.15  0 0 0 0 0.09  0 0 0 2.2 -1.15" />
      </filter>
      <filter id="lx-grain2" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="21" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.94  0 0 0 2.2 -1.15" />
      </filter>
      <filter id="lx-mottle" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="11" />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.38  0 0 0 0 0.22  0 0 0 1.2 -0.55" />
      </filter>
      <filter id="lx-plaster" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.06 0.09" numOctaves="4" seed="5" />
        <feColorMatrix values="0 0 0 0 0.62  0 0 0 0 0.52  0 0 0 0 0.4  0 0 0 1.1 -0.6" />
      </filter>
      <filter id="lx-woodgrain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.32" numOctaves="3" seed="9" />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0 0.08  0 0 0 1.6 -0.72" />
      </filter>
      <linearGradient id="lx-ao" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3A2614" stopOpacity={0} />
        <stop offset="100%" stopColor="#3A2614" stopOpacity={0.16} />
      </linearGradient>
      <linearGradient id="lx-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.5} />
        <stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.08} />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0.2} />
      </linearGradient>
    </defs>
  );
}

/** Luz cálida desde arriba a la izquierda y viñeta suave; se dibuja encima de la escena. */
export function SceneLight() {
  return (
    <g pointerEvents="none">
      {/* manchas suaves de pintura y grano de papel sobre toda la escena */}
      <rect x={0} y={0} width={400} height={300} filter="url(#lx-mottle)" opacity={0.16} />
      <rect x={0} y={0} width={400} height={300} fill="url(#lx-light)" />
      <rect x={0} y={0} width={400} height={300} fill="url(#lx-vignette)" />
      <rect x={0} y={0} width={400} height={300} filter="url(#lx-grain)" opacity={0.22} />
      <rect x={0} y={0} width={400} height={300} filter="url(#lx-grain2)" opacity={0.28} />
    </g>
  );
}

/** Escena completa: definiciones, dibujo y luz. */
export function SceneFrame({ children }: { children: ReactNode }) {
  return (
    <g>
      <SceneDefs />
      {children}
      <SceneLight />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Utilidades de volumen                                                */
/* ------------------------------------------------------------------ */

/** Sombra suave en el piso (degradado radial, sin bordes duros). */
export const shadow = (cx: number, cy: number, rx: number, ry = rx * 0.2) => <ellipse cx={cx} cy={cy} rx={rx * 1.08} ry={ry * 1.4} fill="url(#lx-soft)" />;

/** Brillo superior (para cajas, mesas, carteles). */
export const gloss = (x: number, y: number, w: number, h: number, rx = 2) => <rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#lx-gloss)" pointerEvents="none" />;

/** Lado en sombra (para dar volumen a la derecha de un objeto). */
export const sideShade = (x: number, y: number, w: number, h: number, rx = 2) => <rect x={x} y={y} width={w} height={h} rx={rx} fill="url(#lx-side)" pointerEvents="none" />;

/* ------------------------------------------------------------------ */
/* Personas                                                             */
/* ------------------------------------------------------------------ */

type PersonProps = {
  x: number;
  y: number;
  s?: number;
  skin?: string;
  hair?: string;
  shirt?: string;
  pants?: string;
  style?: "short" | "long" | "bun" | "bald" | "curly";
  dress?: boolean;
  glasses?: boolean;
  apron?: string;
  arms?: "down" | "wave";
  shoes?: string;
};

/** Persona de pie, con los pies en (x, y). Mide unos 104 px a escala 1. */
export function Person({ x, y, s = 1, skin = P.skin1, hair = P.hair1, shirt = P.teal, pants = P.navy, style = "short", dress, glasses, apron, arms = "down", shoes = P.ink }: PersonProps) {
  const torso = "M-15 -64 Q-15 -72 -7 -72 H7 Q15 -72 15 -64 L16 -33 Q0 -29 -16 -33 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow(0, 0, 20, 4)}
      {/* piernas */}
      {!dress ? (
        <>
          <path d="M-12 -36 H-1.5 L-2.5 -3 Q-7 -1 -11 -3 Z" fill={pants} />
          <path d="M1.5 -36 H12 L11 -3 Q7 -1 2.5 -3 Z" fill={pants} />
          <path d="M1.5 -36 H12 L11 -3 Q9 -2 7 -2 Z" fill="#000" opacity={0.1} />
        </>
      ) : (
        <>
          <rect x={-9} y={-22} width={6} height={20} rx={3} fill={skin} />
          <rect x={3} y={-22} width={6} height={20} rx={3} fill={skin} />
        </>
      )}
      {/* zapatos */}
      <path d="M-14 -1 Q-14 -6 -8 -6 Q-2 -6 -1.5 -1 Z" fill={shoes} />
      <path d="M1.5 -1 Q2 -6 8 -6 Q14 -6 14 -1 Z" fill={shoes} />
      <path d="M-11 -4.5 Q-8 -5.6 -5 -4.8" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={1} fill="none" strokeLinecap="round" />
      <path d="M4.5 -4.8 Q8 -5.6 11 -4.5" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={1} fill="none" strokeLinecap="round" />
      {/* torso */}
      {dress ? (
        <>
          <path d="M-14 -66 Q-14 -73 -7 -73 H7 Q14 -73 14 -66 L21 -21 Q0 -15 -21 -21 Z" fill={shirt} />
          <path d="M7 -73 Q14 -73 14 -66 L21 -21 Q15 -19.5 11 -19 Z" fill="#000" opacity={0.1} />
          <path d="M-12 -44 Q0 -41 12 -44" stroke="#000" strokeOpacity={0.12} strokeWidth={2} fill="none" />
        </>
      ) : (
        <>
          <path d={torso} fill={shirt} />
          <path d="M7 -72 Q15 -72 15 -64 L16 -33 Q12 -31.5 9 -31.2 Z" fill="#000" opacity={0.1} />
          <path d="M-15 -36 Q0 -32 16 -36 L16 -33 Q0 -29 -16 -33 Z" fill="#000" opacity={0.08} />
        </>
      )}
      {apron && (
        <g>
          <path d="M-10 -60 H10 V-27 Q0 -23 -10 -27 Z" fill={apron} />
          <path d="M-10 -60 L-13 -71 M10 -60 L13 -71" stroke={apron} strokeWidth={2} />
          <rect x={-6} y={-46} width={12} height={8} rx={2} fill="#000" opacity={0.07} />
        </g>
      )}
      {/* cuello */}
      <rect x={-4.5} y={-78} width={9} height={9} rx={2} fill={skin} />
      <path d="M-4.5 -74 Q0 -71 4.5 -74 V-72 Q0 -69 -4.5 -72 Z" fill="#000" opacity={0.12} />
      <path d="M-6 -72 L0 -66 L6 -72" stroke="#000" strokeOpacity={0.14} strokeWidth={1.2} fill="none" />
      {/* brazos */}
      {arms === "down" ? (
        <>
          <path d="M-15 -66 Q-22 -64 -22 -56 L-21 -36 Q-17 -34 -14 -36 Z" fill={shirt} />
          <path d="M15 -66 Q22 -64 22 -56 L21 -36 Q17 -34 14 -36 Z" fill={shirt} />
          <path d="M15 -66 Q22 -64 22 -56 L21 -36 Q19 -35 18 -35 Z" fill="#000" opacity={0.12} />
          <circle cx={-17.5} cy={-33} r={4.6} fill={skin} />
          <circle cx={17.5} cy={-33} r={4.6} fill={skin} />
        </>
      ) : (
        <>
          <path d="M-15 -66 Q-22 -64 -22 -56 L-21 -36 Q-17 -34 -14 -36 Z" fill={shirt} />
          <circle cx={-17.5} cy={-33} r={4.6} fill={skin} />
          <path d="M13 -68 Q20 -72 24 -80 L30 -92 Q26 -96 22 -93 L14 -78 Z" fill={shirt} />
          <circle cx={27} cy={-95} r={4.8} fill={skin} />
          <path d="M24 -99 l-1 -4 M27 -100 v-4 M30 -99 l1 -4" stroke={skin} strokeWidth={2} strokeLinecap="round" />
        </>
      )}
      <Head skin={skin} hair={hair} style={style} glasses={glasses} cy={-90} />
    </g>
  );
}

/** Cabeza con cara tierna, centrada en (0, cy). */
export function Head({ skin, hair, style, glasses, cy, r = 16 }: { skin: string; hair: string; style: PersonProps["style"]; glasses?: boolean; cy: number; r?: number }) {
  const shine = "#FFFFFF";
  return (
    <g>
      {/* pelo de atrás */}
      {style === "long" && (
        <path
          d={`M${-r - 3} ${cy - 3} Q${-r - 6} ${cy + r * 0.6} ${-r - 3} ${cy + r + 8} Q${-r + 1} ${cy + r + 14} ${-r * 0.45} ${cy + r + 9} Q0 ${cy + r + 12} ${r * 0.45} ${cy + r + 9} Q${r - 1} ${cy + r + 14} ${r + 3} ${cy + r + 8} Q${r + 6} ${cy + r * 0.6} ${r + 3} ${cy - 3} Z`}
          fill={hair}
        />
      )}
      {style === "bun" && (
        <g>
          <circle cx={0} cy={cy - r - 4} r={8} fill={hair} />
          <path d={`M-4 ${cy - r - 8} Q0 ${cy - r - 11} 4 ${cy - r - 8}`} stroke={shine} strokeOpacity={0.3} strokeWidth={1.5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {style === "curly" && [-14, -8, -2, 4, 10, 15].map((dx) => <circle key={dx} cx={dx} cy={cy - r + 3 - Math.abs(dx) * 0.12} r={7.5} fill={hair} />)}
      {style === "curly" && [-r - 1, r + 1].map((dx) => <circle key={dx} cx={dx} cy={cy - 2} r={5.5} fill={hair} />)}
      {/* orejas */}
      <circle cx={-r + 0.5} cy={cy + 2} r={3.4} fill={skin} />
      <circle cx={r - 0.5} cy={cy + 2} r={3.4} fill={skin} />
      <circle cx={r - 0.5} cy={cy + 2} r={1.6} fill="#000" opacity={0.08} />
      {/* cara */}
      <circle cx={0} cy={cy} r={r} fill={skin} />
      <path d={`M${r * 0.35} ${cy - r * 0.92} A${r} ${r} 0 0 1 ${r * 0.62} ${cy + r * 0.78} A${r * 1.05} ${r * 1.05} 0 0 0 ${r * 0.35} ${cy - r * 0.92} Z`} fill="#000" opacity={0.05} />
      {/* pelo de adelante */}
      {(style === "short" || style === "bun" || style === "long") && (
        <path
          d={
            style === "short"
              ? `M${-r - 0.5} ${cy + 1} Q${-r - 1} ${cy - r - 4} 0 ${cy - r - 4} Q${r + 1} ${cy - r - 4} ${r + 0.5} ${cy + 1} Q${r * 0.7} ${cy - r * 0.45} ${r * 0.15} ${cy - r * 0.55} Q${-r * 0.2} ${cy - r * 0.3} ${-r * 0.55} ${cy - r * 0.5} Q${-r * 0.85} ${cy - r * 0.2} ${-r - 0.5} ${cy + 1} Z`
              : `M${-r - 0.5} ${cy + 2} Q${-r - 1} ${cy - r - 3} 0 ${cy - r - 3} Q${r + 1} ${cy - r - 3} ${r + 0.5} ${cy + 2} Q${r * 0.55} ${cy - r * 0.65} ${-r * 0.05} ${cy - r * 0.6} Q${-r * 0.6} ${cy - r * 0.55} ${-r - 0.5} ${cy + 2} Z`
          }
          fill={hair}
        />
      )}
      {style === "bald" && (
        <g>
          <path d={`M${-r} ${cy + 2} Q${-r + 1} ${cy - 7} ${-r + 6} ${cy - 7} M${r} ${cy + 2} Q${r - 1} ${cy - 7} ${r - 6} ${cy - 7}`} stroke={hair} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M${-r * 0.45} ${cy - r * 0.72} Q0 ${cy - r * 0.95} ${r * 0.3} ${cy - r * 0.78}`} stroke={shine} strokeOpacity={0.45} strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
      )}
      {style !== "bald" && <path d={`M${-r * 0.6} ${cy - r * 0.86} Q${-r * 0.2} ${cy - r * 1.12} ${r * 0.25} ${cy - r * 1.02}`} stroke={shine} strokeOpacity={0.3} strokeWidth={1.8} fill="none" strokeLinecap="round" />}
      {/* cejas */}
      <path d={`M-8 ${cy - 4.5} Q-5.5 ${cy - 6.2} -3 ${cy - 4.8} M3 ${cy - 4.8} Q5.5 ${cy - 6.2} 8 ${cy - 4.5}`} stroke={P.ink} strokeOpacity={0.55} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      {/* ojos con brillo */}
      <ellipse cx={-5.5} cy={cy + 1} rx={2.1} ry={2.5} fill={P.ink} />
      <ellipse cx={5.5} cy={cy + 1} rx={2.1} ry={2.5} fill={P.ink} />
      <circle cx={-4.8} cy={cy + 0.1} r={0.8} fill="#FFFFFF" />
      <circle cx={6.2} cy={cy + 0.1} r={0.8} fill="#FFFFFF" />
      {/* mejillas y boca */}
      <ellipse cx={-9.5} cy={cy + 6.5} rx={3} ry={2} fill="#F08C84" opacity={0.45} />
      <ellipse cx={9.5} cy={cy + 6.5} rx={3} ry={2} fill="#F08C84" opacity={0.45} />
      <path d={`M-3.2 ${cy + 6.5} Q0 ${cy + 9.6} 3.2 ${cy + 6.5}`} stroke={P.ink} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d={`M-0.6 ${cy + 3.6} Q0 ${cy + 4.4} 0.6 ${cy + 3.6}`} stroke="#000" strokeOpacity={0.18} strokeWidth={1} fill="none" strokeLinecap="round" />
      {glasses && (
        <g stroke={P.ink} strokeWidth={1.2} fill="#FFFFFF" fillOpacity={0.18}>
          <circle cx={-5.5} cy={cy + 1} r={4.4} />
          <circle cx={5.5} cy={cy + 1} r={4.4} />
          <path d={`M-1.1 ${cy + 0.6} Q0 ${cy - 0.4} 1.1 ${cy + 0.6}`} fill="none" />
        </g>
      )}
    </g>
  );
}

/** Busto (persona sentada detrás de un mueble): la parte de abajo del torso queda en (x, y). */
export function Bust({ x, y, s = 1, skin = P.skin1, hair = P.hair1, shirt = P.coral, style = "short", glasses }: Omit<PersonProps, "pants" | "dress" | "apron" | "arms">) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 -26 Q-18 -35 -8 -35 H8 Q18 -35 18 -26 L18 2 H-18 Z" fill={shirt} />
      <path d="M8 -35 Q18 -35 18 -26 L18 2 H11 Z" fill="#000" opacity={0.1} />
      <rect x={-4.5} y={-42} width={9} height={9} rx={2} fill={skin} />
      <path d="M-4.5 -38 Q0 -35 4.5 -38 V-36 Q0 -33 -4.5 -36 Z" fill="#000" opacity={0.12} />
      <path d="M-6 -35 L0 -29 L6 -35" stroke="#000" strokeOpacity={0.14} strokeWidth={1.2} fill="none" />
      <Head skin={skin} hair={hair} style={style} glasses={glasses} cy={-54} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Decoración                                                           */
/* ------------------------------------------------------------------ */

export function Plant({ x, y, s = 1, pot = P.coral }: { x: number; y: number; s?: number; pot?: string }) {
  const leaves: [string, string][] = [
    ["M-2 -20 Q-26 -30 -22 -50 Q-6 -42 -2 -22 Z", P.greenDark],
    ["M2 -20 Q26 -26 26 -46 Q8 -42 2 -22 Z", P.greenDark],
    ["M-1 -20 Q-16 -44 -6 -62 Q6 -44 1 -20 Z", P.green],
    ["M1 -20 Q12 -46 24 -56 Q22 -36 3 -20 Z", P.green],
    ["M-1 -20 Q-24 -36 -30 -32 Q-22 -20 -2 -18 Z", P.green],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow(0, 0, 14, 3)}
      {leaves.map(([d, c], i) => (
        <path key={i} d={d} fill={c} />
      ))}
      <path d="M-1 -22 Q-6 -40 -6 -58 M1 -22 Q14 -38 22 -52 M-2 -22 Q-14 -34 -20 -46" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={0.9} fill="none" />
      <path d="M-11 -20 H11 L8.5 0 H-8.5 Z" fill={pot} />
      <path d="M4 -20 H11 L8.5 0 H3 Z" fill="#000" opacity={0.12} />
      <rect x={-13} y={-23} width={26} height={6} rx={2.5} fill={pot} />
      <rect x={-13} y={-23} width={26} height={2.2} rx={1.1} fill="#FFFFFF" opacity={0.3} />
    </g>
  );
}

export function WallClock({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x + 1.5} cy={y + 2} r={r + 3} fill="#000" opacity={0.1} />
      <circle cx={x} cy={y} r={r + 3} fill={P.ink} />
      <circle cx={x} cy={y} r={r} fill={P.cream} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={x - (i % 3 === 0 ? 0.9 : 0.5)} y={y - r + 1.6} width={i % 3 === 0 ? 1.8 : 1} height={i % 3 === 0 ? 3.2 : 2} fill={P.ink} opacity={i % 3 === 0 ? 1 : 0.5} transform={`rotate(${i * 30} ${x} ${y})`} />
      ))}
      <path d={`M${x} ${y} V${y - r + 5} M${x} ${y} L${x + r * 0.5} ${y + 2}`} stroke={P.ink} strokeWidth={1.7} strokeLinecap="round" />
      <path d={`M${x} ${y} L${x - r * 0.35} ${y + r * 0.55}`} stroke={P.coral} strokeWidth={0.8} strokeLinecap="round" />
      <circle cx={x} cy={y} r={1.6} fill={P.coral} />
      <path d={`M${x - r * 0.75} ${y - r * 0.45} A${r} ${r} 0 0 1 ${x - r * 0.2} ${y - r * 0.92}`} stroke="#FFFFFF" strokeWidth={1.6} fill="none" opacity={0.7} strokeLinecap="round" />
    </g>
  );
}

export function Window({ x, y, w, h, curtain }: { x: number; y: number; w: number; h: number; curtain?: string }) {
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={4} fill="#000" opacity={0.06} transform="translate(1.5 2)" />
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={4} fill={P.cream} />
      <rect x={x} y={y} width={w} height={h} rx={2} fill="url(#lx-sky)" />
      {/* nubes, sol y colinas */}
      <g opacity={0.95}>
        <ellipse cx={x + w * 0.25} cy={y + h * 0.22} rx={w * 0.1} ry={h * 0.05} fill="#FFFFFF" />
        <ellipse cx={x + w * 0.33} cy={y + h * 0.19} rx={w * 0.08} ry={h * 0.06} fill="#FFFFFF" />
      </g>
      <circle cx={x + w * 0.74} cy={y + h * 0.28} r={Math.min(w, h) * 0.12} fill={P.mustard} opacity={0.95} />
      <circle cx={x + w * 0.74} cy={y + h * 0.28} r={Math.min(w, h) * 0.18} fill={P.mustard} opacity={0.2} />
      <path d={`M${x} ${y + h} Q${x + w * 0.3} ${y + h * 0.58} ${x + w * 0.62} ${y + h * 0.8} Q${x + w * 0.82} ${y + h * 0.66} ${x + w} ${y + h * 0.74} V${y + h} Z`} fill={P.green} opacity={0.85} />
      <path d={`M${x} ${y + h} Q${x + w * 0.45} ${y + h * 0.78} ${x + w} ${y + h * 0.9} V${y + h} Z`} fill={P.greenDark} opacity={0.6} />
      {/* reflejos del vidrio */}
      <path d={`M${x + w * 0.08} ${y + h * 0.6} L${x + w * 0.36} ${y + h * 0.1} M${x + w * 0.16} ${y + h * 0.7} L${x + w * 0.4} ${y + h * 0.28}`} stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={2} strokeLinecap="round" />
      <rect x={x} y={y} width={w} height={4} fill="#000" opacity={0.07} />
      {/* marco */}
      <rect x={x + w / 2 - 1.7} y={y} width={3.4} height={h} fill={P.cream} />
      <rect x={x} y={y + h / 2 - 1.7} width={w} height={3.4} fill={P.cream} />
      <rect x={x - 8} y={y + h + 3} width={w + 16} height={5} rx={2} fill={P.cream} />
      <rect x={x - 8} y={y + h + 7} width={w + 16} height={2} rx={1} fill="#000" opacity={0.08} />
      {curtain && (
        <>
          <path d={`M${x - 10} ${y - 6} H${x + w * 0.22} Q${x + w * 0.08} ${y + h * 0.5} ${x + w * 0.18} ${y + h + 10} H${x - 10} Z`} fill={curtain} />
          <path d={`M${x - 4} ${y - 6} Q${x - 2} ${y + h * 0.5} ${x + 2} ${y + h + 10} M${x + w * 0.08} ${y - 6} Q${x + w * 0.02} ${y + h * 0.5} ${x + w * 0.1} ${y + h + 10}`} stroke="#000" strokeOpacity={0.1} strokeWidth={2} fill="none" />
          <path d={`M${x + w + 10} ${y - 6} H${x + w * 0.78} Q${x + w * 0.92} ${y + h * 0.5} ${x + w * 0.82} ${y + h + 10} H${x + w + 10} Z`} fill={curtain} />
          <path d={`M${x + w + 4} ${y - 6} Q${x + w + 2} ${y + h * 0.5} ${x + w - 2} ${y + h + 10} M${x + w * 0.92} ${y - 6} Q${x + w * 0.98} ${y + h * 0.5} ${x + w * 0.9} ${y + h + 10}`} stroke="#000" strokeOpacity={0.1} strokeWidth={2} fill="none" />
          <rect x={x - 14} y={y - 10} width={w + 28} height={4.5} rx={2.2} fill={P.woodDark} />
          <circle cx={x - 14} cy={y - 7.8} r={3.2} fill={P.woodDark} />
          <circle cx={x + w + 14} cy={y - 7.8} r={3.2} fill={P.woodDark} />
        </>
      )}
    </g>
  );
}

/** Fila de libros parados; devuelve los lomos entre x y x+w con base en y. */
export function BookRow({ x, y, w, colors = [P.teal, P.coral, P.mustard, P.lavender, P.sky, P.green] }: { x: number; y: number; w: number; colors?: string[] }) {
  const out = [];
  let cx = x;
  let i = 0;
  while (cx < x + w - 5) {
    const bw = 5 + ((i * 7) % 4);
    const bh = 14 + ((i * 5) % 7);
    const c = colors[i % colors.length];
    out.push(
      <g key={i}>
        <rect x={cx} y={y - bh} width={bw} height={bh} rx={1} fill={c} />
        <rect x={cx} y={y - bh + 3} width={bw} height={1.2} fill="#FFFFFF" opacity={0.45} />
        <rect x={cx} y={y - 4} width={bw} height={1.2} fill="#FFFFFF" opacity={0.35} />
        <rect x={cx + bw - 1.2} y={y - bh} width={1.2} height={bh} fill="#000" opacity={0.12} />
      </g>,
    );
    cx += bw + 1;
    i++;
  }
  return <g>{out}</g>;
}

/** Fondo base: pared con zócalo de madera y piso de tablas con perspectiva. */
export function Room({ floorY = 225, wall = P.wall, floor = P.floor, wainscot = true }: { floorY?: number; wall?: string; floor?: string; wainscot?: boolean }) {
  const H = 300 - floorY;
  // líneas de tablas: más juntas cerca de la pared (perspectiva)
  const rows = [0.14, 0.32, 0.54, 0.8].map((t) => floorY + H * t);
  return (
    <g>
      <rect x={0} y={0} width={400} height={floorY} fill={wall} />
      <rect x={0} y={0} width={400} height={floorY} fill="url(#lx-wall)" />
      <rect x={0} y={0} width={400} height={floorY} filter="url(#lx-plaster)" opacity={0.22} />
      {/* sombra suave donde la pared se junta con el piso */}
      <rect x={0} y={floorY - 26} width={400} height={26} fill="url(#lx-ao)" />
      {wainscot && (
        <g>
          <rect x={0} y={floorY - 46} width={400} height={46} fill="#7A5634" opacity={0.06} />
          <rect x={0} y={floorY - 49} width={400} height={4} fill="#FFFFFF" opacity={0.55} />
          <rect x={0} y={floorY - 45} width={400} height={1.5} fill="#7A5634" opacity={0.12} />
        </g>
      )}
      <rect x={0} y={floorY} width={400} height={H} fill={floor} />
      {/* cada tabla con un tono un poco distinto */}
      {[floorY, ...rows].map((top, i) => {
        const bottom = i < rows.length ? rows[i] : 300;
        const step = 70 + i * 22;
        return Array.from({ length: Math.ceil(400 / step) + 2 }).map((_, k) => {
          const x0 = ((k * step + (i % 2) * step * 0.5) % 440) - 20 - step;
          const tone = ((k * 7 + i * 3) % 5) - 2;
          return <rect key={`t${i}-${k}`} x={x0} y={top} width={step} height={bottom - top} fill={tone > 0 ? "#FFFFFF" : "#3A2614"} opacity={Math.abs(tone) * 0.025} />;
        });
      })}
      <rect x={0} y={floorY} width={400} height={H} filter="url(#lx-woodgrain)" opacity={0.4} />
      {rows.map((ry, i) => (
        <rect key={i} x={0} y={ry} width={400} height={1.3} fill="#3A2614" opacity={0.09} />
      ))}
      {[floorY, ...rows].map((ry, i) => {
        const next = i < rows.length ? rows[i] : 300;
        const top = i === 0 ? floorY : rows[i - 1];
        const step = 70 + i * 22;
        return Array.from({ length: Math.ceil(400 / step) + 1 }).map((_, k) => {
          const jx = ((k * step + (i % 2) * step * 0.5) % 440) - 20;
          return i === 0 ? null : <rect key={`${i}-${k}`} x={jx} y={top} width={1.2} height={next - top} fill="#3A2614" opacity={0.08} />;
        });
      })}
      <rect x={0} y={floorY} width={400} height={H} fill="url(#lx-floor)" />
      {/* zócalo */}
      <rect x={0} y={floorY - 6} width={400} height={7} fill="#FFFFFF" opacity={0.5} />
      <rect x={0} y={floorY - 1} width={400} height={2} fill="#3A2614" opacity={0.12} />
    </g>
  );
}

/** Banderines decorativos colgando entre dos puntos. */
export function Bunting({ x1, x2, y, colors = [P.coral, P.mustard, P.teal, P.lavender, P.sky] }: { x1: number; x2: number; y: number; colors?: string[] }) {
  const n = Math.max(3, Math.round((x2 - x1) / 16));
  const sag = 8;
  const pts = Array.from({ length: n + 1 }).map((_, i) => {
    const t = i / n;
    return [x1 + (x2 - x1) * t, y + Math.sin(t * Math.PI) * sag] as const;
  });
  return (
    <g>
      <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke={P.greyDark} strokeWidth={0.8} fill="none" />
      {pts.slice(0, -1).map(([px, py], i) => {
        const [qx, qy] = pts[i + 1];
        const mx = (px + qx) / 2;
        return <path key={i} d={`M${px + 1} ${py + 0.5} L${qx - 1} ${qy + 0.5} L${mx} ${(py + qy) / 2 + 10} Z`} fill={colors[i % colors.length]} />;
      })}
    </g>
  );
}

/** Marco con cuadro de paisaje. */
export function Picture({ x, y, w, h, frame = P.woodDark }: { x: number; y: number; w: number; h: number; frame?: string }) {
  return (
    <g>
      <rect x={x + 1.5} y={y + 2} width={w} height={h} rx={2} fill="#000" opacity={0.1} />
      <rect x={x} y={y} width={w} height={h} rx={2} fill={frame} />
      <rect x={x + 3.5} y={y + 3.5} width={w - 7} height={h - 7} fill="url(#lx-sky)" />
      <circle cx={x + w * 0.7} cy={y + h * 0.32} r={Math.min(w, h) * 0.09} fill={P.mustard} />
      <path d={`M${x + 3.5} ${y + h - 3.5} L${x + w * 0.32} ${y + h * 0.45} L${x + w * 0.5} ${y + h * 0.7} L${x + w * 0.66} ${y + h * 0.52} L${x + w - 3.5} ${y + h - 3.5} Z`} fill={P.greenDark} />
      <path d={`M${x + w * 0.32} ${y + h * 0.45} L${x + w * 0.27} ${y + h * 0.56} L${x + w * 0.37} ${y + h * 0.56} Z`} fill="#FFFFFF" opacity={0.85} />
      <rect x={x + 3.5} y={y + 3.5} width={w - 7} height={h - 7} fill="url(#lx-glass)" opacity={0.6} />
    </g>
  );
}
