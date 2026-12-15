"use client";

import type { ReactNode } from "react";
import type { DrawingId } from "@/lib/types";

/**
 * «Así se vería en la vida real»: ilustraciones realistas (SVG con degradados, brillos y sombras)
 * de las piezas que se dibujan en Dibujo Técnico. Colores fijos de material: se ven igual en claro y oscuro.
 */
export type RealId = "bloque" | "tuerca" | "soporte" | "placa" | "cubo";

export const REAL_FOR_DRAWING: Record<DrawingId, RealId> = {
  lineas: "bloque",
  hexagono: "tuerca",
  proyecciones: "soporte",
  acotacion: "placa",
  isometrico: "cubo",
};

export const REAL_FOR_EXERCISE: Record<string, RealId | undefined> = {
  lineas: "bloque",
  hexagono: "tuerca",
  vistas: "soporte",
  placa: "placa",
  cubo: "cubo",
};

export const REAL_INFO: Record<RealId, { title: string; material: string; caption: string }> = {
  bloque: {
    title: "Bloque con agujero pasante",
    material: "Acero mecanizado",
    caption: "El contorno que ves es la línea continua gruesa. El agujero atraviesa la pieza por dentro: desde el frente no se ve, por eso sus aristas se dibujan discontinuas, y su centro se marca con trazo y punto.",
  },
  tuerca: {
    title: "Tuerca hexagonal",
    material: "Acero galvanizado",
    caption: "El hexágono que trazaste es la cara de la tuerca vista de frente. Como el lado es igual al radio, la llave de la tuerca encaja justo entre dos caras paralelas.",
  },
  soporte: {
    title: "Soporte en L",
    material: "Aluminio cepillado",
    caption: "Cada vista es lo que ves mirando la pieza de frente (alzado), desde arriba (planta) y desde la izquierda (perfil). El escalón queda escondido en el perfil: por eso va con línea discontinua.",
  },
  placa: {
    title: "Placa de fijación",
    material: "Acero inoxidable",
    caption: "La lámina acotada le dice al taller todo lo necesario para fabricarla: 80 × 50 mm y un agujero de Ø20 con su centro a 30 mm del borde.",
  },
  cubo: {
    title: "Cubo de madera",
    material: "Madera de haya",
    caption: "En isométrico las tres caras visibles se inclinan igual: las aristas siguen los ejes a 30° y miden lo mismo que en la realidad.",
  },
};

/* ------------------------------------------------------------------ utilidades */
type P2 = [number, number];
const iso = (x: number, y: number, z: number, s: number, cx: number, cy: number): P2 => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
const poly = (pts: P2[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const pathOf = (pts: P2[]) => `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L")} Z`;
/** Circunferencia horizontal (plano z) proyectada en isométrico, como polígono suave. */
const isoCircle = (x: number, y: number, z: number, r: number, s: number, cx: number, cy: number, n = 48): P2[] =>
  Array.from({ length: n }, (_, i) => iso(x + r * Math.cos((i / n) * Math.PI * 2), y + r * Math.sin((i / n) * Math.PI * 2), z, s, cx, cy));
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
};

const CALLOUT = "#9A4B3C";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-bg`} cx="50%" cy="38%" r="75%">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#EDE7DD" />
      </radialGradient>
      <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <pattern id={`${id}-brush`} width="6" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <rect width="6" height="2" fill="transparent" />
        <line x1="0" y1="1" x2="6" y2="1" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.5" />
      </pattern>
      <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill={CALLOUT} />
      </marker>
      <linearGradient id={`${id}-steelTop`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F4F6F8" />
        <stop offset="0.55" stopColor="#D3D8DD" />
        <stop offset="1" stopColor="#AEB5BC" />
      </linearGradient>
      <linearGradient id={`${id}-steelL`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#A5ADB5" />
        <stop offset="1" stopColor="#6F7880" />
      </linearGradient>
      <linearGradient id={`${id}-steelR`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#C6CCD2" />
        <stop offset="1" stopColor="#8E979F" />
      </linearGradient>
      <linearGradient id={`${id}-hole`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A3F45" />
        <stop offset="1" stopColor="#7C848C" />
      </linearGradient>
      <linearGradient id={`${id}-woodTop`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F1D3A6" />
        <stop offset="1" stopColor="#DDB27B" />
      </linearGradient>
      <linearGradient id={`${id}-woodL`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C99B63" />
        <stop offset="1" stopColor="#A7783F" />
      </linearGradient>
      <linearGradient id={`${id}-woodR`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#DDB079" />
        <stop offset="1" stopColor="#BE8B50" />
      </linearGradient>
    </defs>
  );
}

function Callout({ id, from, to, text, anchor = "start", dy = -4 }: { id: string; from: P2; to: P2; text: string; anchor?: "start" | "middle" | "end"; dy?: number }) {
  return (
    <g>
      <path d={`M${from[0]} ${from[1]} L${to[0]} ${to[1]}`} stroke={CALLOUT} strokeWidth={1.2} fill="none" markerEnd={`url(#${id}-arrow)`} />
      <text x={from[0]} y={from[1] + dy} fontSize={9.5} fontWeight={600} fill={CALLOUT} textAnchor={anchor} style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.02em" }}>
        {text}
      </text>
    </g>
  );
}

