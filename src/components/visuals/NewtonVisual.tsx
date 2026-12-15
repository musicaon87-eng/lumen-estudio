"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Slider, VisualFrame } from "./VisualFrame";

export function NewtonVisual() {
  const [F, setF] = useState(40);
  const [m, setM] = useState(10);
  const [run, setRun] = useState(0);
  const a = F / m;
  const size = 30 + m * 2.2;
  // distancia recorrida en 1.5 s (escala visual)
  const dist = Math.min(190, 0.5 * a * 1.5 * 1.5 * 12);

  return (
    <VisualFrame
      title="ΣF = m · a"
      controls={
        <>
          <Slider label="Fuerza F" value={F} min={0} max={100} step={5} onChange={setF} display={`${F} N`} />
          <Slider label="Masa m" value={m} min={2} max={25} step={1} onChange={setM} display={`${m} kg`} />
          <button className="text-sm font-semibold text-accent-deep underline-offset-4 hover:underline" onClick={() => setRun((r) => r + 1)}>
            ▶ Empujar el bloque
          </button>
        </>
      }
      caption={
        <p>
          a = F / m = {F} / {m} = <span className="font-mono text-accent-deep">{a.toFixed(2)} m/s²</span>. Más masa = más inercia = menos aceleración con la misma fuerza.
        </p>
      }
    >
      <svg viewBox="0 0 320 170" className="w-full">
        <line x1={0} x2={320} y1={140} y2={140} stroke="rgb(var(--text))" strokeOpacity={0.35} />
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={i * 20} x2={i * 20 - 8} y1={140} y2={150} stroke="rgb(var(--text))" strokeOpacity={0.15} />
        ))}
        <motion.g key={run} initial={{ x: 0 }} animate={{ x: run ? dist : 0 }} transition={{ duration: 1.5, ease: [0.5, 0, 1, 1] }}>
          <rect x={60} y={140 - size} width={size} height={size} rx={4} fill="rgb(var(--sky))" stroke="rgb(var(--sky-deep))" />
          <text x={60 + size / 2} y={140 - size / 2 + 4} fill="rgb(var(--text))" fontSize={11} textAnchor="middle">
            {m} kg
          </text>
          {/* flecha de fuerza */}
          {F > 0 && (
            <g>
              <line x1={60 - 8 - F * 0.45} x2={52} y1={140 - size / 2} y2={140 - size / 2} stroke="rgb(var(--terra-deep))" strokeWidth={4} />
              <path d={`M 58 ${140 - size / 2} l -9 -7 v 14 z`} fill="rgb(var(--terra-deep))" />
              <text x={60 - 8 - F * 0.45} y={140 - size / 2 - 8} fill="rgb(var(--terra-deep))" fontSize={11}>
                F
              </text>
            </g>
          )}
          {/* flecha de aceleración */}
          {a > 0 && (
            <g>
              <line x1={60 + size / 2} x2={60 + size / 2 + a * 9} y1={140 - size - 12} y2={140 - size - 12} stroke="rgb(var(--accent-deep))" strokeWidth={3} />
              <path d={`M ${60 + size / 2 + a * 9 + 6} ${140 - size - 12} l -8 -6 v 12 z`} fill="rgb(var(--accent-deep))" />
              <text x={60 + size / 2} y={140 - size - 20} fill="rgb(var(--accent-deep))" fontSize={11}>
                a
              </text>
            </g>
          )}
        </motion.g>
      </svg>
    </VisualFrame>
  );
}
