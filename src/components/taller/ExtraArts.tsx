"use client";

import { Callout } from "./RealViews";

/* Dibujos «reales» (viewBox 0 0 260 156) de los componentes nuevos del catálogo. */
const LEAD = "#b9bcc0";
type P = { labels?: boolean };

function Legs({ xs, y1, y2 }: { xs: number[]; y1: number; y2: number | number[] }) {
  return (
    <>
      {xs.map((x, i) => (
        <path key={i} d={`M${x} ${y1} V${Array.isArray(y2) ? y2[i] : y2}`} stroke={LEAD} strokeWidth={3} strokeLinecap="round" />
      ))}
    </>
  );
}

export function PackArt({ labels }: P) {
  return (
    <g>
      <rect x={50} y={36} width={160} height={78} rx={8} fill="#2b2f36" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={58} y={42 + k * 17} width={144} height={14} rx={7} fill={k % 2 ? "#3f6fd1" : "#d9a72b"} />
          <rect x={k % 2 ? 58 : 196} y={45 + k * 17} width={6} height={8} rx={2} fill="#c7cbd0" />
        </g>
      ))}
      <path d="M210 52 C 230 52, 236 40, 250 40" stroke="#d64545" strokeWidth={3} fill="none" />
      <path d="M210 98 C 230 98, 236 110, 250 110" stroke="#2b2b2b" strokeWidth={3} fill="none" />
      {labels && (
        <>
          <Callout x={250} y={40} tx={190} ty={16} text="+ (cable rojo)" color="#c0392b" />
          <Callout x={250} y={110} tx={176} ty={140} text="− (cable negro)" color="rgb(var(--text-dim))" />
          <Callout x={130} y={70} tx={8} ty={140} text="4 × 1,5 V = 6 V" />
        </>
      )}
    </g>
  );
}