function Shadow({ id, cx, cy, rx, ry }: { id: string; cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#2A2520" opacity={0.28} filter={`url(#${id}-shadow)`} />;
}

/* ------------------------------------------------------------------ piezas */
function Tuerca({ id }: { id: string }) {
  const s = 1, cx = 160, cy = 118, r = 58, h = 28;
  const ang = Array.from({ length: 6 }, (_, i) => ((30 + 60 * i) * Math.PI) / 180);
  const top = ang.map((a) => iso(r * Math.cos(a), r * Math.sin(a), h, s, cx, cy));
  const bot = ang.map((a) => iso(r * Math.cos(a), r * Math.sin(a), 0, s, cx, cy));
  const faces = ang
    .map((a, i) => {
      const j = (i + 1) % 6;
      const mid = (a + ang[j]) / 2 + (j === 0 ? Math.PI : 0);
      const nx = Math.cos(mid), ny = Math.sin(mid);
      return { i, j, vis: nx + ny > 0.05, t: (nx - ny + 1.4) / 2.8 };
    })
    .filter((f) => f.vis);
  const bearing = isoCircle(0, 0, h, r * 0.9, s, cx, cy);
  const holeR = r * 0.42;
  const hole = isoCircle(0, 0, h, holeR, s, cx, cy);
  const chamfer = isoCircle(0, 0, h, holeR * 1.18, s, cx, cy);
  return (
    <g>
      <Shadow id={id} cx={cx + 6} cy={cy + 58} rx={92} ry={26} />
      {faces.map((f) => (
        <g key={f.i}>
          <polygon points={poly([top[f.i], top[f.j], bot[f.j], bot[f.i]])} fill={mix("#6C747C", "#D2D7DC", f.t)} stroke="#5C646B" strokeWidth={0.6} />
          <polygon points={poly([top[f.i], top[f.j], bot[f.j], bot[f.i]])} fill={`url(#${id}-brush)`} />
        </g>
      ))}
      <polygon points={poly(top)} fill={`url(#${id}-steelTop)`} stroke="#7D858C" strokeWidth={0.8} />
      <polygon points={poly(bearing)} fill="#E9ECEF" opacity={0.75} />
      <polygon points={poly(chamfer)} fill="#B9C0C6" />
      <clipPath id={`${id}-holeclip`}>
        <polygon points={poly(hole)} />
      </clipPath>
      <polygon points={poly(hole)} fill={`url(#${id}-hole)`} />
      <g clipPath={`url(#${id}-holeclip)`}>
        {Array.from({ length: 7 }, (_, k) => (
          <polygon key={k} points={poly(isoCircle(0, 0, h - 5 - k * 4.5, holeR, s, cx, cy))} fill="none" stroke="#9AA2A9" strokeOpacity={0.55} strokeWidth={1.2} />
        ))}
      </g>
      <polygon points={poly(top)} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={0.6} transform="translate(0 0.8)" />
      <Callout id={id} from={[22, 54]} to={[(top[1][0] + top[2][0]) / 2 - 3, (top[1][1] + top[2][1]) / 2 - 2]} text="lado = radio" />
      <Callout id={id} from={[256, 34]} to={[cx + 14, cy - h - 4]} text="rosca interior" anchor="end" />
      <Callout id={id} from={[268, 200]} to={[bot[0][0] + 4, bot[0][1] - 10]} text="caras planas: aquí entra la llave" anchor="end" dy={12} />
    </g>
  );
}

function Soporte({ id }: { id: string }) {
  const s = 1.5, cx = 150, cy = 118, W = 60, D = 40;
  const P = (x: number, y: number, z: number) => iso(x, y, z, s, cx, cy);
  const top40 = [P(0, 0, 40), P(30, 0, 40), P(30, D, 40), P(0, D, 40)];
  const riser = [P(30, 0, 40), P(30, D, 40), P(30, D, 20), P(30, 0, 20)];
  const top20 = [P(30, 0, 20), P(W, 0, 20), P(W, D, 20), P(30, D, 20)];
  const side = [P(W, 0, 20), P(W, D, 20), P(W, D, 0), P(W, 0, 0)];
  const front = [P(0, D, 0), P(W, D, 0), P(W, D, 20), P(30, D, 20), P(30, D, 40), P(0, D, 40)];
  const holes = [10, 30].map((y) => isoCircle(45, y, 20, 5.5, s, cx, cy, 32));
  return (
    <g>
      <Shadow id={id} cx={cx + 4} cy={cy + 74} rx={100} ry={24} />
      <polygon points={poly(top40)} fill={`url(#${id}-steelTop)`} stroke="#7D858C" strokeWidth={0.8} />
      <polygon points={poly(riser)} fill={`url(#${id}-steelR)`} stroke="#7D858C" strokeWidth={0.8} />
      <polygon points={poly(top20)} fill={`url(#${id}-steelTop)`} stroke="#7D858C" strokeWidth={0.8} />
      {holes.map((h, k) => (
        <polygon key={k} points={poly(h)} fill={`url(#${id}-hole)`} stroke="#5C646B" strokeWidth={0.6} />
      ))}
      <polygon points={poly(side)} fill={`url(#${id}-steelR)`} stroke="#6F7880" strokeWidth={0.8} />
      <polygon points={poly(front)} fill={`url(#${id}-steelL)`} stroke="#5C646B" strokeWidth={0.8} />
      {[top40, top20, side, front].map((f, k) => (
        <polygon key={k} points={poly(f)} fill={`url(#${id}-brush)`} />
      ))}
      <path d={`M${P(0, D, 40).join(" ")} L${P(30, D, 40).join(" ")} M${P(30, D, 20).join(" ")} L${P(W, D, 20).join(" ")}`} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={1} />
      <Callout id={id} from={[22, 214]} to={[P(15, D, 15)[0] - 6, P(15, D, 15)[1] + 4]} text="de frente → ALZADO" dy={12} />
      <Callout id={id} from={[200, 30]} to={[P(15, 20, 40)[0] + 4, P(15, 20, 40)[1] - 6]} text="desde arriba → PLANTA" />
      <Callout id={id} from={[40, 40]} to={[P(0, D, 30)[0] - 3, P(0, D, 30)[1] - 2]} text="desde la izquierda → PERFIL" />
    </g>
  );
}

function Placa({ id }: { id: string }) {
  const s = 1.65, cx = 140, cy = 68, L = 80, H = 50, T = 6;
  const P = (x: number, y: number, z: number) => iso(x, y, z, s, cx, cy);
  const top = [P(0, 0, T), P(L, 0, T), P(L, H, T), P(0, H, T)];
  const side = [P(L, 0, T), P(L, H, T), P(L, H, 0), P(L, 0, 0)];
  const front = [P(0, H, T), P(L, H, T), P(L, H, 0), P(0, H, 0)];
  const holeTop = isoCircle(30, 25, T, 10, s, cx, cy);
  const holeBot = isoCircle(30, 25, 0, 10, s, cx, cy);
  const bg = "#ECE6DC";
  return (
    <g>
      <Shadow id={id} cx={cx + 6} cy={cy + 100} rx={115} ry={26} />
      <polygon points={poly(top)} fill={`url(#${id}-steelTop)`} stroke="#7D858C" strokeWidth={0.8} />
      <polygon points={poly(top)} fill={`url(#${id}-brush)`} />
      <clipPath id={`${id}-pclip`}>
        <polygon points={poly(holeTop)} />
      </clipPath>
      <g clipPath={`url(#${id}-pclip)`}>
        <polygon points={poly(holeTop)} fill="#8E969D" />
        <polygon points={poly(holeBot)} fill={bg} />
      </g>
      <polygon points={poly(holeTop)} fill="none" stroke="#5C646B" strokeWidth={0.8} />
      <polygon points={poly(side)} fill={`url(#${id}-steelR)`} stroke="#6F7880" strokeWidth={0.8} />
      <polygon points={poly(front)} fill={`url(#${id}-steelL)`} stroke="#5C646B" strokeWidth={0.8} />
      <path d={`M${P(0, H, T).join(" ")} L${P(L, H, T).join(" ")} L${P(L, 0, T).join(" ")}`} stroke="#FFFFFF" strokeOpacity={0.75} strokeWidth={1} fill="none" />
      <Callout id={id} from={[262, 30]} to={[P(30, 25, T)[0] + 14, P(30, 25, T)[1] - 6]} text="agujero pasante Ø20" anchor="end" />
      <Callout id={id} from={[30, 196]} to={[P(40, H, 0)[0] - 4, P(40, H, 0)[1] + 4]} text="80 mm" dy={12} />
      <Callout id={id} from={[300, 150]} to={[P(L, 25, 0)[0] + 6, P(L, 25, 0)[1] + 2]} text="50 mm" anchor="end" dy={14} />
    </g>
  );
}

function Cubo({ id }: { id: string }) {
  const s = 1.95, cx = 160, cy = 138, a = 40;
  const P = (x: number, y: number, z: number) => iso(x, y, z, s, cx, cy);
  const top = [P(0, 0, a), P(a, 0, a), P(a, a, a), P(0, a, a)];
  const right = [P(a, 0, a), P(a, a, a), P(a, a, 0), P(a, 0, 0)];
  const left = [P(0, a, a), P(a, a, a), P(a, a, 0), P(0, a, 0)];
  const grain = (face: P2[], k: number, n: number, color: string) => {
    const [p0, p1, p2, p3] = face;
    return Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n;
      const A: P2 = [p0[0] + (p3[0] - p0[0]) * t, p0[1] + (p3[1] - p0[1]) * t];
      const B: P2 = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
      const mx = (A[0] + B[0]) / 2 + Math.sin(i * 1.7 + k) * 4;
      const my = (A[1] + B[1]) / 2 + Math.cos(i * 1.3 + k) * 3;
      return <path key={i} d={`M${A[0]} ${A[1]} Q${mx} ${my} ${B[0]} ${B[1]}`} stroke={color} strokeOpacity={0.35} strokeWidth={0.8} fill="none" />;
    });
  };
  return (
    <g>
      <Shadow id={id} cx={cx + 6} cy={cy + 86} rx={88} ry={22} />
      <polygon points={poly(left)} fill={`url(#${id}-woodL)`} />
      {grain(left, 1, 9, "#7A5328")}
      <polygon points={poly(right)} fill={`url(#${id}-woodR)`} />
      {grain(right, 2, 9, "#8A5E2E")}
      <polygon points={poly(top)} fill={`url(#${id}-woodTop)`} />
      {grain(top, 3, 8, "#A8763F")}
      {[top, right, left].map((f, k) => (
        <polygon key={k} points={poly(f)} fill="none" stroke="#7A5328" strokeOpacity={0.6} strokeWidth={0.8} />
      ))}
      <path d={`M${P(0, a, a).join(" ")} L${P(a, a, a).join(" ")} L${P(a, 0, a).join(" ")}`} stroke="#FFF7E8" strokeOpacity={0.8} strokeWidth={1.2} fill="none" />
      <Callout id={id} from={[278, 200]} to={[P(a, 20, 0)[0] + 6, P(a, 20, 0)[1] + 4]} text="ancho 40 (eje a 30°)" anchor="end" dy={12} />
      <Callout id={id} from={[40, 200]} to={[P(20, a, 0)[0] - 6, P(20, a, 0)[1] + 4]} text="fondo 40 (eje a 30°)" dy={12} />
      <Callout id={id} from={[34, 40]} to={[P(0, a, 20)[0] - 4, P(0, a, 20)[1]]} text="alto 40 (vertical)" />
    </g>
  );
}

