"use client";

import type { ReactNode } from "react";
import type { ComponentId } from "@/lib/taller/catalog";
import * as X from "./ExtraArts";

/* Colores realistas (fijos) para los componentes; el texto usa el tema. */
const LEAD = "#b9bcc0";
const LEAD_D = "#8f9397";
const TXT = "rgb(var(--text))";

/** Etiqueta con línea guía hacia una parte del componente. */
export function Callout({ x, y, tx, ty, text, anchor = "start", color = "rgb(var(--accent-deep))" }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: "start" | "middle" | "end"; color?: string }) {
  const w = text.length * 5.6 + 12;
  const rx = anchor === "start" ? tx : anchor === "end" ? tx - w : tx - w / 2;
  return (
    <g>
      <line x1={x} y1={y} x2={tx + (anchor === "end" ? 0 : anchor === "start" ? 0 : 0)} y2={ty} stroke={color} strokeWidth={1} />
      <circle cx={x} cy={y} r={2.4} fill={color} />
      <rect x={rx} y={ty - 9} width={w} height={17} rx={8.5} fill="rgb(var(--surface))" stroke={color} strokeWidth={0.8} />
      <text x={rx + w / 2} y={ty + 3.2} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={color}>
        {text}
      </text>
    </g>
  );
}

export function ResistorArt({ bands = ["Rojo", "Rojo", "Marrón", "Dorado"], colors, x = 0, y = 0, scale = 1, labels }: { bands?: string[]; colors?: string[]; x?: number; y?: number; scale?: number; labels?: boolean }) {
  const bandHex = colors ?? bands.map((b) => ({ Negro: "#1f1f1f", Marrón: "#7a4a24", Rojo: "#d63a32", Naranja: "#f08a24", Amarillo: "#f2d03b", Verde: "#3c9a4c", Azul: "#2f6fc4", Violeta: "#8a4fc0", Gris: "#8c8c8c", Blanco: "#f5f5f5", Dorado: "#c9a43a", Plateado: "#c0c4c8" })[b] ?? "#999");
  const n = bandHex.length;
  const xs = n === 5 ? [96, 108, 120, 132, 160] : [98, 112, 126, 160];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1={18} y1={75} x2={242} y2={75} stroke={LEAD} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M78 64 Q78 56 88 56 L100 58 L160 58 L172 56 Q182 56 182 64 L182 86 Q182 94 172 94 L160 92 L100 92 L88 94 Q78 94 78 86 Z" fill="#e5cd9d" stroke="#b99f6c" strokeWidth={1} />
      <path d="M84 60 Q120 64 176 60" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinecap="round" />
      {bandHex.map((c, i) => (
        <rect key={i} x={xs[i]} y={i === 0 || i === n - 1 ? 56.5 : 58} width={8} height={i === 0 || i === n - 1 ? 37 : 34} fill={c} stroke="rgba(0,0,0,0.15)" strokeWidth={0.5} />
      ))}
      {labels && (
        <>
          <Callout x={112} y={58} tx={70} ty={22} text={n === 5 ? "3 cifras + multiplicador" : "2 cifras + multiplicador"} anchor="start" />
          <Callout x={164} y={92} tx={150} ty={124} text="Tolerancia (oro = ±5 %)" anchor="start" color="#a07a10" />
          <Callout x={36} y={75} tx={10} ty={114} text="Patas: sin polaridad" anchor="start" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

export function LedArt({ color = "#e0383a", lit = 0, labels, x = 0, y = 0, scale = 1 }: { color?: string; lit?: number; labels?: boolean; x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit > 0 && <circle cx={130} cy={45} r={30 + lit * 25} fill={color} opacity={0.12 + lit * 0.35} style={{ filter: "blur(6px)" }} />}
      {/* patas */}
      <path d="M121 86 L121 118" stroke={LEAD} strokeWidth={3} strokeLinecap="round" />
      <path d="M139 86 L139 140" stroke={LEAD} strokeWidth={3} strokeLinecap="round" />
      {/* borde (con lado plano a la izquierda) */}
      <path d="M108 80 L108 88 L152 88 L152 80 Z" fill={color} opacity={0.85} />
      <line x1={108} y1={79} x2={108} y2={89} stroke="#7a1b1b" strokeWidth={1.5} />
      {/* cúpula */}
      <path d="M112 80 L112 46 Q112 22 130 22 Q148 22 148 46 L148 80 Z" fill={color} opacity={lit > 0 ? 0.75 + lit * 0.25 : 0.72} />
      {/* interior: yunque (cátodo) y poste (ánodo) */}
      <path d="M117 78 L117 56 L127 52 L127 78 Z" fill="#6b6b6b" opacity={0.6} />
      <rect x={135} y={58} width={4} height={20} fill="#8a8a8a" opacity={0.6} />
      <path d="M131 54 Q133 52 135 58" stroke="#cfcfcf" strokeWidth={0.8} fill="none" />
      <path d="M118 30 Q114 44 116 66" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} fill="none" strokeLinecap="round" />
      {labels && (
        <>
          <Callout x={139} y={128} tx={160} ty={112} text="Ánodo + (larga)" color="#c0392b" />
          <Callout x={121} y={114} tx={14} ty={134} text="Cátodo − (corta)" color="rgb(var(--sky-deep))" />
          <Callout x={108} y={84} tx={10} ty={96} text="Lado plano = cátodo" color="rgb(var(--sky-deep))" />
          <Callout x={122} y={60} tx={22} ty={40} text="Yunque (cátodo)" color="rgb(var(--text-dim))" />
          <Callout x={148} y={44} tx={162} ty={30} text="Cápsula (lente)" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

function BatteryArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      {/* batería 9 V */}
      <rect x={40} y={40} width={64} height={96} rx={6} fill="#2b2f36" />
      <rect x={40} y={62} width={64} height={46} fill="#e8b13a" />
      <text x={72} y={92} textAnchor="middle" fontSize={20} fontWeight={800} fill="#2b2f36">
        9V
      </text>
      <rect x={52} y={28} width={16} height={12} rx={2} fill={LEAD} stroke={LEAD_D} />
      <path d="M78 40 L80 30 L92 30 L94 40 Z" fill={LEAD} stroke={LEAD_D} />
      <text x={60} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={TXT}>
        +
      </text>
      <text x={86} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={TXT}>
        −
      </text>
      {/* pila AA */}
      <rect x={150} y={70} width={84} height={30} rx={5} fill="#3a9a6a" />
      <rect x={150} y={70} width={22} height={30} rx={5} fill="#c9c9c9" />
      <rect x={234} y={78} width={6} height={14} rx={2} fill={LEAD} />
      <text x={204} y={90} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">
        AA 1,5V
      </text>
      {labels && (
        <>
          <Callout x={60} y={34} tx={6} ty={12} text="+ (borne redondo)" color="#c0392b" />
          <Callout x={86} y={34} tx={110} ty={14} text="− (borne hexagonal)" color="rgb(var(--sky-deep))" />
          <Callout x={238} y={85} tx={170} ty={124} text="+ = botón del extremo" color="#c0392b" />
        </>
      )}
    </g>
  );
}

function SwitchArt({ labels, on = true }: { labels?: boolean; on?: boolean }) {
  return (
    <g>
      <rect x={70} y={52} width={120} height={44} rx={4} fill="#c7cbd0" stroke="#8f9397" />
      <rect x={82} y={62} width={96} height={24} rx={3} fill="#3b3f45" />
      <rect x={on ? 128 : 88} y={50} width={44} height={22} rx={3} fill="#2d2f33" stroke="#111" />
      <line x1={100} y1={96} x2={100} y2={130} stroke={LEAD} strokeWidth={3} />
      <line x1={130} y1={96} x2={130} y2={130} stroke={LEAD} strokeWidth={3} />
      <line x1={160} y1={96} x2={160} y2={130} stroke={LEAD} strokeWidth={3} />
      {labels && (
        <>
          <Callout x={150} y={54} tx={176} ty={24} text="Deslizador" />
          <Callout x={130} y={126} tx={150} ty={140} text="Común (centro)" color="#a07a10" />
          <Callout x={100} y={118} tx={6} ty={118} text="Contacto A" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

function ButtonArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      {[95, 165].map((x) => (
        <g key={x}>
          <path d={`M${x} 60 L${x} 40 L${x - 8} 30`} stroke={LEAD} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M${x} 110 L${x} 128 L${x - 8} 138`} stroke={LEAD} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <rect x={90} y={55} width={80} height={60} rx={4} fill="#2b2b2b" />
      <circle cx={130} cy={85} r={20} fill="#555" />
      <circle cx={130} cy={85} r={15} fill="#e04b4b" />
      <circle cx={124} cy={79} r={4} fill="#fff" opacity={0.35} />
      {labels && (
        <>
          <Callout x={95} y={44} tx={8} ty={22} text="Estas dos ya están unidas" color="#a07a10" />
          <Callout x={165} y={44} tx={176} ty={22} text="Par 1" color="#a07a10" />
          <Callout x={165} y={124} tx={176} ty={138} text="Par 2" color="rgb(var(--sky-deep))" />
          <Callout x={140} y={78} tx={186} ty={80} text="Botón" />
        </>
      )}
    </g>
  );
}

function PotArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      {[100, 130, 160].map((x) => (
        <line key={x} x1={x} y1={104} x2={x} y2={138} stroke={LEAD} strokeWidth={3} />
      ))}
      <rect x={86} y={56} width={88} height={50} rx={6} fill="#2e6bb5" />
      <circle cx={130} cy={66} r={26} fill="#c7cbd0" stroke="#8f9397" />
      <circle cx={130} cy={66} r={14} fill="#e8e8e8" stroke="#999" />
      <line x1={130} y1={66} x2={140} y2={56} stroke="#555" strokeWidth={3} strokeLinecap="round" />
      <text x={130} y={100} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff">
        B10K
      </text>
      {labels && (
        <>
          <Callout x={130} y={132} tx={146} ty={146} text="Cursor (pata central)" color="#a07a10" />
          <Callout x={100} y={128} tx={6} ty={112} text="Extremos: 10 kΩ total" color="rgb(var(--text-dim))" />
          <Callout x={140} y={56} tx={170} ty={26} text="Eje: gíralo" />
          <Callout x={110} y={98} tx={6} ty={84} text="B10K = 10 kΩ lineal" color="rgb(var(--sky-deep))" />
        </>
      )}
    </g>
  );
}

function CeramicArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      <path d="M120 92 L116 140 M140 92 L144 140" stroke={LEAD} strokeWidth={3} strokeLinecap="round" />
      <path d="M100 60 Q100 28 130 28 Q160 28 160 60 Q160 96 130 96 Q100 96 100 60 Z" fill="#e8a33b" />
      <text x={130} y={68} textAnchor="middle" fontSize={16} fontWeight={800} fill="#6b3d0a">
        104
      </text>
      {labels && (
        <>
          <Callout x={142} y={62} tx={170} ty={40} text="104 = 10 × 10⁴ pF = 100 nF" />
          <Callout x={116} y={128} tx={6} ty={128} text="Sin polaridad" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

function ElectroArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      <line x1={118} y1={120} x2={118} y2={136} stroke={LEAD} strokeWidth={3} />
      <line x1={142} y1={120} x2={142} y2={148} stroke={LEAD} strokeWidth={3} />
      <rect x={104} y={26} width={52} height={96} rx={8} fill="#1f3d7a" />
      <rect x={104} y={26} width={16} height={96} rx={6} fill="#c9d3e6" />
      {[44, 66, 88, 108].map((y) => (
        <text key={y} x={112} y={y} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1f3d7a">
          −
        </text>
      ))}
      <text x={140} y={64} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff">
        100µF
      </text>
      <text x={140} y={78} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff">
        25V
      </text>
      <path d="M108 28 L152 28" stroke="#9aa9c8" strokeWidth={2} />
      {labels && (
        <>
          <Callout x={112} y={70} tx={6} ty={46} text="Franja = negativo (−)" color="rgb(var(--sky-deep))" />
          <Callout x={142} y={142} tx={160} ty={142} text="Pata larga = +" color="#c0392b" />
          <Callout x={150} y={70} tx={166} ty={52} text="Capacidad y voltaje máx." />
        </>
      )}
    </g>
  );
}

function DiodeArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      <line x1={20} y1={75} x2={240} y2={75} stroke={LEAD} strokeWidth={3} strokeLinecap="round" />
      <rect x={96} y={62} width={68} height={26} rx={5} fill="#232323" />
      <rect x={146} y={62} width={8} height={26} fill="#c8c8c8" />
      <text x={122} y={79} textAnchor="middle" fontSize={8} fill="#d8d8d8">
        1N4007
      </text>
      {labels && (
        <>
          <Callout x={150} y={62} tx={150} ty={30} text="Banda = cátodo (−)" color="rgb(var(--sky-deep))" />
          <Callout x={40} y={75} tx={10} ty={112} text="Ánodo (+)" color="#c0392b" />
          <Callout x={120} y={88} tx={90} ty={124} text="Modelo: 1 A, 1000 V" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

function TransistorArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      {[110, 130, 150].map((x) => (
        <line key={x} x1={x} y1={98} x2={x} y2={140} stroke={LEAD} strokeWidth={3} />
      ))}
      <path d="M100 98 L100 46 Q100 28 130 28 Q160 28 160 46 L160 98 Z" fill="#1f1f1f" />
      <rect x={100} y={44} width={60} height={54} fill="#2d2d2d" />
      <text x={130} y={66} textAnchor="middle" fontSize={9} fontWeight={700} fill="#d8d8d8">
        BC547
      </text>
      <text x={130} y={80} textAnchor="middle" fontSize={7} fill="#aaa">
        cara plana
      </text>
      {["E", "B", "C"].map((l, i) => (
        <text key={l} x={110 + i * 20} y={150} textAnchor="middle" fontSize={11} fontWeight={800} fill={TXT}>
          {l}
        </text>
      ))}
      {labels && (
        <>
          <Callout x={110} y={118} tx={6} ty={118} text="Emisor: sale la corriente" color="rgb(var(--sky-deep))" />
          <Callout x={130} y={108} tx={6} ty={22} text="Base: la controla" color="#a07a10" />
          <Callout x={150} y={118} tx={164} ty={118} text="Colector: entra" color="#c0392b" />
        </>
      )}
    </g>
  );
}

function BuzzerArt({ labels }: { labels?: boolean }) {
  return (
    <g>
      <line x1={118} y1={110} x2={118} y2={146} stroke={LEAD} strokeWidth={3} />
      <line x1={142} y1={110} x2={142} y2={136} stroke={LEAD} strokeWidth={3} />
      <ellipse cx={130} cy={108} rx={40} ry={10} fill="#111" />
      <rect x={90} y={52} width={80} height={56} fill="#1c1c1c" />
      <ellipse cx={130} cy={52} rx={40} ry={12} fill="#2c2c2c" />
      <ellipse cx={130} cy={52} rx={6} ry={2.5} fill="#000" />
      <text x={106} y={60} fontSize={11} fontWeight={800} fill="#ddd">
        +
      </text>
      {labels && (
        <>
          <Callout x={106} y={56} tx={6} ty={26} text="Marca + (pata larga)" color="#c0392b" />
          <Callout x={130} y={52} tx={160} ty={22} text="Orificio de sonido" />
        </>
      )}
    </g>
  );
}

/** Se arma al usarse (evita problemas de orden de carga con ExtraArts). */
const arts = (): Record<Exclude<ComponentId, "protoboard">, (p: { labels?: boolean }) => ReactNode> => ({
  resistencia: ({ labels }) => <ResistorArt labels={labels} />,
  led: ({ labels }) => <LedArt labels={labels} />,
  bateria: BatteryArt,
  interruptor: SwitchArt,
  pulsador: ButtonArt,
  potenciometro: PotArt,
  ceramico: CeramicArt,
  electrolitico: ElectroArt,
  diodo: DiodeArt,
  transistor: TransistorArt,
  zumbador: BuzzerArt,
  portapilas: X.PackArt,
  ldr: X.LdrArt,
  termistor: X.ThermistorArt,
  zener: X.ZenerArt,
  ledrgb: X.RgbArt,
  motor: X.MotorArt,
  rele: X.RelayArt,
  fusible: X.FuseArt,
  ic555: X.Ic555Art,
  ic7805: X.Ic7805Art,
  logica: X.LogicArt,
  lm358: X.Lm358Art,
});

export function RealView({ id, labels }: { id: Exclude<ComponentId, "protoboard">; labels?: boolean }) {
  const Art = arts()[id];
  return (
    <svg viewBox="0 0 260 156" className="h-auto w-full" role="img" aria-label={`Componente real: ${id}`}>
      <Art labels={labels} />
    </svg>
  );
}
