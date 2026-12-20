"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import {
  Check,
  Eye,
  FlaskConical,
  Lightbulb,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { playChime } from "@/components/Celebrate";
import { C } from "@/lib/labs/svg";
import type { LabMarker, LabVar, TopicLab, V } from "@/lib/labs/types";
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

/* ------------------------- controles fluidos ------------------------- */
const decimals = (x: number) => {
  const s = String(x);
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
};
/** Paso fino para arrastrar: divide el paso original (los valores «redondos» siguen siendo alcanzables). */
const fineStep = (x: LabVar) => {
  if (x.options || Number.isInteger(x.step)) return x.step;
  const span = x.max - x.min;
  let best = x.step;
  for (const k of [2, 5, 10]) {
    const f = x.step / k;
    if (f >= span / 250 && decimals(Number(f.toFixed(6))) <= 3)
      best = Number(f.toFixed(6));
  }
  return best;
};
const snapTo = (x: LabVar, fine: number, val: number) => {
  const c = Math.min(x.max, Math.max(x.min, val));
  const k = Math.round((c - x.min) / fine);
  return Math.round((x.min + k * fine) * 1e6) / 1e6;
};
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Estilos del deslizador grande (pista coloreada hasta el valor y perilla cómoda para el dedo). */
const RANGE_CSS = `
.lab-range{-webkit-appearance:none;appearance:none;width:100%;height:32px;background:transparent;cursor:pointer;touch-action:pan-y}
.lab-range:focus-visible{outline:none}
.lab-range::-webkit-slider-runnable-track{height:8px;border-radius:999px;background:linear-gradient(to right,var(--lc) 0 var(--p),rgb(var(--text) / .12) var(--p) 100%)}
.lab-range::-moz-range-track{height:8px;border-radius:999px;background:rgb(var(--text) / .12)}
.lab-range::-moz-range-progress{height:8px;border-radius:999px;background:var(--lc)}
.lab-range::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;background:rgb(var(--surface));border:4px solid var(--lc);box-shadow:0 2px 6px rgb(0 0 0 / .22);transition:transform .12s ease}
.lab-range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:rgb(var(--surface));border:4px solid var(--lc);box-shadow:0 2px 6px rgb(0 0 0 / .22)}
.lab-range:active::-webkit-slider-thumb{transform:scale(1.15)}
.lab-range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 4px rgb(var(--accent) / .35)}
`;

/** Escenarios genéricos si el laboratorio no trae los suyos: mínimo, inicial y máximo. */
const genericPresets = (lab: TopicLab) => {
  const nums = lab.vars.filter((x) => !x.options);
  if (!nums.length) return [];
  const pick = (fr: number) =>
    Object.fromEntries(
      nums.map((x) => [x.key, snapTo(x, x.step, x.min + (x.max - x.min) * fr)]),
    ) as V;
  return [
    { label: "Valores bajos", v: pick(0.15) },
    {
      label: "Inicial",
      v: Object.fromEntries(nums.map((x) => [x.key, x.value])) as V,
    },
    { label: "Valores altos", v: pick(0.9) },
  ];
};

/** Botón que repite mientras se mantiene presionado (para ajustes finos). */
function StepButton({
  onStep,
  label,
  children,
}: {
  onStep: () => void;
  label: string;
  children: React.ReactNode;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const start = () => {
    onStep();
    let delay = 380;
    const again = () => {
      onStep();
      delay = Math.max(60, delay * 0.8);
      timer.current = setTimeout(again, delay);
    };
    timer.current = setTimeout(again, delay);
  };
  useEffect(() => stop, []);
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        start();
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onStep();
        }
      }}
      className="grid h-9 w-9 shrink-0 select-none place-items-center rounded-xl border border-line bg-surface text-parchment-dim transition hover:text-parchment active:scale-95"
    >
      {children}
    </button>
  );
}