function Bloque({ id }: { id: string }) {
  const s = 1.15, cx = 106, cy = 104, W = 130, D = 40, H = 70;
  const P = (x: number, y: number, z: number) => iso(x, y, z, s, cx, cy);
  const top = [P(0, 0, H), P(W, 0, H), P(W, D, H), P(0, D, H)];
  const side = [P(W, 0, H), P(W, D, H), P(W, D, 0), P(W, 0, 0)];
  const front = [P(0, D, H), P(W, D, H), P(W, D, 0), P(0, D, 0)];
  const hole = isoCircle(65, 20, H, 25 * 0.72, s, cx, cy);
  // aristas ocultas del agujero, «en rayos X» sobre la cara frontal
  const xray = [65 - 18, 65 + 18].map((x) => [P(x, D, H), P(x, D, 0)] as [P2, P2]);
  const axis = [P(65, D, H + 10), P(65, D, -10)];
  return (
    <g>
      <Shadow id={id} cx={cx + 30} cy={cy + 104} rx={125} ry={26} />
      <polygon points={poly(top)} fill={`url(#${id}-steelTop)`} stroke="#7D858C" strokeWidth={0.8} />
      <polygon points={poly(hole)} fill={`url(#${id}-hole)`} stroke="#5C646B" strokeWidth={0.7} />
      <polygon points={poly(side)} fill={`url(#${id}-steelR)`} stroke="#6F7880" strokeWidth={0.8} />
      <polygon points={poly(front)} fill={`url(#${id}-steelL)`} stroke="#3F454B" strokeWidth={2} />
      {[top, side, front].map((f, k) => (
        <polygon key={k} points={poly(f)} fill={`url(#${id}-brush)`} />
      ))}
      {xray.map(([a, b], k) => (
        <path key={k} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#F7F1E5" strokeWidth={1.6} strokeDasharray="6 4" />
      ))}
      <path d={`M${axis[0][0]} ${axis[0][1]} L${axis[1][0]} ${axis[1][1]}`} stroke="#F3C9B8" strokeWidth={1} strokeDasharray="14 3 2 3" />
      <Callout id={id} from={[300, 30]} to={[P(65, 20, H)[0] + 18, P(65, 20, H)[1] - 4]} text="agujero que atraviesa la pieza" anchor="end" />
      <Callout id={id} from={[18, 222]} to={[xray[0][1][0] - 2, xray[0][1][1] - 14]} text="oculta → discontinua" dy={-6} />
      <Callout id={id} from={[300, 222]} to={[P(W, D, 20)[0] + 2, P(W, D, 20)[1]]} text="contorno → continua gruesa" anchor="end" dy={-6} />
    </g>
  );
}

const PIECES: Record<RealId, (p: { id: string }) => ReactNode> = { tuerca: Tuerca, soporte: Soporte, placa: Placa, cubo: Cubo, bloque: Bloque };

/** Ilustración realista de la pieza (320 × 230). */
export function RealPiece({ id, className }: { id: RealId; className?: string }) {
  const uid = `real-${id}`;
  const Piece = PIECES[id];
  return (
    <svg viewBox="0 0 320 230" className={className} role="img" aria-label={`${REAL_INFO[id].title}: así se ve en la vida real`}>
      <Defs id={uid} />
      <rect width="320" height="230" rx="14" fill={`url(#${uid}-bg)`} />
      <Piece id={uid} />
    </svg>
  );
}

/** Tarjeta con la pieza real, su nombre y cómo se relaciona con la lámina. */
export function RealPieceCard({ id }: { id: RealId }) {
  const info = REAL_INFO[id];
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
      <RealPiece id={id} className="block w-full" />
      <figcaption className="px-4 py-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-parchment-faint">{info.material}</p>
        <p className="font-serif text-lg leading-tight">{info.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-parchment/85">{info.caption}</p>
      </figcaption>
    </figure>
  );
}
