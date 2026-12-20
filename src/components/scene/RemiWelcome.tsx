"use client";

import { useId } from "react";
import { useApp } from "@/lib/store";
import type { SceneName } from "@/lib/types";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Colores de cielo y pasto por escena (los mismos del árbol de Exámenes). */
const PAL: Record<SceneName, { sky: [string, string, string]; far: string; ground: [string, string]; flowers: string[] }> = {
  amanecer: { sky: ["#8E90C8", "#F0B4A6", "#FBE0C6"], far: "#B7A3C6", ground: ["#93B27A", "#5E8A5A"], flowers: ["#F2A6A0", "#FFE08A", "#E7C3F0", "#FFFFFF"] },
  mediodia: { sky: ["#4C84C6", "#9DC3E8", "#E8F0F2"], far: "#B9C7DB", ground: ["#93BE72", "#5C8A4C"], flowers: ["#F28B8B", "#FFE07A", "#FFFFFF", "#C9A6F0"] },
  atardecer: { sky: ["#5C5898", "#E58C78", "#F9C88E"], far: "#B67C88", ground: ["#9E9C60", "#6A6844"], flowers: ["#F28B6A", "#FFD27A", "#F0B6C6", "#FFF0D0"] },
  noche: { sky: ["#0C1234", "#222C66", "#3A3F7C"], far: "#232A5A", ground: ["#24384A", "#16222E"], flowers: ["#9AA6E6", "#E8D98A", "#C6B6F0", "#DDE2FF"] },
};

const W = 624;
const H = 432;
/** Remi acostado (public/remi/remi-acostado.svg, viewBox -90 92 305 290), a la sombra, a la derecha del tronco. */
const REMI = { x: 372, y: 290, w: 140, h: 133 };
/** Dónde queda su nariz en la escena: ahí se posa la mariposa. */
const NOSE = { x: REMI.x + 0.377 * REMI.w, y: REMI.y + 0.44 * REMI.h - 5 };

/**
 * Portada de Lumen: el árbol del mirador y, a su sombra, Remi acostado jugando con una mariposa
 * que revolotea y de vez en cuando se le posa en la nariz.
 */
export function RemiWelcome({ className }: { className?: string }) {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const p = PAL[scene];
  const id = useId().replace(/:/g, "");
  const night = scene === "noche";
  const flowers = [
    [60, 404], [96, 418], [140, 398], [196, 420], [250, 412], [520, 418], [566, 402], [596, 420], [470, 424], [30, 424],
  ];
  return (
    <svg viewBox={`0 -40 ${W} ${H + 40}`} className={className} role="img" aria-label="Remi, el castor de Lumen, acostado a la sombra del árbol jugando con una mariposa">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="0.6" stopColor={p.sky[1]} />
          <stop offset="1" stopColor={p.sky[2]} />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ground[0]} />
          <stop offset="1" stopColor={p.ground[1]} />
        </linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <clipPath id={`${id}-card`}>
          <rect y={-40} width={W} height={H + 40} rx={28} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id}-card)`}>
        {/* cielo, cerros lejanos y pasto */}
        <rect y={-40} width={W} height={H + 40} fill={`url(#${id}-sky)`} />
        {night && [[80, 50], [180, 90], [540, 60], [600, 130], [40, 150], [470, 30]].map(([x, y], i) => <circle key={i} className="rw-twinkle" cx={x} cy={y} r={1.6} fill="#E6EAFF" style={{ animationDelay: `${i * 0.7}s` }} />)}
        <path d="M0 330 C90 300 170 318 250 306 C340 292 420 312 500 300 C560 292 600 304 624 300 L624 432 L0 432 Z" fill={p.far} opacity={0.7} />
        <path d="M0 384 C120 368 220 378 320 372 C430 366 520 376 624 368 L624 432 L0 432 Z" fill={`url(#${id}-ground)`} />

        {/* sombra del árbol sobre el pasto */}
        <ellipse cx={350} cy={408} rx={250} ry={30} fill="#1F3A1C" opacity={night ? 0.5 : 0.42} filter={`url(#${id}-blur)`} />
        <ellipse cx={400} cy={414} rx={150} ry={16} fill="#1F3A1C" opacity={night ? 0.35 : 0.28} filter={`url(#${id}-blur)`} />

        {/* el árbol del mirador: tronco quieto y copa meciéndose */}
        <image href={`${BASE}/escena/arbol-${scene}-tronco.webp`} x={0} y={0} width={W} height={H} />

        {/* Remi acostado a la sombra, respirando tranquilo */}
        <ellipse cx={REMI.x + 70} cy={REMI.y + REMI.h - 6} rx={62} ry={7} fill="#1F3A1C" opacity={0.25} />
        <g className="rw-breathe" style={{ transformOrigin: `${REMI.x + 70}px ${REMI.y + REMI.h}px`, filter: night ? "brightness(0.62) saturate(0.8)" : scene === "atardecer" ? "brightness(0.95) sepia(0.15)" : "brightness(0.96)" }}>
          <image href={`${BASE}/remi/remi-acostado.svg`} x={REMI.x} y={REMI.y} width={REMI.w} height={REMI.h} />
        </g>

        <g className="sc-sway" style={{ transformOrigin: "312px 250px" }}>
          <image href={`${BASE}/escena/arbol-${scene}-copa.webp`} x={0} y={0} width={W} height={H} />
        </g>

        {/* flores del pasto */}
        {flowers.map(([x, y], i) => (
          <g key={i} className="rw-flower" style={{ transformOrigin: `${x}px ${y + 6}px`, animationDelay: `${-i * 0.4}s` }}>
            <circle cx={x} cy={y} r={3} fill={p.flowers[i % p.flowers.length]} />
            <circle cx={x} cy={y} r={1.1} fill="#F7D26A" />
          </g>
        ))}

        {/* la mariposa: revolotea alrededor de Remi y se le posa en la nariz */}
        <g transform={`translate(${NOSE.x} ${NOSE.y})`}>
          <g className="rw-bfly-path">
            <g transform="scale(2.1)">
              <g className="rw-bfly-flap">
                <ellipse cx={-3.2} cy={-1.6} rx={3.4} ry={2.5} fill="#F59BC0" />
                <ellipse cx={3.2} cy={-1.6} rx={3.4} ry={2.5} fill="#F59BC0" />
                <ellipse cx={-2.4} cy={1.7} rx={2.2} ry={1.7} fill="#F7C65E" />
                <ellipse cx={2.4} cy={1.7} rx={2.2} ry={1.7} fill="#F7C65E" />
              </g>
              <rect x={-0.55} y={-3} width={1.1} height={6} rx={0.55} fill="#5B3A2E" />
            </g>
          </g>
        </g>

        {/* hojas que caen despacio */}
        {[[200, 0], [430, 3.5], [300, 7]].map(([x, d], i) => (
          <path key={i} className="rw-leaf" d={`M${x} 200 q5 -6 10 0 q-5 6 -10 0Z`} fill={night ? "#4E7078" : "#8CBE6A"} style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
    </svg>
  );
}
