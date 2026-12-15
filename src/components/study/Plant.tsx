"use client";

import { motion } from "framer-motion";

/** Planta que crece con el progreso (0–1) del bloque de enfoque. */
export function Plant({ growth, size = 96, resting }: { growth: number; size?: number; resting?: boolean }) {
  const g = Math.max(0, Math.min(1, growth));
  const stem = 8 + g * 52; // alto del tallo
  const top = 78 - stem;
  const leaves = [
    { at: 0.12, y: 70, side: -1 },
    { at: 0.3, y: 60, side: 1 },
    { at: 0.5, y: 50, side: -1 },
    { at: 0.7, y: 40, side: 1 },
  ];
  return (
    <svg viewBox="0 0 100 110" width={size} height={size * 1.1} aria-hidden>
      {/* tallo */}
      <motion.path d={`M50 78 C 50 ${78 - stem * 0.5}, ${50 + Math.sin(g * 3) * 4} ${top + 10}, 50 ${top}`} stroke="#6E9383" strokeWidth={3.2} fill="none" strokeLinecap="round" animate={{ d: `M50 78 C 50 ${78 - stem * 0.5}, ${50 + Math.sin(g * 3) * 4} ${top + 10}, 50 ${top}` }} transition={{ duration: 0.8 }} />
      {/* hojas */}
      {leaves.map((l, i) =>
        g >= l.at && l.y > top ? (
          <motion.path
            key={i}
            d={l.side < 0 ? `M50 ${l.y} C 40 ${l.y - 4}, 32 ${l.y - 12}, 30 ${l.y - 18} C 40 ${l.y - 16}, 48 ${l.y - 10}, 50 ${l.y}` : `M50 ${l.y} C 60 ${l.y - 4}, 68 ${l.y - 12}, 70 ${l.y - 18} C 60 ${l.y - 16}, 52 ${l.y - 10}, 50 ${l.y}`}
            fill={i % 2 ? "#8FB5A2" : "rgb(var(--accent))"}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ transformOrigin: `50px ${l.y}px` }}
            transition={{ type: "spring", stiffness: 160, damping: 12 }}
          />
        ) : null,
      )}
      {/* brote o flor */}
      {g >= 0.98 ? (
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `50px ${top}px` }} transition={{ type: "spring", stiffness: 140, damping: 10 }}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={50} cy={top - 7} rx={4.5} ry={7.5} fill="#E8B7AC" transform={`rotate(${a} 50 ${top})`} />
          ))}
          <circle cx={50} cy={top} r={4} fill="#F3D58A" />
        </motion.g>
      ) : (
        <ellipse cx={50} cy={top - 3} rx={4} ry={6} fill={resting ? "rgb(var(--lavender))" : "#9DBFAE"} />
      )}
      {/* maceta */}
      <path d="M33 78 H67 L63 102 Q62 106 58 106 H42 Q38 106 37 102 Z" fill="rgb(var(--terra))" />
      <rect x="30" y="74" width="40" height="8" rx="3" fill="#C99385" />
    </svg>
  );
}
