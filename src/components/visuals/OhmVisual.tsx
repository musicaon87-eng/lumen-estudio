"use client";

import { useState } from "react";
import { Slider, VisualFrame } from "./VisualFrame";

const LOOP = "M 60 60 L 260 60 L 260 170 L 60 170 Z";

export function OhmVisual() {
  const [v, setV] = useState(9);
  const [r, setR] = useState(3);
  const i = v / r;
  // Velocidad visual de las cargas proporcional a la corriente.
  const dur = Math.max(0.6, 14 / Math.max(0.1, i));
  const dots = 10;

  return (
    <VisualFrame
      title="V = I · R"
      controls={
        <>
          <Slider label="Voltaje V" value={v} min={1} max={24} step={1} onChange={setV} display={`${v} V`} />
          <Slider label="Resistencia R" value={r} min={1} max={12} step={1} onChange={setR} display={`${r} Ω`} />
        </>
      }
      caption={
        <p>
          I = V / R = {v} / {r} = <span className="font-mono text-accent-deep">{i.toFixed(2)} A</span>. Duplica V: las cargas van al doble de rápido. Duplica R: van a la mitad.
        </p>
      }
    >
      <svg viewBox="0 0 320 220" className="w-full">
        <path id="ohm-loop" d={LOOP} fill="none" stroke="rgb(var(--accent-deep))" strokeOpacity={0.5} strokeWidth={3} />
        {/* batería */}
        <rect x={40} y={95} width={40} height={40} fill="rgb(var(--ink))" />
        <line x1={46} x2={74} y1={108} y2={108} stroke="rgb(var(--text))" strokeWidth={3} />
        <line x1={52} x2={68} y1={120} y2={120} stroke="rgb(var(--text))" strokeWidth={3} />
        <text x={20} y={118} fill="rgb(var(--accent-deep))" fontSize={12} textAnchor="middle">{v}V</text>
        {/* resistencia en zigzag */}
        <rect x={130} y={50} width={60} height={20} fill="rgb(var(--ink))" />
        <path d="M 128 60 l 6 -8 l 8 16 l 8 -16 l 8 16 l 8 -16 l 8 16 l 8 -16 l 6 8" fill="none" stroke="rgb(var(--terra-deep))" strokeWidth={2.5} />
        <text x={160} y={40} fill="rgb(var(--terra-deep))" fontSize={12} textAnchor="middle">{r} Ω</text>
        {/* amperímetro */}
        <circle cx={260} cy={115} r={18} fill="rgb(var(--ink))" stroke="rgb(var(--sky-deep))" strokeWidth={2} />
        <text x={260} y={119} fill="rgb(var(--sky-deep))" fontSize={11} textAnchor="middle">A</text>
        <text x={290} y={119} fill="rgb(var(--sky-deep))" fontSize={11}>{i.toFixed(1)}</text>
        {/* cargas en movimiento */}
        {Array.from({ length: dots }, (_, k) => (
          <circle key={`${dur}-${k}`} r={3.5} fill="rgb(var(--text))">
            <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${-(k * dur) / dots}s`}>
              <mpath href="#ohm-loop" />
            </animateMotion>
          </circle>
        ))}
      </svg>
    </VisualFrame>
  );
}
