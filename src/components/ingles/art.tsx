/**
 * Piezas de dibujo compartidas por las escenas del diccionario visual.
 * Estilo plano y tierno: formas redondeadas, sin contornos, sombras suaves.
 * Todas las escenas usan un lienzo de 400 × 300.
 */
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

export const shadow = (cx: number, cy: number, rx: number, ry = rx * 0.18) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity={0.1} />;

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
};

/** Persona de pie, con los pies en (x, y). Mide unos 100 px a escala 1. */
export function Person({ x, y, s = 1, skin = P.skin1, hair = P.hair1, shirt = P.teal, pants = P.navy, style = "short", dress, glasses, apron, arms = "down" }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow(0, 0, 18)}
      {!dress && (
        <>
          <rect x={-11} y={-36} width={9} height={36} rx={4} fill={pants} />
          <rect x={2} y={-36} width={9} height={36} rx={4} fill={pants} />
        </>
      )}
      {dress && (
        <>
          <rect x={-9} y={-20} width={6} height={20} rx={3} fill={skin} />
          <rect x={3} y={-20} width={6} height={20} rx={3} fill={skin} />
        </>
      )}
      <ellipse cx={-7} cy={-1} rx={7} ry={3} fill={P.ink} />
      <ellipse cx={7} cy={-1} rx={7} ry={3} fill={P.ink} />
      {dress ? <path d="M-15 -68 Q0 -74 15 -68 L20 -20 Q0 -14 -20 -20 Z" fill={shirt} /> : <rect x={-15} y={-70} width={30} height={40} rx={10} fill={shirt} />}
      {apron && <path d="M-10 -58 H10 V-26 Q0 -22 -10 -26 Z" fill={apron} />}
      {arms === "down" ? (
        <>
          <rect x={-21} y={-66} width={8} height={32} rx={4} fill={shirt} />
          <rect x={13} y={-66} width={8} height={32} rx={4} fill={shirt} />
          <circle cx={-17} cy={-33} r={4.5} fill={skin} />
          <circle cx={17} cy={-33} r={4.5} fill={skin} />
        </>
      ) : (
        <>
          <rect x={-21} y={-66} width={8} height={32} rx={4} fill={shirt} />
          <circle cx={-17} cy={-33} r={4.5} fill={skin} />
          <rect x={13} y={-92} width={8} height={30} rx={4} fill={shirt} transform="rotate(20 17 -66)" />
          <circle cx={26} cy={-93} r={4.5} fill={skin} />
        </>
      )}
      <rect x={-4} y={-76} width={8} height={8} fill={skin} />
      <Head skin={skin} hair={hair} style={style} glasses={glasses} cy={-88} />
    </g>
  );
}

/** Cabeza con cara tierna, centrada en (0, cy). */
export function Head({ skin, hair, style, glasses, cy, r = 15 }: { skin: string; hair: string; style: PersonProps["style"]; glasses?: boolean; cy: number; r?: number }) {
  return (
    <g>
      {style === "long" && <path d={`M${-r - 2} ${cy} Q${-r - 3} ${cy + r + 12} ${-r + 4} ${cy + r + 10} H${r - 4} Q${r + 3} ${cy + r + 12} ${r + 2} ${cy} Z`} fill={hair} />}
      {style === "bun" && <circle cx={0} cy={cy - r - 4} r={7} fill={hair} />}
      {style === "curly" && [-12, -6, 0, 6, 12].map((dx) => <circle key={dx} cx={dx} cy={cy - r + 2 - Math.abs(dx) * 0.15} r={7} fill={hair} />)}
      <circle cx={0} cy={cy} r={r} fill={skin} />
      {style !== "bald" && style !== "curly" && <path d={`M${-r} ${cy - 1} Q${-r} ${cy - r - 3} 0 ${cy - r - 3} Q${r} ${cy - r - 3} ${r} ${cy - 1} Q${r * 0.4} ${cy - r * 0.6} ${-r} ${cy - 1} Z`} fill={hair} />}
      {style === "bald" && <path d={`M${-r} ${cy} Q${-r + 2} ${cy - 6} ${-r + 5} ${cy - 5} M${r} ${cy} Q${r - 2} ${cy - 6} ${r - 5} ${cy - 5}`} stroke={hair} strokeWidth={4} fill="none" strokeLinecap="round" />}
      <circle cx={-5} cy={cy + 1} r={1.8} fill={P.ink} />
      <circle cx={5} cy={cy + 1} r={1.8} fill={P.ink} />
      <circle cx={-9} cy={cy + 6} r={2.6} fill={P.pink} opacity={0.8} />
      <circle cx={9} cy={cy + 6} r={2.6} fill={P.pink} opacity={0.8} />
      <path d={`M-3.5 ${cy + 6} Q0 ${cy + 9} 3.5 ${cy + 6}`} stroke={P.ink} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      {glasses && (
        <g stroke={P.ink} strokeWidth={1.2} fill="none">
          <circle cx={-5} cy={cy + 1} r={4.2} />
          <circle cx={5} cy={cy + 1} r={4.2} />
          <path d={`M-1 ${cy + 1} H1`} />
        </g>
      )}
    </g>
  );
}

