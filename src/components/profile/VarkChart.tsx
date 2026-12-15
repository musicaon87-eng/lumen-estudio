"use client";

import { motion } from "framer-motion";
import { VARK_INFO } from "@/lib/data/quiz";
import type { VarkStyle } from "@/lib/types";

const ORDER: VarkStyle[] = ["V", "A", "R", "K"];

/** Radar de 4 ejes (rombo) para el perfil VARK. */
export function VarkChart({ vark, size = 240 }: { vark: Record<VarkStyle, number>; size?: number }) {
  const max = Math.max(1, ...ORDER.map((k) => vark[k]));
  const c = size / 2;
  const R = size / 2 - 46;
  const angle = (i: number) => -Math.PI / 2 + (i * Math.PI) / 2;
  const pt = (i: number, r: number) => [c + r * Math.cos(angle(i)), c + r * Math.sin(angle(i))];
  const poly = ORDER.map((k, i) => pt(i, (vark[k] / max) * R).join(",")).join(" ");

  return (
    <svg viewBox={`-44 0 ${size + 88} ${size}`} className="mx-auto w-full" style={{ maxWidth: size + 88 }}>
      {[0.33, 0.66, 1].map((f) => (
        <polygon key={f} points={ORDER.map((_, i) => pt(i, R * f).join(",")).join(" ")} fill="none" stroke="rgb(var(--text))" strokeOpacity={0.1} />
      ))}
      {ORDER.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="rgb(var(--text))" strokeOpacity={0.1} />;
      })}
      <motion.polygon
        points={poly}
        fill="rgb(var(--accent))"
        fillOpacity={0.3}
        stroke="rgb(var(--accent-deep))"
        strokeWidth={2}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ transformOrigin: `${c}px ${c}px` }}
        transition={{ type: "spring", stiffness: 70, damping: 14 }}
      />
      {ORDER.map((k, i) => {
        const [x, y] = pt(i, R + 14);
        const anchor = i === 1 ? "start" : i === 3 ? "end" : "middle";
        return (
          <text key={k} x={x} y={i === 0 ? y - 2 : i === 2 ? y + 10 : y + 4} textAnchor={anchor} fontSize={12} fill={VARK_INFO[k].color === "rgb(var(--accent))" ? "rgb(var(--accent-deep))" : VARK_INFO[k].color} fontWeight={600}>
            {{ V: "Visual", A: "Auditivo", R: "Lectura", K: "Kinestésico" }[k]}
          </text>
        );
      })}
    </svg>
  );
}
