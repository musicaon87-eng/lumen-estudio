import type { ReactElement } from "react";

/* Detalles de la portada (RemiWelcome): corteza del tronco, hojas que se mueven, farol encendido,
   pila de libros, planos y herramientas, mariposas pequeñas y abejas. Todo en las unidades de la franja (1000×400). */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Textura de corteza sobre el tronco: vetas, nudos, luz a un lado y sombra al otro (recortada a la forma del tronco). */
export function BarkTexture({ id, tree, scene }: { id: string; tree: { s: number; x: number; y: number }; scene: string }) {
  const night = scene === "noche";
  // vetas orgánicas: trazos cortos que serpentean y se cortan, como corteza real (nada de líneas rectas largas)
  // pseudoaleatorio con 2 decimales: igual en el servidor y en el navegador (evita avisos de hidratación)
  const rnd = (n: number) => {
    const x = Math.sin(n * 12.9898) * 43758.5453;
    return Math.round((x - Math.floor(x)) * 100) / 100;
  };
  const veins: { d: string; w: number; dark: boolean }[] = [];
  for (let i = 0; i < 46; i++) {
    const x0 = 846 + rnd(i) * 140;
    const y0 = 62 + rnd(i + 99) * 300;
    const len = 40 + rnd(i + 7) * 70;
    const bend = (rnd(i + 3) - 0.5) * 22;
    const lean = (x0 - 915) * 0.06;
    veins.push({
      d: `M${x0} ${y0} C${x0 + bend} ${y0 + len * 0.33} ${x0 - bend * 0.8 + lean} ${y0 + len * 0.66} ${x0 + bend * 0.4 + lean * 1.6} ${y0 + len}`,
      w: 1 + rnd(i + 5) * 2.6,
      dark: rnd(i + 11) > 0.3,
    });
  }
  // grietas que se abren en forma de ojo
  const eyes = Array.from({ length: 9 }, (_, i) => ({ x: 856 + rnd(i + 200) * 120, y: 90 + rnd(i + 300) * 260, h: 10 + rnd(i + 400) * 16 }));
  return (
    <g aria-hidden>
      <defs>
        <mask id={`${id}-trunk`} maskUnits="userSpaceOnUse" x={0} y={0} width={1000} height={400} style={{ maskType: "alpha" }}>
          <image href={`${BASE}/escena/arbol-${scene}-tronco.webp`} x={tree.x} y={tree.y} width={624 * tree.s} height={432 * tree.s} />
        </mask>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FFF3DA" stopOpacity={night ? 0.08 : 0.28} />
          <stop offset="0.35" stopColor="#FFF3DA" stopOpacity="0" />
          <stop offset="0.7" stopColor="#2A1508" stopOpacity="0" />
          <stop offset="1" stopColor="#2A1508" stopOpacity="0.45" />
        </linearGradient>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.5 0.12" numOctaves="3" seed="7" />
          <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.14  0 0 0 0 0.06  0 0 0 0.9 -0.32" />
        </filter>
      </defs>
      <g mask={`url(#${id}-trunk)`}>
        <rect x={820} y={40} width={200} height={360} filter={`url(#${id}-grain)`} opacity={0.75} />
        {veins.map((v, i) => (
          <path key={i} d={v.d} stroke={v.dark ? "#3E2412" : "#C89A6A"} strokeOpacity={v.dark ? 0.34 : 0.24} strokeWidth={v.w} fill="none" strokeLinecap="round" />
        ))}
        {eyes.map((e, i) => (
          <path key={i} d={`M${e.x} ${e.y} q4 ${e.h / 2} 0 ${e.h} q-4 ${-e.h / 2} 0 ${-e.h}Z`} fill="#3A2010" opacity={0.3} />
        ))}
        {/* nudos */}
        <g>
          <ellipse cx={905} cy={170} rx={9} ry={14} fill="#3A2010" opacity={0.55} />
          <ellipse cx={905} cy={170} rx={14} ry={20} fill="none" stroke="#4A2C16" strokeWidth={2} opacity={0.4} />
          <ellipse cx={872} cy={285} rx={5} ry={8} fill="#3A2010" opacity={0.45} />
          <ellipse cx={872} cy={285} rx={9} ry={12} fill="none" stroke="#4A2C16" strokeWidth={1.6} opacity={0.35} />
        </g>
        {/* musgo en la base */}
        {[[850, 372, 14], [878, 384, 18], [960, 380, 16], [990, 388, 12]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.45} fill={night ? "#2E4A3A" : "#6F9A4C"} opacity={0.55} />
        ))}
        <rect x={820} y={40} width={200} height={360} fill={`url(#${id}-side)`} />
      </g>
    </g>
  );
}

