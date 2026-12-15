"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Slider, VisualFrame } from "./VisualFrame";

// f(x) = 0.5x² + 0.5 en [0, 3]; área exacta = [x³/6 + x/2]₀³ = 4.5 + 1.5 = 6
const f = (x: number) => 0.5 * x * x + 0.5;
const W = 320, H = 220;
const sx = (x: number) => 20 + (x / 3.4) * (W - 30);
const sy = (y: number) => H - 20 - (y / 5.5) * (H - 30);

export function AreaVisual() {
  const [n, setN] = useState(4);
  const dx = 3 / n;
  const rects = Array.from({ length: n }, (_, i) => {
    const x = i * dx;
    const hgt = f(x + dx / 2); // punto medio
    return { x, hgt };
  });
  const approx = rects.reduce((a, r) => a + r.hgt * dx, 0);
  const curve = Array.from({ length: 61 }, (_, i) => {
    const x = (i / 60) * 3.3;
    return `${i ? "L" : "M"} ${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}`;
  }).join(" ");

  return (
    <VisualFrame
      title="∫₀³ (x²/2 + ½) dx"
      controls={<Slider label="Número de rectángulos n" value={n} min={1} max={40} step={1} onChange={setN} />}
      caption={
        <div className="font-mono text-[0.8rem]">
          Aproximación: <span className="text-accent-deep">{approx.toFixed(4)}</span> · Área exacta: <span className="text-accent-deep">6.0000</span> · Error:{" "}
          {Math.abs(6 - approx).toFixed(4)}
          <p className="mt-1 font-sans text-parchment-dim">Más rectángulos → menor error. En el límite n → ∞, la suma es la integral.</p>
        </div>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <line x1={20} x2={W - 5} y1={sy(0)} y2={sy(0)} stroke="rgb(var(--text))" strokeOpacity={0.35} />
        <line x1={20} x2={20} y1={5} y2={sy(0)} stroke="rgb(var(--text))" strokeOpacity={0.35} />
        {rects.map((r, i) => (
          <motion.rect
            key={`${n}-${i}`}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: i * (0.4 / n) }}
            style={{ transformOrigin: `0px ${sy(0)}px` }}
            x={sx(r.x)}
            y={sy(r.hgt)}
            width={sx(r.x + dx) - sx(r.x)}
            height={sy(0) - sy(r.hgt)}
            fill="rgb(var(--accent))"
            fillOpacity={0.28}
            stroke="rgb(var(--accent-deep))"
            strokeOpacity={0.7}
            strokeWidth={n > 20 ? 0.4 : 1}
          />
        ))}
        <path d={curve} fill="none" stroke="rgb(var(--sky-deep))" strokeWidth={2.5} />
        {[0, 1, 2, 3].map((x) => (
          <text key={x} x={sx(x)} y={H - 5} fontSize={10} fill="rgb(var(--text-faint))" textAnchor="middle">
            {x}
          </text>
        ))}
      </svg>
    </VisualFrame>
  );
}