export function LdrArt({ labels }: P) {
  return (
    <g>
      <Legs xs={[118, 142]} y1={86} y2={140} />
      <circle cx={130} cy={62} r={30} fill="#e9dccb" stroke="#b9a68a" strokeWidth={1.5} />
      <path d="M112 50 H146 V56 H114 V62 H146 V68 H114 V74 H148" stroke="#c45a2a" strokeWidth={3} fill="none" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${170 + k * 12} ${16 + k * 4} L${156 + k * 10} ${34 + k * 4}`} stroke="#e8b13a" strokeWidth={2.4} markerEnd="" />
      ))}
      {labels && (
        <>
          <Callout x={130} y={62} tx={6} ty={22} text="Pista sensible a la luz" />
          <Callout x={142} y={130} tx={156} ty={140} text="Sin polaridad" color="rgb(var(--text-dim))" />
          <Callout x={176} y={22} tx={190} ty={60} text="Más luz → menos Ω" color="#a07a10" />
        </>
      )}
    </g>
  );
}

export function ThermistorArt({ labels }: P) {
  return (
    <g>
      <Legs xs={[122, 138]} y1={78} y2={140} />
      <ellipse cx={130} cy={58} rx={22} ry={24} fill="#2f5a8a" />
      <ellipse cx={124} cy={50} rx={6} ry={9} fill="#fff" opacity={0.25} />
      <text x={130} y={63} textAnchor="middle" fontSize={13} fontWeight={800} fill="#f1f4f8">
        103
      </text>
      {labels && (
        <>
          <Callout x={130} y={58} tx={170} ty={30} text="103 = 10 kΩ a 25 °C" />
          <Callout x={122} y={120} tx={10} ty={130} text="Sin polaridad" color="rgb(var(--text-dim))" />
          <Callout x={110} y={58} tx={8} ty={30} text="Calor → menos Ω (NTC)" color="#c0392b" />
        </>
      )}
    </g>
  );
}

export function ZenerArt({ labels }: P) {
  return (
    <g>
      <line x1={18} y1={75} x2={242} y2={75} stroke={LEAD} strokeWidth={3.2} strokeLinecap="round" />
      <rect x={96} y={62} width={68} height={26} rx={10} fill="#d84a3a" opacity={0.85} />
      <rect x={96} y={62} width={68} height={26} rx={10} fill="none" stroke="#9a2c22" />
      <rect x={148} y={62} width={7} height={26} fill="#1f1f1f" />
      <text x={122} y={79} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">
        5V1
      </text>
      {labels && (
        <>
          <Callout x={152} y={62} tx={170} ty={24} text="Banda = cátodo" />
          <Callout x={122} y={88} tx={60} ty={130} text="5V1 = regula a 5,1 V" color="#a07a10" />
        </>
      )}
    </g>
  );
}

export function RgbArt({ labels }: P) {
  return (
    <g>
      <Legs xs={[112, 124, 136, 148]} y1={92} y2={[128, 142, 126, 124]} />
      <path d="M106 92 V58 A24 24 0 0 1 154 58 V92 Z" fill="#f3f3f3" opacity={0.85} stroke="#cfcfcf" />
      <circle cx={122} cy={56} r={8} fill="#e0383a" opacity={0.7} />
      <circle cx={138} cy={56} r={8} fill="#2fa45a" opacity={0.7} />
      <circle cx={130} cy={70} r={8} fill="#2f6fd6" opacity={0.7} />
      <rect x={102} y={90} width={56} height={6} rx={2} fill="#e4e4e4" />
      {labels && (
        <>
          <Callout x={124} y={140} tx={10} ty={142} text="Pata más larga = común" />
          <Callout x={112} y={126} tx={10} ty={110} text="R" color="#c0392b" />
          <Callout x={148} y={122} tx={196} ty={110} text="G · B" color="#2f6fd6" />
          <Callout x={130} y={50} tx={176} ty={24} text="3 LED dentro" />
        </>
      )}
    </g>
  );
}

export function MotorArt({ labels }: P) {
  return (
    <g>
      <rect x={70} y={44} width={100} height={64} rx={30} fill="#c7cbd0" stroke="#8f9397" />
      <rect x={70} y={44} width={22} height={64} rx={10} fill="#e8b13a" />
      <line x1={170} y1={76} x2={214} y2={76} stroke="#8f9397" strokeWidth={5} strokeLinecap="round" />
      <path d="M78 60 C 56 60, 50 40, 34 40" stroke="#d64545" strokeWidth={3} fill="none" />
      <path d="M78 92 C 56 92, 50 112, 34 112" stroke="#2b2b2b" strokeWidth={3} fill="none" />
      <path d="M220 60 A 18 18 0 0 1 220 92" stroke="rgb(var(--accent-deep))" strokeWidth={2} fill="none" />
      {labels && (
        <>
          <Callout x={214} y={76} tx={180} ty={130} text="Eje que gira" />
          <Callout x={34} y={40} tx={8} ty={16} text="Terminales (sin + fijo)" />
          <Callout x={120} y={60} tx={110} ty={22} text="Imanes + bobinas" color="rgb(var(--text-dim))" />
        </>
      )}
    </g>
  );
}

export function RelayArt({ labels }: P) {
  return (
    <g>
      <Legs xs={[86, 104, 140, 160, 180]} y1={110} y2={140} />
      <rect x={70} y={30} width={124} height={82} rx={6} fill="#2f6fd6" />
      <text x={132} y={58} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff">
        SRD-05VDC
      </text>
      <text x={132} y={74} textAnchor="middle" fontSize={9} fill="#dfe8ff">
        10A 250VAC
      </text>
      {labels && (
        <>
          <Callout x={95} y={128} tx={6} ty={146} text="Bobina (5 V)" />
          <Callout x={140} y={128} tx={120} ty={146} text="COM" color="#a07a10" />
          <Callout x={170} y={128} tx={196} ty={120} text="NO · NC" color="#a07a10" />
          <Callout x={132} y={56} tx={180} ty={16} text="Voltaje de la bobina" />
        </>
      )}
    </g>
  );
}

export function FuseArt({ labels }: P) {
  return (
    <g>
      <rect x={70} y={60} width={120} height={32} rx={4} fill="#e8f1f6" opacity={0.7} stroke="#aac0cc" />
      <rect x={58} y={58} width={24} height={36} rx={3} fill="#c7cbd0" stroke="#8f9397" />
      <rect x={178} y={58} width={24} height={36} rx={3} fill="#c7cbd0" stroke="#8f9397" />
      <path d="M82 76 C 110 70, 150 82, 178 76" stroke="#8f9397" strokeWidth={1.4} fill="none" />
      <text x={70} y={110} fontSize={9} fill="rgb(var(--text-dim))">
        F250mA 250V
      </text>
      {labels && (
        <>
          <Callout x={130} y={76} tx={140} ty={24} text="Hilo que se funde" />
          <Callout x={70} y={94} tx={6} ty={136} text="F = rápido · 250 mA" color="#a07a10" />
        </>
      )}
    </g>
  );
}

function Dip({ n, name, sub, x = 70, y = 52, w = 120 }: { n: number; name: string; sub?: string; x?: number; y?: number; w?: number }) {
  const half = n / 2;
  const step = w / half;
  return (
    <g>
      {Array.from({ length: half }, (_, i) => (
        <g key={i}>
          <rect x={x + step * (i + 0.5) - 3} y={y + 44} width={6} height={14} fill={LEAD} />
          <rect x={x + step * (i + 0.5) - 3} y={y - 14} width={6} height={14} fill={LEAD} />
        </g>
      ))}
      <rect x={x} y={y} width={w} height={44} rx={3} fill="#2a2a2d" />
      <path d={`M${x} ${y + 15} A7 7 0 0 1 ${x} ${y + 29}`} fill="#4a4a4f" />
      <circle cx={x + 10} cy={y + 36} r={3} fill="#4a4a4f" />
      <text x={x + w / 2 + 6} y={y + 22} textAnchor="middle" fontSize={12} fontWeight={800} fill="#e8e8e8">
        {name}
      </text>
      {sub && (
        <text x={x + w / 2 + 6} y={y + 35} textAnchor="middle" fontSize={8} fill="#b8b8b8">
          {sub}
        </text>
      )}
    </g>
  );
}

export function Ic555Art({ labels }: P) {
  return (
    <g>
      <Dip n={8} name="NE555P" sub="TI 2314" x={80} w={100} />
      {labels && (
        <>
          <Callout x={82} y={74} tx={6} ty={30} text="Muesca: lado de la pata 1" />
          <Callout x={92} y={106} tx={6} ty={136} text="Pata 1 (punto)" color="#a07a10" />
          <Callout x={168} y={44} tx={176} ty={16} text="Pata 8 = VCC" />
        </>
      )}
    </g>
  );
}

export function Ic7805Art({ labels }: P) {
  return (
    <g>
      <rect x={96} y={14} width={68} height={40} rx={3} fill="#b9bdc2" stroke="#8f9397" />
      <circle cx={130} cy={30} r={8} fill="rgb(var(--ink))" stroke="#8f9397" />
      <rect x={100} y={50} width={60} height={50} rx={2} fill="#2a2a2d" />
      <text x={130} y={72} textAnchor="middle" fontSize={11} fontWeight={800} fill="#e8e8e8">
        L7805CV
      </text>
      <Legs xs={[112, 130, 148]} y1={100} y2={146} />
      {labels && (
        <>
          <Callout x={112} y={130} tx={6} ty={120} text="IN (7–35 V)" />
          <Callout x={130} y={140} tx={70} ty={150} text="GND" color="rgb(var(--text-dim))" />
          <Callout x={148} y={130} tx={180} ty={120} text="OUT = 5 V" color="#a07a10" />
          <Callout x={164} y={30} tx={180} ty={20} text="Aleta → disipador" />
        </>
      )}
    </g>
  );
}

export function LogicArt({ labels }: P) {
  return (
    <g>
      <Dip n={14} name="74HC08N" sub="4 × AND" x={60} w={140} />
      {labels && (
        <>
          <Callout x={62} y={74} tx={6} ty={28} text="Muesca" />
          <Callout x={70} y={106} tx={6} ty={140} text="Pata 1" color="#a07a10" />
          <Callout x={190} y={106} tx={160} ty={140} text="Pata 7 = GND" color="rgb(var(--text-dim))" />
          <Callout x={70} y={44} tx={140} ty={18} text="Pata 14 = VCC" />
        </>
      )}
    </g>
  );
}

export function Lm358Art({ labels }: P) {
  return (
    <g>
      <Dip n={8} name="LM358N" sub="2 amp. op." x={80} w={100} />
      {labels && (
        <>
          <Callout x={82} y={74} tx={6} ty={30} text="Muesca" />
          <Callout x={92} y={106} tx={6} ty={136} text="1 = salida A" color="#a07a10" />
          <Callout x={168} y={44} tx={176} ty={16} text="8 = VCC" />
        </>
      )}
    </g>
  );
}