/** Hojitas al borde de la copa que aletean con el viento. */
export function FlutterLeaves({ scene }: { scene: string }) {
  const night = scene === "noche";
  const cols = night ? ["#3A5A62", "#4E7078", "#2E4A52"] : scene === "atardecer" ? ["#86884E", "#A6A060", "#9A8A4A"] : ["#6E9E54", "#8CBE6A", "#5E8A48"];
  const pts = [
    [560, 44], [596, 54], [640, 60], [690, 72], [730, 68], [772, 80], [812, 74], [852, 88], [940, 84], [985, 78], [700, 34], [620, 30],
  ];
  return (
    <g aria-hidden>
      {pts.map(([x, y], i) => (
        <g key={i} className="rw-flutter" style={{ transformOrigin: `${x}px ${y - 8}px`, animationDelay: `${-(i * 0.37) % 2}s`, animationDuration: `${1.6 + (i % 4) * 0.35}s` }}>
          <path d={`M${x} ${y - 8} q7 6 0 16 q-7 -10 0 -16Z`} fill={cols[i % 3]} />
          <path d={`M${x} ${y - 7} l0 13`} stroke="#3E5A2E" strokeWidth={0.6} opacity={0.5} />
        </g>
      ))}
    </g>
  );
}

/** Farol que se veía negro: le ponemos vidrio encendido y un halo cálido. */
export function LitLantern({ x, y }: { x: number; y: number }) {
  return (
    <g aria-hidden>
      <circle className="rw-lantern-glow" cx={x} cy={y} r={26} fill="#FFD27A" opacity={0.35} style={{ transformOrigin: `${x}px ${y}px` }} />
      <rect x={x - 7.5} y={y - 9} width={15} height={18} rx={3} fill="#FFE3A0" />
      <rect x={x - 7.5} y={y - 9} width={15} height={18} rx={3} fill="none" stroke="#7A5530" strokeWidth={1.6} />
      <rect x={x - 3} y={y - 5} width={6} height={10} rx={2} fill="#FFF6D8" />
    </g>
  );
}

