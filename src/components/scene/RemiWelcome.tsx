"use client";

import { useId } from "react";
import { SCENE_H, SCENE_W, sceneLayer, sceneSrc } from "@/lib/scene";
import { useApp } from "@/lib/store";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Franja panorámica de la portada (unidades del dibujo). */
const W = 1000;
const H = 400;
/** El árbol del mirador visto de cerca (lienzo 624×432): tronco a la derecha, solo asoman las hojas de abajo de la copa. */
const TREE = { s: 2, x: 920 - 320 * 2, y: 392 - 422 * 2 };
/** Remi dormido al pie del tronco (public/remi/remi-acostado.svg, viewBox -108 125 318 260). */
const REMI = { x: 688, y: 240, w: 178, h: 146 };

/**
 * Portada de Lumen: el paisaje de la app de fondo, «Lumen» en grande a la derecha,
 * el árbol de cerca y Remi durmiendo a su pie mientras una mariposa le revolotea alrededor.
 */
export function RemiWelcome({ className }: { className?: string }) {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const night = scene === "noche";
  const L = sceneLayer(scene, 0);
  const id = useId().replace(/:/g, "");
  const layer = (kind: "nubes" | "pasto") => {
    const b = L[kind];
    return b ? <image href={sceneSrc(scene, 0, kind)} x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} preserveAspectRatio="none" /> : null;
  };
  const tint = night ? "brightness(0.6) saturate(0.8)" : scene === "atardecer" ? "brightness(0.95) sepia(0.15)" : undefined;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Lumen: Remi, el castor, duerme al pie del árbol mientras una mariposa vuela a su alrededor">
      <defs>
        <filter id={`${id}-soft`} x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${id}-word`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={night ? 0.95 : 0.98} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={night ? 0.7 : 0.82} />
        </linearGradient>
      </defs>

      {/* el mismo paisaje de arriba de la app (sin árbol), recortado en franja */}
      <svg x={0} y={0} width={W} height={H} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMidYMax slice">
        <image href={sceneSrc(scene, 0)} width={SCENE_W} height={SCENE_H} preserveAspectRatio="none" />
        <g className="sc-clouds">{layer("nubes")}</g>
        {layer("pasto")}
      </svg>

      {/* «Lumen» grande, al fondo, ocupando la derecha */}
      <text x={845} y={232} textAnchor="end" className="font-serif" fontSize={150} fontWeight={600} letterSpacing={-3} fill="#1B2440" opacity={0.18} filter={`url(#${id}-soft)`}>
        Lumen
      </text>
      <text x={840} y={226} textAnchor="end" className="font-serif" fontSize={150} fontWeight={600} letterSpacing={-3} fill={`url(#${id}-word)`}>
        Lumen
      </text>

      {/* sombra del árbol en el pasto */}
      <ellipse cx={800} cy={394} rx={230} ry={20} fill="#1F3A1C" opacity={night ? 0.5 : 0.38} filter={`url(#${id}-soft)`} />

      {/* el árbol de cerca: tronco quieto, hojas de arriba meciéndose */}
      <image href={`${BASE}/escena/arbol-${scene}-tronco.webp`} x={TREE.x} y={TREE.y} width={624 * TREE.s} height={432 * TREE.s} />
      <g className="sc-sway" style={{ transformOrigin: `${TREE.x + 312 * TREE.s}px ${TREE.y + 250 * TREE.s}px` }}>
        <image href={`${BASE}/escena/arbol-${scene}-copa.webp`} x={TREE.x} y={TREE.y} width={624 * TREE.s} height={432 * TREE.s} />
      </g>

      {/* Remi dormido al pie del tronco */}
      <ellipse cx={REMI.x + 92} cy={REMI.y + REMI.h - 6} rx={78} ry={8} fill="#1F3A1C" opacity={0.28} />
      <g style={tint ? { filter: tint } : undefined}>
        <g className="rw-breathe" style={{ transformOrigin: `${REMI.x + 90}px ${REMI.y + REMI.h}px` }}>
          <image href={`${BASE}/remi/remi-acostado.svg`} x={REMI.x} y={REMI.y} width={REMI.w} height={REMI.h} />
        </g>
      </g>
      {/* zetas de sueño */}
      {[0, 1.3, 2.6].map((d, i) => (
        <text key={i} className="rw-zz font-serif" x={REMI.x + 44} y={REMI.y + 26} fontSize={16 + i * 3} fontWeight={700} fill={night ? "#E6EAFF" : "#FFFFFF"} style={{ animationDelay: `${d}s` }}>
          z
        </text>
      ))}

      {/* la mariposa vuela alrededor de Remi */}
      <g transform={`translate(${REMI.x + 80} ${REMI.y + 40})`}>
        <g className="rw-bfly-orbit">
          <g transform="scale(2.4)">
            <g className="remi-bfly-flap">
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
      {[[620, 0], [930, 3.2], [760, 6.4]].map(([x, d], i) => (
        <path key={i} className="rw-leaf" d={`M${x} 70 q6 -7 12 0 q-6 7 -12 0Z`} fill={night ? "#4E7078" : "#8CBE6A"} style={{ animationDelay: `${d}s` }} />
      ))}
    </svg>
  );
}
