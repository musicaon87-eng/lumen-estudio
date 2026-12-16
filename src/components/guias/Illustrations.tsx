import type { IllustrationId } from "@/lib/data/guias/types";

const A = "rgb(var(--accent-deep))";
const S = "rgb(var(--sky-deep))";
const T = "rgb(var(--terra-deep))";
const L = "rgb(var(--lavender-deep))";
const D = "rgb(var(--text-dim))";
const TX = "rgb(var(--text))";
const soft = (v: string) => `rgb(var(--${v}) / 0.22)`;

function Defs() {
  return (
    <defs>
      {[
        ["a", A],
        ["s", S],
        ["t", T],
        ["l", L],
        ["d", D],
      ].map(([k, c]) => (
        <marker key={k} id={`g-ar-${k}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={c} />
        </marker>
      ))}
    </defs>
  );
}

const Txt = ({ x, y, s, c = TX, size = 11, anchor = "middle", bold }: { x: number; y: number; s: string; c?: string; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) => (
  <text x={x} y={y} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 500}>
    {s}
  </text>
);

function Axes({ ox = 30, oy = 140, w = 120, h = 110, xl = "x", yl = "y" }: { ox?: number; oy?: number; w?: number; h?: number; xl?: string; yl?: string }) {
  return (
    <g>
      <line x1={ox - 4} y1={oy} x2={ox + w} y2={oy} stroke={D} markerEnd="url(#g-ar-d)" />
      <line x1={ox} y1={oy + 4} x2={ox} y2={oy - h} stroke={D} markerEnd="url(#g-ar-d)" />
      <Txt x={ox + w} y={oy + 13} s={xl} c={D} size={10} anchor="end" />
      <Txt x={ox - 6} y={oy - h + 6} s={yl} c={D} size={10} anchor="end" />
    </g>
  );
}

const ART: Record<IllustrationId, () => React.JSX.Element> = {
  "orden-operaciones": () => (
    <g>
      {[
        ["( ) Paréntesis", A, 230],
        ["x² Potencias y raíces", S, 260],
        ["× ÷ de izquierda a derecha", L, 290],
        ["+ − de izquierda a derecha", T, 310],
      ].map(([label, c, w], i) => (
        <g key={i}>
          <rect x={(320 - (w as number)) / 2} y={10 + i * 36} width={w as number} height={30} rx={10} fill={`color-mix(in srgb, ${c} 18%, transparent)`} stroke={c as string} />
          <Txt x={160} y={30 + i * 36} s={`${i + 1}. ${label}`} c={c as string} bold />
        </g>
      ))}
    </g>
  ),
  despejar: () => (
    <g>
      <rect x={20} y={40} width={110} height={54} rx={12} fill={soft("sky")} stroke={S} />
      <Txt x={75} y={73} s="V = I · R" c={TX} size={16} bold />
      <line x1={140} y1={67} x2={180} y2={67} stroke={A} strokeWidth={2} markerEnd="url(#g-ar-a)" />
      <Txt x={160} y={58} s="÷ I" c={A} size={11} bold />
      <rect x={190} y={40} width={110} height={54} rx={12} fill={soft("accent")} stroke={A} />
      <Txt x={245} y={73} s="R = V / I" c={TX} size={16} bold />
      <Txt x={160} y={125} s="I multiplicaba a R → pasa dividiendo" c={D} size={11} />
    </g>
  ),
  proporciones: () => (
    <g>
      <Axes ox={25} oy={140} w={120} h={115} xl="x" yl="y" />
      <path d="M25 140 L140 40" stroke={A} strokeWidth={2.5} fill="none" />
      <Txt x={85} y={30} s="directa: y = k·x" c={A} size={10} bold />
      <Axes ox={185} oy={140} w={125} h={115} xl="x" yl="y" />
      <path d={Array.from({ length: 40 }, (_, i) => {
        const x = 0.3 + i * 0.09;
        return `${i ? "L" : "M"}${185 + x * 32} ${140 - (1 / x) * 30}`;
      }).join(" ")} stroke={T} strokeWidth={2.5} fill="none" />
      <Txt x={255} y={30} s="inversa: y = k/x" c={T} size={10} bold />
    </g>
  ),
  prefijos: () => {
    const items: [string, string][] = [
      ["G", "10⁹"],
      ["M", "10⁶"],
      ["k", "10³"],
      ["—", "10⁰"],
      ["m", "10⁻³"],
      ["µ", "10⁻⁶"],
      ["n", "10⁻⁹"],
      ["p", "10⁻¹²"],
    ];
    return (
      <g>
        {items.map(([p, f], i) => (
          <g key={p}>
            <rect x={8 + i * 38.5} y={40} width={34} height={46} rx={8} fill={i === 3 ? soft("accent") : soft("sky")} stroke={i === 3 ? A : S} />
            <Txt x={25 + i * 38.5} y={62} s={p} c={TX} size={15} bold />
            <Txt x={25 + i * 38.5} y={79} s={f} c={D} size={9} />
          </g>
        ))}
        <line x1={20} y1={110} x2={300} y2={110} stroke={L} strokeWidth={1.8} markerEnd="url(#g-ar-l)" />
        <Txt x={160} y={128} s="hacia la derecha: cada salto ÷ 1000" c={L} size={10} />
      </g>
    );
  },
  triangulo: () => (
    <g>
      <path d="M60 140 L260 140 L260 30 Z" fill={soft("lavender")} stroke={TX} strokeWidth={2} />
      <path d="M248 140 L248 128 L260 128" fill="none" stroke={TX} />
      <path d="M95 140 A35 35 0 0 0 91 124" fill="none" stroke={T} strokeWidth={2} />
      <Txt x={108} y={134} s="θ" c={T} size={14} bold />
      <Txt x={160} y={156} s="cateto adyacente" c={S} size={11} bold />
      <Txt x={268} y={90} s="opuesto" c={A} size={11} anchor="start" bold />
      <Txt x={140} y={78} s="hipotenusa" c={L} size={11} bold />
    </g>
  ),
  "circulo-unitario": () => {
    const cx = 120, cy = 85, r = 62, th = Math.PI / 5;
    const px = cx + r * Math.cos(th), py = cy - r * Math.sin(th);
    return (
      <g>
        <line x1={cx - 80} y1={cy} x2={cx + 85} y2={cy} stroke={D} markerEnd="url(#g-ar-d)" />
        <line x1={cx} y1={cy + 75} x2={cx} y2={cy - 78} stroke={D} markerEnd="url(#g-ar-d)" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={L} strokeWidth={1.6} />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={TX} strokeWidth={2} />
        <line x1={px} y1={py} x2={px} y2={cy} stroke={A} strokeWidth={2.4} />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke={S} strokeWidth={2.4} />
        <circle cx={px} cy={py} r={4} fill={T} />
        <Txt x={cx + 18} y={cy - 6} s="θ" c={T} size={12} bold />
        <Txt x={(cx + px) / 2} y={cy + 14} s="cos θ" c={S} size={10} bold />
        <Txt x={px + 6} y={(cy + py) / 2} s="sen θ" c={A} size={10} anchor="start" bold />
        <Txt x={px + 6} y={py - 6} s="(cos θ, sen θ)" c={T} size={10} anchor="start" />
        <Txt x={252} y={142} s="radio = 1" c={L} size={11} />
      </g>
    );
  },
  vector: () => (
    <g>
      <line x1={40} y1={140} x2={220} y2={40} stroke={TX} strokeWidth={2.6} markerEnd="url(#g-ar-t)" />
      <line x1={40} y1={140} x2={220} y2={140} stroke={S} strokeWidth={2.4} markerEnd="url(#g-ar-s)" />
      <line x1={220} y1={140} x2={220} y2={44} stroke={A} strokeWidth={2.4} strokeDasharray="5 4" markerEnd="url(#g-ar-a)" />
      <Txt x={120} y={80} s="F" c={T} size={14} bold />
      <Txt x={130} y={156} s="Fx = F·cos θ" c={S} size={11} bold />
      <Txt x={228} y={95} s="Fy = F·sen θ" c={A} size={11} anchor="start" bold />
      <path d="M75 140 A35 35 0 0 0 71 124" fill="none" stroke={T} />
      <Txt x={88} y={134} s="θ" c={T} size={12} bold />
    </g>
  ),
  pendiente: () => (
    <g>
      <Axes ox={30} oy={145} w={270} h={130} xl="t (s)" yl="x (m)" />
      <path d="M30 135 L280 30" stroke={S} strokeWidth={2.5} />
      <path d="M90 110 L200 110 L200 64" fill={soft("accent")} stroke={A} strokeWidth={1.6} />
      <Txt x={145} y={126} s="Δt (avanza)" c={A} size={11} bold />
      <Txt x={206} y={90} s="Δx (sube)" c={A} size={11} anchor="start" bold />
      <circle cx={90} cy={110} r={4} fill={T} />
      <circle cx={200} cy={64} r={4} fill={T} />
    </g>
  ),
  area: () => (
    <g>
      <Axes ox={30} oy={145} w={270} h={130} xl="t (s)" yl="v (m/s)" />
      <path d="M30 145 L30 110 Q150 50 270 40 L270 145 Z" fill={soft("accent")} stroke="none" />
      <path d="M30 110 Q150 50 270 40" stroke={S} strokeWidth={2.5} fill="none" />
      <Txt x={150} y={120} s="área = distancia" c={A} size={13} bold />
    </g>
  ),
  "tipos-graficas": () => (
    <g>
      {[
        ["lineal", (x: number) => x, S],
        ["cuadrática", (x: number) => x * x, A],
        ["exponencial", (x: number) => (Math.exp(2.6 * x) - 1) / (Math.exp(2.6) - 1), T],
      ].map(([name, f, c], i) => {
        const ox = 12 + i * 104;
        const d = Array.from({ length: 31 }, (_, k) => {
          const x = k / 30;
          return `${k ? "L" : "M"}${ox + x * 86} ${140 - (f as (x: number) => number)(x) * 100}`;
        }).join(" ");
        return (
          <g key={name as string}>
            <line x1={ox} y1={140} x2={ox + 92} y2={140} stroke={D} />
            <line x1={ox} y1={140} x2={ox} y2={30} stroke={D} />
            <path d={d} stroke={c as string} strokeWidth={2.6} fill="none" />
            <Txt x={ox + 46} y={156} s={name as string} c={c as string} size={11} bold />
          </g>
        );
      })}
    </g>
  ),
  "xt-vt": () => (
    <g>
      <Axes ox={20} oy={135} w={125} h={110} xl="t" yl="x" />
      <path d={Array.from({ length: 31 }, (_, k) => `${k ? "L" : "M"}${20 + k * 4} ${135 - (k * k) / 9}`).join(" ")} stroke={T} strokeWidth={2.5} fill="none" />
      <Txt x={82} y={155} s="x–t: parábola" c={T} size={11} bold />
      <Axes ox={180} oy={135} w={130} h={110} xl="t" yl="v" />
      <path d="M180 130 L300 45" stroke={A} strokeWidth={2.5} />
      <Txt x={245} y={155} s="v–t: recta (pendiente = a)" c={A} size={10} bold />
    </g>
  ),
  olvido: () => (
    <g>
      <Axes ox={30} oy={140} w={280} h={120} xl="días" yl="recuerdas" />
      <path d="M30 30 Q60 120 110 128" stroke={T} strokeWidth={2} strokeDasharray="5 4" fill="none" />
      <path d="M30 30 Q50 70 80 78 L80 30 Q110 60 140 66 L140 30 Q180 50 220 54 L220 30 Q260 40 300 44" stroke={A} strokeWidth={2.4} fill="none" />
      {[80, 140, 220].map((x) => (
        <circle key={x} cx={x} cy={30} r={4} fill={A} />
      ))}
      <Txt x={125} y={124} s="sin repasar" c={T} size={10} bold />
      <Txt x={250} y={72} s="con repasos espaciados" c={A} size={10} bold />
    </g>
  ),
  pomodoro: () => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={10 + i * 62} y={55} width={46} height={40} rx={10} fill={soft("terra")} stroke={T} />
          <Txt x={33 + i * 62} y={80} s="25′" c={T} size={13} bold />
          <rect x={58 + i * 62} y={65} width={10} height={20} rx={4} fill={soft("accent")} stroke={A} />
        </g>
      ))}
      <rect x={260} y={50} width={52} height={50} rx={12} fill={soft("accent")} stroke={A} />
      <Txt x={286} y={80} s="20′" c={A} size={13} bold />
      <Txt x={160} y={125} s="foco · pausa de 5′ · descanso largo" c={D} size={11} />
    </g>
  ),
  "factor-area": () => (
    <g>
      {/* Modelo de área: (x + 2)(x + 3) = x² + 5x + 6 */}
      <rect x={70} y={22} width={90} height={90} fill={soft("accent")} stroke={A} />
      <Txt x={115} y={72} s="x²" c={A} size={16} bold />
      <rect x={160} y={22} width={45} height={90} fill={soft("sky")} stroke={S} />
      <Txt x={182} y={72} s="3x" c={S} size={13} bold />
      <rect x={70} y={112} width={90} height={30} fill={soft("sky")} stroke={S} />
      <Txt x={115} y={132} s="2x" c={S} size={13} bold />
      <rect x={160} y={112} width={45} height={30} fill={soft("terra")} stroke={T} />
      <Txt x={182} y={132} s="6" c={T} size={13} bold />
      <Txt x={115} y={16} s="x" c={D} size={11} bold />
      <Txt x={182} y={16} s="+3" c={D} size={11} bold />
      <Txt x={58} y={72} s="x" c={D} size={11} bold anchor="end" />
      <Txt x={58} y={132} s="+2" c={D} size={11} bold anchor="end" />
      <Txt x={262} y={62} s="x² + 5x + 6" c={TX} size={12} bold />
      <line x1={262} y1={72} x2={262} y2={92} stroke={L} strokeWidth={1.6} markerEnd="url(#g-ar-l)" />
      <Txt x={262} y={110} s="(x + 2)(x + 3)" c={L} size={12} bold />
      <Txt x={262} y={128} s="lados del rectángulo" c={D} size={9} />
    </g>
  ),
  "factor-flujo": () => {
    const box = (x: number, y: number, w: number, label: string, c: string) => (
      <g>
        <rect x={x} y={y} width={w} height={24} rx={8} fill={`color-mix(in srgb, ${c} 16%, transparent)`} stroke={c} />
        <Txt x={x + w / 2} y={y + 16} s={label} c={c} size={9.5} bold />
      </g>
    );
    return (
      <g>
        {box(95, 4, 130, "1. ¿Factor común?", A)}
        <line x1={160} y1={28} x2={160} y2={40} stroke={D} markerEnd="url(#g-ar-d)" />
        {box(95, 42, 130, "2. ¿Cuántos términos?", S)}
        <line x1={120} y1={66} x2={52} y2={86} stroke={D} markerEnd="url(#g-ar-d)" />
        <line x1={160} y1={66} x2={160} y2={86} stroke={D} markerEnd="url(#g-ar-d)" />
        <line x1={200} y1={66} x2={268} y2={86} stroke={D} markerEnd="url(#g-ar-d)" />
        {box(4, 88, 96, "2 términos", L)}
        {box(112, 88, 96, "3 términos", L)}
        {box(220, 88, 96, "4 términos", L)}
        <Txt x={52} y={130} s="a² − b²" c={TX} size={9.5} />
        <Txt x={52} y={144} s="a³ ± b³" c={TX} size={9.5} />
        <Txt x={160} y={130} s="¿cuadrado perfecto?" c={TX} size={9.5} />
        <Txt x={160} y={144} s="x²+bx+c · método AC" c={TX} size={9.5} />
        <Txt x={268} y={130} s="agrupación" c={TX} size={9.5} />
        <Txt x={160} y={161} s="3. Revisa: ¿algún factor se puede factorizar otra vez?" c={T} size={9.5} bold />
      </g>
    );
  },
  "factor-cuadrados": () => (
    <g>
      {/* a² − b² = (a + b)(a − b) con cuadrados */}
      <rect x={20} y={20} width={110} height={110} fill={soft("accent")} stroke={A} />
      <rect x={80} y={80} width={50} height={50} fill="rgb(var(--surface))" stroke={T} strokeDasharray="4 3" />
      <Txt x={75} y={14} s="a" c={D} size={11} bold />
      <Txt x={105} y={110} s="b²" c={T} size={12} bold />
      <Txt x={50} y={60} s="a² − b²" c={A} size={12} bold />
      <line x1={145} y1={75} x2={180} y2={75} stroke={L} strokeWidth={2} markerEnd="url(#g-ar-l)" />
      <rect x={190} y={50} width={120} height={50} fill={soft("accent")} stroke={A} />
      <Txt x={250} y={80} s="(a + b)(a − b)" c={A} size={12} bold />
      <Txt x={250} y={44} s="a + b" c={D} size={10} bold />
      <Txt x={250} y={118} s="forma un rectángulo" c={D} size={10} />
    </g>
  ),
};

export function GuideIllustration({ id }: { id: IllustrationId }) {
  const Art = ART[id];
  return (
    <svg viewBox="0 0 320 165" className="w-full" role="img" aria-hidden>
      <Defs />
      <Art />
    </svg>
  );
}