/** Pila de libros, planos enrollados, una lámina de plano y herramientas, alrededor de Remi sin taparlo. */
export function StudyProps({ remiX, ground }: { remiX: number; ground: number }) {
  const g = ground;
  return (
    <g aria-hidden>
      <ellipse cx={remiX - 70} cy={g + 2} rx={120} ry={7} fill="#1F3A1C" opacity={0.22} />
      {/* lámina de plano sobre el pasto, en perspectiva */}
      <g transform={`translate(${remiX - 190} ${g - 14})`}>
        <path d="M0 14 L22 0 L96 0 L80 14 Z" fill="#2F6DB5" />
        <path d="M0 14 L22 0 L96 0 L80 14 Z" fill="none" stroke="#1E4E8A" strokeWidth={1} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${14 + i * 4} ${10 - i * 3} L${76 - i * 3} ${10 - i * 3}`} stroke="#DDEBFF" strokeWidth={0.7} opacity={0.85} />
        ))}
        <rect x={40} y={3} width={16} height={7} fill="none" stroke="#DDEBFF" strokeWidth={0.7} opacity={0.85} transform="skewX(-40)" />
        <circle cx={66} cy={7} r={3} fill="none" stroke="#DDEBFF" strokeWidth={0.7} />
      </g>
      {/* planos enrollados */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${remiX - 150 + i * 14} ${g - 6 - i * 7}) rotate(${-8 + i * 6})`}>
          <rect x={0} y={-5} width={52} height={10} rx={5} fill={i ? "#3F7FC6" : "#2F6DB5"} />
          <ellipse cx={52} cy={0} rx={3} ry={5} fill="#DDEBFF" />
          <ellipse cx={52} cy={0} rx={1.4} ry={2.6} fill="#2F6DB5" />
          <rect x={18} y={-5} width={3} height={10} fill="#E8C46A" />
        </g>
      ))}
      {/* pila de libros */}
      <g transform={`translate(${remiX - 78} ${g})`}>
        {[
          { w: 54, h: 11, c: "#B5523F", dx: 0 },
          { w: 48, h: 10, c: "#3E6B8E", dx: 4 },
          { w: 50, h: 9, c: "#E0A93E", dx: -2 },
          { w: 42, h: 10, c: "#5E8A5A", dx: 6 },
        ].reduce<{ y: number; els: ReactElement[] }>(
          (acc, b, i) => {
            const y = acc.y - b.h;
            acc.els.push(
              <g key={i}>
                <rect x={b.dx} y={y} width={b.w} height={b.h} rx={1.5} fill={b.c} />
                <rect x={b.dx + 2} y={y + 2} width={b.w - 4} height={b.h - 4} fill="#FFF8EA" opacity={0.18} />
                <rect x={b.dx + b.w - 5} y={y + 1.5} width={3} height={b.h - 3} fill="#FFF8EA" opacity={0.85} />
              </g>,
            );
            return { y, els: acc.els };
          },
          { y: 0, els: [] },
        ).els}
        {/* lápiz sobre la pila */}
        <g transform="translate(6 -44) rotate(-6)">
          <rect x={0} y={-1.8} width={30} height={3.6} rx={1} fill="#F2C14E" />
          <path d="M30 -1.8 L36 0 L30 1.8 Z" fill="#E8D2B0" />
          <rect x={-3} y={-1.8} width={3} height={3.6} rx={0.8} fill="#E88A8A" />
        </g>
      </g>
      {/* escuadra, llave inglesa y compás al frente */}
      <g transform={`translate(${remiX - 118} ${g + 4})`}>
        <path d="M0 0 L30 0 L0 -20 Z" fill="#9FD6E8" fillOpacity={0.75} stroke="#5AA2BC" strokeWidth={1} />
        <path d="M6 -3 L18 -3 L6 -11 Z" fill="none" stroke="#5AA2BC" strokeWidth={0.8} />
      </g>
      <g transform={`translate(${remiX - 22} ${g + 6}) rotate(-12)`}>
        <rect x={0} y={-2.2} width={26} height={4.4} rx={2} fill="#9AA4AE" />
        <path d="M26 -6 a6 6 0 1 1 0 12 l-2 -3 l4 -3 l-4 -3 Z" fill="#9AA4AE" />
        <circle cx={-1} cy={0} r={4} fill="none" stroke="#9AA4AE" strokeWidth={2.6} />
      </g>
      <g transform={`translate(${remiX - 205} ${g + 2})`}>
        <path d="M10 -22 L2 0 M10 -22 L18 0" stroke="#7C8794" strokeWidth={1.8} strokeLinecap="round" />
        <circle cx={10} cy={-23} r={2.4} fill="#C9A24A" />
        <path d="M18 0 l1 3" stroke="#3A3A3A" strokeWidth={1.4} />
      </g>
    </g>
  );
}

