"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import {
  Check,
  Eye,
  FlaskConical,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Target,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { playChime } from "@/components/Celebrate";
import { C } from "@/lib/labs/svg";
import type { LabMarker, TopicLab, V } from "@/lib/labs/types";
import type { SceneColor } from "@/lib/types";

const PART_COLOR: Record<SceneColor, string> = { ...C };

/** Separa los marcadores que quedarían encimados (p. ej. dos vectores que apuntan al mismo lugar). */
const spread = (ms: LabMarker[]) => {
  const out: LabMarker[] = [];
  for (const m of ms) {
    let { x, y } = m;
    for (
      let k = 0;
      k < 6 && out.some((o) => Math.hypot(o.x - x, o.y - y) < 16);
      k++
    ) {
      y = y + 16 > 172 ? y - 16 * (k + 1) : y + 16;
      if (y < 8) {
        y = 8;
        x = Math.min(312, x + 16);
      }
    }
    out.push({ ...m, x, y });
  }
  return out;
};

/** Laboratorio interactivo: mueve los valores y la fórmula, el gráfico y el resultado cambian en vivo. */
export function LabPlayer({ lab }: { lab: TopicLab }) {
  const initial = () =>
    Object.fromEntries(lab.vars.map((x) => [x.key, x.value])) as V;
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
  const [looking, setLooking] = useState(false);
  const markers = looking && lab.look ? spread(lab.look(v, t)) : [];
  const challenges = lab.challenges ?? [];
  const met = challenges.map((ch) => {
    try {
      return ch.check(v);
    } catch {
      return false;
    }
  });
  // Celebra solo cuando un reto pasa de no cumplido a cumplido.
  const prevMet = useRef<boolean[]>(met);
  const [burst, setBurst] = useState<number | null>(null);
  useEffect(() => {
    const newly = met.findIndex((m, i) => m && !prevMet.current[i]);
    prevMet.current = met;
    if (newly >= 0) {
      setBurst(newly);
      playChime("success");
      const id = setTimeout(() => setBurst(null), 1400);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [met.join()]);
  const keyLine = lab.key?.(v) ?? lab.insight?.(v);
  const colorOf = (c?: SceneColor) => (c ? PART_COLOR[c] : undefined);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="min-w-0">
          <p className="eyebrow">Laboratorio · pruébalo tú</p>
          <p className="truncate font-serif text-lg leading-tight">
            {lab.title}
          </p>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
          <FlaskConical size={18} />
        </span>
      </div>

      {/* Escenario */}
      <div className="relative bg-ink">
        <svg
          viewBox="0 0 320 180"
          className="block w-full"
          role="img"
          aria-label={lab.title}
        >
          <defs>
            {(Object.keys(PART_COLOR) as SceneColor[]).map((c) => (
              <marker
                key={c}
                id={`lab-ar-${c}`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M0 1 L10 5 L0 9 z" fill={PART_COLOR[c]} />
              </marker>
            ))}
            <filter
              id="soft-shadow-lab"
              x="-20%"
              y="-20%"
              width="140%"
              height="160%"
            >
              <feDropShadow
                dx="0"
                dy="1.6"
                stdDeviation="1.6"
                floodColor="rgb(0,0,0)"
                floodOpacity="0.16"
              />
            </filter>
            <pattern
              id="lab-grid"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M16 0H0V16"
                fill="none"
                stroke="rgb(var(--text) / 0.05)"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#lab-grid)" />
          {lab.render(v, t)}
          {markers.map((m, i) => (
            <g key={i} className="lab-marker" pointerEvents="none">
              <circle
                cx={m.x}
                cy={m.y}
                r={7.5}
                fill={PART_COLOR[m.c ?? "text"]}
                stroke={C.surface}
                strokeWidth={1.6}
              />
              <text
                x={m.x}
                y={m.y + 3.4}
                textAnchor="middle"
                fontSize={10}
                fontWeight={700}
                fill={C.surface}
                fontFamily="ui-sans-serif, system-ui"
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        {(lab.animate || lab.look) && (
          <div className="flex items-center justify-end gap-1.5 border-t border-line bg-surface px-3 py-2">
            {lab.look && (
              <button
                onClick={() => setLooking((o) => !o)}
                aria-pressed={looking}
                className={clsx(
                  "mr-auto inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm font-semibold transition",
                  looking
                    ? "border-lavender-deep bg-lavender-soft text-lavender-deep"
                    : "border-line text-parchment",
                )}
              >
                <Eye size={15} /> ¿Qué estoy viendo?
              </button>
            )}
            {lab.animate && (
              <>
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
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3.5 text-sm font-semibold text-on-accent"
                >
                  {playing ? <Pause size={15} /> : <Play size={15} />}{" "}
                  {playing ? "Pausa" : t >= 1 ? "Repetir" : "Simular"}
                </button>
              </>
            )}
          </div>
        )}
        {markers.length > 0 && (
          <ol
            className="space-y-1 border-t border-line bg-surface px-4 py-2.5 text-[0.8rem] leading-snug"
            aria-label="Qué muestra el gráfico"
          >
            {markers.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  className="mt-px grid h-[1.1rem] w-[1.1rem] shrink-0 place-items-center rounded-full text-[0.65rem] font-bold"
                  style={{
                    background: PART_COLOR[m.c ?? "text"],
                    color: "rgb(var(--surface))",
                  }}
                >
                  {i + 1}
                </span>
                <span className="text-parchment">{m.text}</span>
              </li>
            ))}
          </ol>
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
              style={{
                color: p.c ? PART_COLOR[p.c] : "rgb(var(--text))",
                fontWeight: p.c ? 600 : 400,
              }}
            >
              {p.s}
            </motion.span>
            {p.label && (
              <span
                className="max-w-[7.5rem] text-center text-[0.62rem] font-medium leading-tight sm:text-[0.7rem]"
                style={{
                  color: p.c ? PART_COLOR[p.c] : "rgb(var(--text-dim))",
                }}
              >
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
              <span className="inline-flex items-center gap-1.5 text-parchment-dim">
                {x.c && (
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: colorOf(x.c) }}
                    aria-hidden
                  />
                )}
                <span
                  style={{ color: colorOf(x.c) }}
                  className={clsx(x.c && "font-medium")}
                >
                  {x.label}
                </span>
              </span>
              <span
                className="font-mono text-base font-semibold"
                style={{ color: colorOf(x.c) ?? "rgb(var(--accent-deep))" }}
              >
                {x.options
                  ? x.options[v[x.key]]
                  : `${v[x.key].toLocaleString("es", { maximumFractionDigits: 3 })}${x.unit ? ` ${x.unit}` : ""}`}
              </span>
            </div>
            {x.options && x.options.length <= 5 ? (
              <div className="flex flex-wrap gap-1.5">
                {x.options.map((o, i) => (
                  <button
                    key={o}
                    onClick={() => set(x.key, i)}
                    aria-pressed={v[x.key] === i}
                    className={clsx(
                      "rounded-full border px-3 py-1.5 text-sm transition",
                      v[x.key] === i
                        ? x.c
                          ? "font-semibold"
                          : "border-accent bg-accent-soft text-accent-deep"
                        : "border-line text-parchment-dim",
                    )}
                    style={
                      v[x.key] === i && x.c
                        ? {
                            borderColor: colorOf(x.c),
                            color: colorOf(x.c),
                            background: "rgb(var(--surface))",
                            boxShadow: `inset 0 0 0 1px ${colorOf(x.c)}`,
                          }
                        : undefined
                    }
                  >
                    {o}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="range"
                className="w-full"
                style={x.c ? { accentColor: colorOf(x.c) } : undefined}
                min={x.min}
                max={x.max}
                step={x.step}
                value={v[x.key]}
                onChange={(e) => set(x.key, Number(e.target.value))}
                aria-label={x.label}
              />
            )}
          </div>
        ))}
      </div>

      {outputs.length > 0 && (
        <div className="grid grid-cols-2 gap-2 px-5 pb-4 sm:grid-cols-3">
          {outputs.map((o) => (
            <div key={o.label} className="rounded-xl bg-ink px-3 py-2">
              <p className="text-[0.7rem] text-parchment-dim">{o.label}</p>
              <p
                className="font-mono text-base font-semibold"
                style={{ color: o.c ? PART_COLOR[o.c] : undefined }}
              >
                {o.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {challenges.length > 0 && (
        <div className="border-t border-line px-5 py-3">
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-parchment-dim">
            <Target size={13} /> Retos · {met.filter(Boolean).length}/
            {challenges.length}
          </p>
          <ul className="space-y-2">
            {challenges.map((ch, i) => (
              <motion.li
                key={i}
                animate={burst === i ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ duration: 0.5 }}
                data-met={met[i] ? "1" : "0"}
                className={clsx(
                  "lab-challenge relative rounded-xl border px-3 py-2 text-sm",
                  met[i] ? "border-accent bg-accent-soft/60" : "border-line",
                )}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={clsx(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                      met[i]
                        ? "border-accent-deep bg-accent-deep text-surface"
                        : "border-line",
                    )}
                  >
                    {met[i] && <Check size={13} strokeWidth={3} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={clsx(
                        "leading-snug",
                        met[i]
                          ? "font-medium text-accent-deep"
                          : "text-parchment",
                      )}
                    >
                      {ch.text}
                      {met[i] && burst === i && (
                        <span className="ml-1">¡Lo lograste! 🎉</span>
                      )}
                    </p>
                    {!met[i] && (ch.hint || ch.solution) && (
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-parchment-dim">
                        {ch.hint && <span>Pista: {ch.hint}</span>}
                        {ch.solution && (
                          <button
                            className="lab-solve font-semibold text-accent-deep underline-offset-2 hover:underline"
                            onClick={() =>
                              setV((o) => ({ ...o, ...(ch.solution as V) }))
                            }
                          >
                            Ver una solución
                          </button>
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-start justify-between gap-3 border-t border-line px-5 py-3">
        {keyLine ? (
          <p className="text-sm leading-relaxed text-parchment/90">
            <span className="mr-1 inline-flex items-center gap-1 font-semibold text-accent-deep">
              <Lightbulb size={14} /> Lo importante:
            </span>
            {keyLine}
          </p>
        ) : (
          <p className="text-sm text-parchment-dim">{lab.hint}</p>
        )}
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