/** Busto (persona sentada detrás de un mueble): la parte de abajo del torso queda en (x, y). */
export function Bust({ x, y, s = 1, skin = P.skin1, hair = P.hair1, shirt = P.coral, style = "short", glasses }: Omit<PersonProps, "pants" | "dress" | "apron" | "arms">) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-17} y={-34} width={34} height={36} rx={11} fill={shirt} />
      <rect x={-4} y={-40} width={8} height={8} fill={skin} />
      <Head skin={skin} hair={hair} style={style} glasses={glasses} cy={-52} />
    </g>
  );
}

export function Plant({ x, y, s = 1, pot = P.coral }: { x: number; y: number; s?: number; pot?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 -18 Q-22 -34 -16 -50 Q-4 -40 -2 -20 Z" fill={P.greenDark} />
      <path d="M4 -18 Q22 -30 20 -48 Q6 -40 2 -20 Z" fill={P.green} />
      <path d="M0 -18 Q-4 -44 4 -58 Q10 -40 2 -18 Z" fill={P.green} />
      <path d="M-11 -20 H11 L8 0 H-8 Z" fill={pot} />
      <rect x={-12} y={-22} width={24} height={5} rx={2} fill={pot} opacity={0.8} />
    </g>
  );
}

export function WallClock({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 2.5} fill={P.ink} opacity={0.85} />
      <circle cx={x} cy={y} r={r} fill={P.cream} />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x={x - 0.8} y={y - r + 2} width={1.6} height={3} fill={P.ink} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <path d={`M${x} ${y} V${y - r + 5} M${x} ${y} L${x + r * 0.5} ${y + 2}`} stroke={P.ink} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={1.6} fill={P.coral} />
    </g>
  );
}

export function Window({ x, y, w, h, curtain }: { x: number; y: number; w: number; h: number; curtain?: string }) {
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={4} fill={P.cream} />
      <rect x={x} y={y} width={w} height={h} rx={2} fill={P.skyLight} />
      <circle cx={x + w * 0.72} cy={y + h * 0.3} r={Math.min(w, h) * 0.12} fill={P.mustard} opacity={0.9} />
      <path d={`M${x} ${y + h} Q${x + w * 0.3} ${y + h * 0.62} ${x + w * 0.6} ${y + h * 0.82} Q${x + w * 0.8} ${y + h * 0.68} ${x + w} ${y + h * 0.78} V${y + h} Z`} fill={P.green} opacity={0.75} />
      <rect x={x + w / 2 - 1.5} y={y} width={3} height={h} fill={P.cream} />
      <rect x={x} y={y + h / 2 - 1.5} width={w} height={3} fill={P.cream} />
      {curtain && (
        <>
          <path d={`M${x - 8} ${y - 6} H${x + w * 0.22} Q${x + w * 0.1} ${y + h * 0.5} ${x + w * 0.18} ${y + h + 8} H${x - 8} Z`} fill={curtain} />
          <path d={`M${x + w + 8} ${y - 6} H${x + w * 0.78} Q${x + w * 0.9} ${y + h * 0.5} ${x + w * 0.82} ${y + h + 8} H${x + w + 8} Z`} fill={curtain} />
          <rect x={x - 12} y={y - 9} width={w + 24} height={4} rx={2} fill={P.woodDark} />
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
    out.push(<rect key={i} x={cx} y={y - bh} width={bw} height={bh} rx={1} fill={colors[i % colors.length]} />);
    cx += bw + 1;
    i++;
  }
  return <g>{out}</g>;
}

/** Fondo base: pared y piso con zócalo. */
export function Room({ floorY = 225, wall = P.wall, floor = P.floor }: { floorY?: number; wall?: string; floor?: string }) {
  return (
    <g>
      <rect x={0} y={0} width={400} height={floorY} fill={wall} />
      <rect x={0} y={floorY} width={400} height={300 - floorY} fill={floor} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${i * 50 - 20} 300 L${i * 50 + 10} ${floorY}`} stroke="#000" strokeOpacity={0.05} strokeWidth={2} />
      ))}
      <rect x={0} y={floorY - 5} width={400} height={6} fill="#000" opacity={0.06} />
    </g>
  );
}
