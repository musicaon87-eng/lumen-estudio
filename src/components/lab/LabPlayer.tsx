"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { FlaskConical, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C } from "@/lib/labs/svg";
import type { TopicLab, V } from "@/lib/labs/types";
import type { SceneColor } from "@/lib/types";

const PART_COLOR: Record<SceneColor, string> = { ...C };

/** Laboratorio interactivo: mueve los valores y la fórmula, el gráfico y el resultado cambian en vivo. */
export function LabPlayer({ lab }: { lab: TopicLab }) {
  const initial = () => Object.fromEntries(lab.vars.map((x) => [x.key, x.value])) as V;
  const [v, setV] = useState<V>(initial);
  const [t, setT] = useState(lab.animate ? 0 : 1);
  const [playing, setPlaying] = useState(false);
  const raf = useRef<number | null>(null);

  // Simulación animada
  useEffect(() => {
    if (!playing || !lab.animate) return;
    const start = performance.now() - t * lab.animate * 1000;
    const tick = (now: number) => {
      const nt = Math.min(1, (now - start) / (lab.animate! * 1000));
      setT(nt);
      if (nt < 1) raf.current = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const set = (k: string, val: number) => {
    setV((o) => ({ ...o, [k]: val }));
    if (lab.animate && !playing) setT(0);
  };

  const parts = lab.formula(v);
  const outputs = lab.outputs?.(v) ?? [];

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="min-w-0">
          <p className="eyebrow">Laboratorio · pruébalo tú</p>
          <p className="truncate font-serif text-lg leading-tight">{lab.title}</p>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
          <FlaskConical size={18} />
        </span>
      </div>

      {/* Escenario */}
      <div className="relative bg-ink">
        <svg viewBox="0 0 320 180" className="block w-full" role="img" aria-label={lab.title}>
          <defs>
            {(Object.keys(PART_COLOR) as SceneColor[]).map((c) => (
              <marker key={c} id={`lab-ar-${c}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 1 L10 5 L0 9 z" fill={PART_COLOR[c]} />
              </marker>
            ))}
            <filter id="soft-shadow-lab" x="-20%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="rgb(0,0,0)" floodOpacity="0.16" />
            </filter>
            <pattern id="lab-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" fill="none" stroke="rgb(var(--text) / 0.05)" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#lab-grid)" />
          {lab.render(v, t)}
        </svg>
        {lab.animate && (
          <div className="flex items-center justify-end gap-1.5 border-t border-line bg-surface px-3 py-2">
            <button
              onClick={() => {
                setPlaying(false);
                setT(0);
              }}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface"
              aria-label="Reiniciar simulación"
            >
              <RotateCcw size={15} />
            </button>
            <button
              onClick={() => {
                if (t >= 1) setT(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3.5 text-sm font-semibold text-[#1F1F1F]"
            >
              {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pausa" : t >= 1 ? "Repetir" : "Simular"}
            </button>
          </div>
        )}
      </div>

      {/* Fórmula con los valores sustituidos */}
      <div className="flex flex-wrap items-start justify-center gap-x-1.5 gap-y-2 border-y border-line bg-surface px-3 py-3">
        {parts.map((p, i) => (
          <span key={i} className="flex flex-col items-center">
            <motion.span
              key={p.s}
              initial={{ scale: 1.15, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              className="whitespace-pre font-serif text-[1.05rem] leading-tight sm:text-xl"
              style={{ color: p.c ? PART_COLOR[p.c] : "rgb(var(--text))", fontWeight: p.c ? 600 : 400 }}
            >
              {p.s}
            </motion.span>
            {p.label && (
              <span className="max-w-[7.5rem] text-center text-[0.62rem] font-medium leading-tight sm:text-[0.7rem]" style={{ color: p.c ? PART_COLOR[p.c] : "rgb(var(--text-dim))" }}>
                {p.label}
              </span>
            )}
          </span>
        ))}
      </div>

      {/* Controles */}
      <div className="space-y-4 px-5 py-4">
        {lab.vars.map((x) => (
          <div key={x.key}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className="text-parchment-dim">{x.label}</span>
              <span className="font-mono font-semibold text-accent-deep">
                {x.options ? x.options[v[x.key]] : `${v[x.key].toLocaleString("es", { maximumFractionDigits: 3 })}${x.unit ? ` ${x.unit}` : ""}`}
              </span>
            </div>
            {x.options && x.options.length <= 5 ? (
              <div className="flex flex-wrap gap-1.5">
                {x.options.map((o, i) => (
                  <button
                    key={o}
                    onClick={() => set(x.key, i)}
                    className={clsx("rounded-full border px-3 py-1.5 text-sm transition", v[x.key] === i ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}
                  >
                    {o}
                  </button>
                ))}
              </div>
            ) : (
              <input type="range" className="w-full" min={x.min} max={x.max} step={x.step} value={v[x.key]} onChange={(e) => set(x.key, Number(e.target.value))} aria-label={x.label} />
            )}
          </div>
        ))}
      </div>

      {outputs.length > 0 && (
        <div className="grid grid-cols-2 gap-2 px-5 pb-4 sm:grid-cols-3">
          {outputs.map((o) => (
            <div key={o.label} className="rounded-xl bg-ink px-3 py-2">
              <p className="text-[0.7rem] text-parchment-dim">{o.label}</p>
              <p className="font-mono text-base font-semibold" style={{ color: o.c ? PART_COLOR[o.c] : undefined }}>
                {o.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-start justify-between gap-3 border-t border-line px-5 py-3">
        {lab.insight ? <p className="text-sm leading-relaxed text-parchment/90">{lab.insight(v)}</p> : <p className="text-sm text-parchment-dim">{lab.hint}</p>}
        <button
          onClick={() => {
            setV(initial());
            setPlaying(false);
            setT(lab.animate ? 0 : 1);
          }}
          className="shrink-0 text-xs font-medium text-accent-deep"
        >
          Restablecer
        </button>
      </div>
    </div>
  );
}
