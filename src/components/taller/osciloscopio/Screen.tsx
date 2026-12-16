"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Pantalla de osciloscopio: 10 × 8 divisiones, 40 unidades por división. */
export const DIV = 40;
export const W = DIV * 10;
export const H = DIV * 8;

export const CH_COLORS = { ch1: "#F4D35E", ch2: "#5CC8E8" } as const;

export interface Trace {
  d: string;
  color: string;
  /** Trazos «viejos» (persistencia) se dibujan más tenues. */
  opacity?: number;
  /** Banda rellena (cuando la señal es demasiado rápida para la escala). */
  band?: boolean;
}

/** Fondo verde-negro con la cuadrícula y las subdivisiones del eje central. */
export function Graticule() {
  const lines: ReactNode[] = [];
  for (let i = 1; i < 10; i++) lines.push(<line key={`v${i}`} x1={i * DIV} y1={0} x2={i * DIV} y2={H} stroke="#2F4A44" strokeWidth={i === 5 ? 1.2 : 0.7} />);
  for (let j = 1; j < 8; j++) lines.push(<line key={`h${j}`} x1={0} y1={j * DIV} x2={W} y2={j * DIV} stroke="#2F4A44" strokeWidth={j === 4 ? 1.2 : 0.7} />);
  for (let k = 1; k < 50; k++) {
    if (k % 5 === 0) continue;
    lines.push(<line key={`tx${k}`} x1={k * 8} y1={H / 2 - 3} x2={k * 8} y2={H / 2 + 3} stroke="#3C5C55" strokeWidth={0.7} />);
  }
  for (let k = 1; k < 40; k++) {
    if (k % 5 === 0) continue;
    lines.push(<line key={`ty${k}`} x1={W / 2 - 3} y1={k * 8} x2={W / 2 + 3} y2={k * 8} stroke="#3C5C55" strokeWidth={0.7} />);
  }
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="url(#osc-bg)" />
      {lines}
      <rect x={0.5} y={0.5} width={W - 1} height={H - 1} fill="none" stroke="#3C5C55" />
    </g>
  );
}

export function ScreenDefs() {
  return (
    <defs>
      <radialGradient id="osc-bg" cx="50%" cy="45%" r="75%">
        <stop offset="0%" stopColor="#13201D" />
        <stop offset="100%" stopColor="#0A1210" />
      </radialGradient>
      <filter id="osc-glow" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

/** Pantalla completa con trazos y una capa opcional de anotaciones (cursores, marcas). */
export function Screen({ traces, children, label, className }: { traces: Trace[]; children?: ReactNode; label?: string; className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className ?? "block h-auto w-full"} role="img" aria-label={label ?? "Pantalla del osciloscopio"}>
      <ScreenDefs />
      <Graticule />
      <g filter="url(#osc-glow)">
        {traces.map((t, i) =>
          t.band ? (
            <path key={i} d={t.d} fill={t.color} fillOpacity={0.45 * (t.opacity ?? 1)} stroke={t.color} strokeOpacity={0.6 * (t.opacity ?? 1)} strokeWidth={1} />
          ) : (
            <path key={i} d={t.d} fill="none" stroke={t.color} strokeOpacity={t.opacity ?? 1} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          ),
        )}
      </g>
      {children}
    </svg>
  );
}

/**
 * Convierte una función v(x) (x en divisiones 0–10, v en divisiones desde el centro, positivo hacia arriba)
 * en un trazo SVG. Recorta lo que sale de la pantalla.
 */
export function tracePath(fn: (xDiv: number) => number, samples = 500): string {
  let d = "";
  for (let i = 0; i <= samples; i++) {
    const x = (i / samples) * 10;
    const yDiv = Math.max(-4.4, Math.min(4.4, fn(x)));
    const px = x * DIV;
    const py = H / 2 - yDiv * DIV;
    d += `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
  }
  return d;
}

/** Banda entre dos niveles (en divisiones) cuando la onda es demasiado rápida para la escala. */
export function bandPath(top: number, bottom: number): string {
  const y1 = H / 2 - Math.max(-4.4, Math.min(4.4, top)) * DIV;
  const y2 = H / 2 - Math.max(-4.4, Math.min(4.4, bottom)) * DIV;
  return `M0 ${y1} L${W} ${y1} L${W} ${y2} L0 ${y2} Z`;
}

/** Tiempo de animación en segundos, solo mientras el elemento está a la vista. */
export function useAnimTime(enabled = true) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!enabled || !visible) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const start = performance.now() - t * 1000;
    const loop = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, visible]);
  return { ref, t };
}