/** Laboratorio interactivo: mueve los valores y la fórmula, el gráfico y el resultado cambian en vivo. */
export function LabPlayer({ lab }: { lab: TopicLab }) {
  const initial = () =>
    Object.fromEntries(lab.vars.map((x) => [x.key, x.value])) as V;
  // target = lo que marcan los controles; v = lo que se dibuja (se desliza suavemente hacia target).
  const [target, setTarget] = useState<V>(initial);
  const [v, setV] = useState<V>(initial);
  const vRef = useRef<V>(v);
  const fine = useMemo(
    () => Object.fromEntries(lab.vars.map((x) => [x.key, fineStep(x)])) as V,
    [lab],
  );
  const smoothKeys = useMemo(
    () =>
      lab.vars
        .filter(
          (x) =>
            !x.options &&
            (!Number.isInteger(x.step) || lab.smooth?.includes(x.key)),
        )
        .map((x) => x.key),
    [lab],
  );
  useEffect(() => {
    const reduced = prefersReduced();
    let id = 0;
    const step = () => {
      const cur = vRef.current;
      const next: V = { ...target };
      let moving = false;
      if (!reduced) {
        for (const k of smoothKeys) {
          const x = lab.vars.find((y) => y.key === k)!;
          const d = target[k] - cur[k];
          if (Math.abs(d) > (x.max - x.min) / 4000) {
            next[k] = cur[k] + d * 0.3;
            moving = true;
          }
        }
      }
      vRef.current = next;
      setV(next);
      if (moving) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target, smoothKeys, lab]);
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

  const set = (k: string, raw: number) => {
    // las variables de opciones (elegir una función, un material…) solo aceptan enteros dentro del rango
    const x = lab.vars.find((y) => y.key === k);
    const val = x?.options ? Math.max(x.min, Math.min(x.max, Math.round(raw))) : raw;
    setTarget((o) => (o[k] === val ? o : { ...o, [k]: val }));
    if (lab.animate && !playing) setT(0);
  };
  const apply = (vals: Partial<V>) => {
    setTarget((o) => ({ ...o, ...(vals as V) }));
    if (lab.animate && !playing) setT(0);
  };
  const [editing, setEditing] = useState<string | null>(null);
  const drawing = useMemo(() => lab.render(v, t), [lab, v, t]);

  const parts = lab.formula(v);
  const outputs = lab.outputs?.(v) ?? [];
  const [looking, setLooking] = useState(false);
  const markers = looking && lab.look ? spread(lab.look(v, t)) : [];
  const challenges = lab.challenges ?? [];
  const met = challenges.map((ch) => {
    try {
      return ch.check(target);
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
  const keyLine = lab.key?.(target) ?? lab.insight?.(target);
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
          {drawing}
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
          <div className="border-t border-line bg-surface px-3 py-3">
            <motion.ol
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-xl space-y-1.5 rounded-2xl border-2 border-lavender/60 bg-lavender-soft/50 px-4 py-3 text-[0.9rem] leading-snug"
              aria-label="Qué muestra el gráfico"
            >
              <li className="mb-1 flex items-center justify-center gap-1.5 text-center text-xs font-bold uppercase tracking-wide text-lavender-deep">
                <Eye size={14} /> Qué estás viendo
              </li>
              {markers.map((m, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="mt-px grid h-[1.3rem] w-[1.3rem] shrink-0 place-items-center rounded-full text-[0.72rem] font-bold"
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
            </motion.ol>
          </div>
        )}
      </div>

      {/* Reto logrado: aviso centrado, nunca encima del dibujo */}
      <AnimatePresence>
        {burst !== null && (
          <motion.div
            key="burst"
            initial={{ opacity: 0, scale: 0.9, height: 0 }}
            animate={{ opacity: 1, scale: 1, height: "auto" }}
            exit={{ opacity: 0, scale: 0.95, height: 0 }}
            className="overflow-hidden bg-surface px-3"
          >
            <div
              className="mx-auto my-3 flex max-w-xl items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-center font-semibold text-on-accent shadow-glow"
              role="status"
            >
              <Trophy size={18} /> ¡Reto logrado! {challenges[burst]?.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lo importante: explicación centrada y destacada */}
      <div className="border-t border-line bg-surface px-3 py-3">
        <motion.div
          key={keyLine ?? lab.hint}
          initial={{ opacity: 0.55, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="lab-key mx-auto flex max-w-xl flex-col items-center gap-2 rounded-2xl border-2 border-accent/50 px-4 py-3.5 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgb(var(--accent-soft)), rgb(var(--surface)))",
          }}
          aria-live="polite"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-on-accent">
            {keyLine ? <Lightbulb size={13} /> : <Sparkles size={13} />}{" "}
            {keyLine ? "Lo importante" : "Pruébalo"}
          </span>
          <p className="text-[1.02rem] font-medium leading-snug text-parchment sm:text-lg">
            {keyLine ?? lab.hint}
          </p>
        </motion.div>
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
      <style>{RANGE_CSS}</style>
      <div className="space-y-5 px-5 py-4">
        {lab.vars.map((x) => {
          const f = fine[x.key];
          const val = target[x.key];
          const color = colorOf(x.c) ?? "rgb(var(--accent))";
          const pct = ((val - x.min) / (x.max - x.min || 1)) * 100;
          const shown = x.options
            ? x.options[val]
            : `${val.toLocaleString("es", { maximumFractionDigits: decimals(f) })}${x.unit ? ` ${x.unit}` : ""}`;
          return (
            <div key={x.key}>
              <div className="mb-1 flex items-center justify-between gap-3 text-sm">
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
                {!x.options && editing === x.key ? (
                  <input
                    type="number"
                    inputMode="decimal"
                    autoFocus
                    defaultValue={val}
                    min={x.min}
                    max={x.max}
                    step={f}
                    aria-label={`Escribe ${x.label}`}
                    className="w-28 rounded-lg border border-accent bg-surface px-2 py-1 text-right font-mono text-base font-semibold"
                    onBlur={(e) => {
                      const n = Number(e.currentTarget.value.replace(",", "."));
                      if (Number.isFinite(n)) set(x.key, snapTo(x, f, n));
                      setEditing(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") e.currentTarget.blur();
                      if (e.key === "Escape") setEditing(null);
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    disabled={!!x.options}
                    onClick={() => setEditing(x.key)}
                    title={
                      x.options
                        ? undefined
                        : "Toca para escribir un valor exacto"
                    }
                    className="lab-value rounded-lg px-1.5 py-0.5 font-mono text-base font-semibold tabular-nums transition enabled:hover:bg-ink"
                    style={{ color: colorOf(x.c) ?? "rgb(var(--accent-deep))" }}
                  >
                    {shown}
                  </button>
                )}
              </div>
              {x.options && x.options.length <= 5 ? (
                <div className="flex flex-wrap gap-1.5">
                  {x.options.map((o, i) => (
                    <button
                      key={o}
                      onClick={() => set(x.key, i)}
                      aria-pressed={val === i}
                      className={clsx(
                        "rounded-full border px-3 py-1.5 text-sm transition",
                        val === i
                          ? x.c
                            ? "font-semibold"
                            : "border-accent bg-accent-soft text-accent-deep"
                          : "border-line text-parchment-dim",
                      )}
                      style={
                        val === i && x.c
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
                <div className="flex items-center gap-2">
                  <StepButton
                    label={`Bajar ${x.label}`}
                    onStep={() =>
                      setTarget((o) => ({
                        ...o,
                        [x.key]: snapTo(x, f, o[x.key] - f),
                      }))
                    }
                  >
                    <Minus size={15} />
                  </StepButton>
                  <input
                    type="range"
                    className="lab-range flex-1"
                    style={{
                      ["--lc" as string]: color,
                      ["--p" as string]: `${pct}%`,
                    }}
                    min={x.min}
                    max={x.max}
                    step={f}
                    value={val}
                    onChange={(e) =>
                      set(x.key, snapTo(x, f, Number(e.target.value)))
                    }
                    aria-label={x.label}
                    aria-valuetext={shown}
                  />
                  <StepButton
                    label={`Subir ${x.label}`}
                    onStep={() =>
                      setTarget((o) => ({
                        ...o,
                        [x.key]: snapTo(x, f, o[x.key] + f),
                      }))
                    }
                  >
                    <Plus size={15} />
                  </StepButton>
                </div>
              )}
            </div>
          );
        })}
        {/* Escenarios rápidos con valores distintos */}
        {(lab.presets ?? genericPresets(lab)).length > 0 && (
          <div>
            <p className="mb-1.5 text-xs font-semibold text-parchment-dim">
              Prueba con:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(lab.presets ?? genericPresets(lab)).map((pr) => {
                const on = Object.entries(pr.v).every(
                  ([k, n]) => target[k] === n,
                );
                return (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => apply(pr.v)}
                    aria-pressed={on}
                    className={clsx(
                      "lab-preset rounded-lg border px-2.5 py-1.5 text-[0.82rem] font-medium transition active:scale-95",
                      on
                        ? "border-accent bg-accent text-on-accent"
                        : "border-line bg-surface text-parchment hover:border-accent/60",
                    )}
                  >
                    {pr.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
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
                            onClick={() => apply(ch.solution as V)}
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

      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
        <p className="text-xs text-parchment-dim">
          {keyLine ? lab.hint : "Mueve los controles y mira qué cambia."}
        </p>
        <button
          onClick={() => {
            setTarget(initial());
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
