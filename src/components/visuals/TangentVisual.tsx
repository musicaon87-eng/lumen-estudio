"use client";

import { useState } from "react";
import { Slider, VisualFrame } from "./VisualFrame";

// f(x) = 0.25x² en un sistema de coordenadas [-4, 4] × [-1, 5]
const f = (x: number) => 0.25 * x * x;
const W = 320, H = 220;
const sx = (x: number) => ((x + 4) / 8) * W;
const sy = (y: number) => H - ((y + 1) / 6) * H;

export function TangentVisual() {
  const [x0, setX0] = useState(1.5);
  const [hStep, setH] = useState(2);
  const x1 = x0 + hStep;
  const secant = (f(x1) - f(x0)) / hStep;
  const tangent = 0.5 * x0;

  const curve = Array.from({ length: 81 }, (_, i) => {
    const x = -4 + i * 0.1;
    return `${i ? "L" : "M"} ${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}`;
  }).join(" ");

  const line = (m: number) => {
    const xa = -4, xb = 4;
    return { x1: sx(xa), y1: sy(f(x0) + m * (xa - x0)), x2: sx(xb), y2: sy(f(x0) + m * (xb - x0)) };
  };
  const sec = line(secant);
  const tan = line(tangent);

  return (
    <VisualFrame
      title="f(x) = x²/4"
      controls={
        <>
          <Slider label="Punto x" value={x0} min={-3} max={3} step={0.1} onChange={setX0} display={x0.toFixed(1)} />
          <Slider label="Distancia h (acércala a 0)" value={hStep} min={0.05} max={2.5} step={0.05} onChange={setH} display={hStep.toFixed(2)} />
        </>
      }
      caption={
        <div className="grid grid-cols-2 gap-3 font-mono text-[0.8rem]">
          <span>
            <span className="text-lavender-deep">secante</span> = {secant.toFixed(3)}
          </span>
          <span>
            <span className="text-accent-deep">tangente</span> f′(x) = {tangent.toFixed(3)}
          </span>
          <span className="col-span-2 font-sans text-parchment-dim">
            Cuando h → 0 la pendiente de la secante se acerca a la de la tangente. Esa es la definición de derivada.
          </span>
        </div>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <defs>
          <clipPath id="tv-clip">
            <rect width={W} height={H} />
          </clipPath>
        </defs>
        {/* cuadrícula */}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={sx(-4 + i)} x2={sx(-4 + i)} y1={0} y2={H} stroke="rgb(var(--text))" strokeOpacity={0.05} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} y1={sy(-1 + i)} y2={sy(-1 + i)} x1={0} x2={W} stroke="rgb(var(--text))" strokeOpacity={0.05} />
        ))}
        <line x1={0} x2={W} y1={sy(0)} y2={sy(0)} stroke="rgb(var(--text))" strokeOpacity={0.3} />
        <line y1={0} y2={H} x1={sx(0)} x2={sx(0)} stroke="rgb(var(--text))" strokeOpacity={0.3} />
        <g clipPath="url(#tv-clip)">
          <path d={curve} fill="none" stroke="rgb(var(--sky-deep))" strokeWidth={2.5} />
          <line {...sec} stroke="rgb(var(--lavender-deep))" strokeWidth={1.5} strokeDasharray="5 4" />
          <line {...tan} stroke="rgb(var(--accent-deep))" strokeWidth={2} />
          {/* triángulo Δx Δy */}
          <path d={`M ${sx(x0)} ${sy(f(x0))} L ${sx(x1)} ${sy(f(x0))} L ${sx(x1)} ${sy(f(x1))}`} fill="rgb(var(--lavender-deep))" fillOpacity={0.12} stroke="rgb(var(--lavender-deep))" strokeOpacity={0.5} />
          <text x={(sx(x0) + sx(x1)) / 2} y={sy(f(x0)) + 13} fill="rgb(var(--lavender-deep))" fontSize={10} textAnchor="middle">h</text>
          <text x={sx(x1) + 4} y={(sy(f(x0)) + sy(f(x1))) / 2} fill="rgb(var(--lavender-deep))" fontSize={10}>Δy</text>
        </g>
        <circle cx={sx(x0)} cy={sy(f(x0))} r={5} fill="rgb(var(--accent-deep))" />
        <circle cx={sx(x1)} cy={sy(f(x1))} r={4} fill="rgb(var(--lavender-deep))" />
      </svg>
    </VisualFrame>
  );
}