/** Mariposas pequeñas que cruzan la escena y abejas que zumban entre las flores. */
export function Critters({ night }: { night: boolean }) {
  if (night) return null;
  const flies = [
    { x: 300, y: 320, c: ["#9CC8F2", "#FFFFFF"], cls: "rw-fly-a", d: 0 },
    { x: 460, y: 300, c: ["#FFD36A", "#F59B5B"], cls: "rw-fly-b", d: -3 },
    { x: 140, y: 340, c: ["#C9A6F0", "#F7C6E6"], cls: "rw-fly-c", d: -1.5 },
  ];
  const bees = [
    { x: 620, y: 352, d: 0 },
    { x: 980, y: 340, d: -2.2 },
  ];
  return (
    <g aria-hidden>
      {flies.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) scale(1.7)`}>
          <g className={f.cls} style={{ animationDelay: `${f.d}s` }}>
            <g className="remi-bfly-flap" style={{ animationDuration: `${0.16 + i * 0.02}s` }}>
              <ellipse cx={-2.4} cy={-1.2} rx={2.6} ry={1.9} fill={f.c[0]} />
              <ellipse cx={2.4} cy={-1.2} rx={2.6} ry={1.9} fill={f.c[0]} />
              <ellipse cx={-1.8} cy={1.3} rx={1.6} ry={1.3} fill={f.c[1]} />
              <ellipse cx={1.8} cy={1.3} rx={1.6} ry={1.3} fill={f.c[1]} />
            </g>
            <rect x={-0.4} y={-2.2} width={0.8} height={4.4} rx={0.4} fill="#4A3426" />
          </g>
        </g>
      ))}
      {bees.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(1.45)`}>
          <g className="rw-bee" style={{ animationDelay: `${b.d}s` }}>
            <g className="rw-bee-wings">
              <ellipse cx={-1.5} cy={-3.4} rx={2.2} ry={3} fill="#EAF6FF" opacity={0.85} />
              <ellipse cx={1.8} cy={-3.2} rx={2} ry={2.8} fill="#EAF6FF" opacity={0.85} />
            </g>
            <ellipse cx={0} cy={0} rx={4.4} ry={3} fill="#F4C23C" />
            <path d="M-1.4 -2.8 L-1.4 2.8 M1.2 -2.9 L1.2 2.9" stroke="#2A2116" strokeWidth={1.3} />
            <circle cx={-4.2} cy={-0.4} r={1.8} fill="#2A2116" />
          </g>
        </g>
      ))}
    </g>
  );
}

/** Pinos grandes del fondo (más cerca que los del paisaje), con luz de un lado y sombra del otro. */
export function BigPines({ scene }: { scene: string }) {
  const pal: Record<string, [string, string, string]> = {
    amanecer: ["#4E6E58", "#6F8F70", "#3A5446"],
    mediodia: ["#2F5A3A", "#4A7A50", "#22422C"],
    atardecer: ["#4A5236", "#6A6E44", "#353B26"],
    noche: ["#18283A", "#24384C", "#101C2A"],
  };
  const [mid, light, dark] = pal[scene] ?? pal.mediodia;
  const trees = [
    { x: 24, base: 336, h: 118, w: 44 },
    { x: 66, base: 340, h: 92, w: 36 },
    { x: 108, base: 334, h: 132, w: 48 },
    { x: 160, base: 340, h: 84, w: 32 },
    { x: 380, base: 330, h: 62, w: 24 },
    { x: 408, base: 332, h: 50, w: 20 },
  ];
  return (
    <g aria-hidden>
      {trees.map((t, i) => {
        const tiers = 5;
        return (
          <g key={i} className="rw-pine" opacity={0.82} style={{ transformOrigin: `${t.x}px ${t.base}px`, animationDelay: `${-i * 0.7}s` }}>
            <rect x={t.x - t.w * 0.06} y={t.base - t.h * 0.12} width={t.w * 0.12} height={t.h * 0.14} fill="#5A3E2A" />
            {Array.from({ length: tiers }, (_, k) => {
              const top = t.base - t.h + (k * t.h * 0.78) / tiers;
              const bot = top + t.h * 0.34;
              const half = (t.w / 2) * (0.45 + (k / (tiers - 1)) * 0.55);
              return (
                <g key={k}>
                  <path d={`M${t.x} ${top} L${t.x + half} ${bot} Q${t.x} ${bot + 6} ${t.x - half} ${bot} Z`} fill={mid} />
                  <path d={`M${t.x} ${top} L${t.x - half} ${bot} Q${t.x - half * 0.4} ${bot + 4} ${t.x} ${bot + 3} Z`} fill={light} opacity={0.7} />
                  <path d={`M${t.x} ${top + 2} L${t.x + half} ${bot} Q${t.x + half * 0.5} ${bot + 4} ${t.x + 2} ${bot + 3} Z`} fill={dark} opacity={0.55} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}
