"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, BookOpenCheck, ChevronLeft, ChevronRight, Footprints, Info, Route, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CIRCUITS, type DCircuit } from "@/lib/data/taller/diagramas-circuitos";
import { CircuitDiagram } from "./CircuitDiagram";
import { DiagramQuiz } from "./DiagramQuiz";
import type { SymStyle } from "./SymbolLib";

/** Carga de un RC: botón que simula pulsar S1 y gráfica de Vc(t). */
function RcPanel({ onCharging }: { onCharging: (on: boolean) => void }) {
  const [t, setT] = useState(0);
  const [run, setRun] = useState(false);
  const raf = useRef<number>(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now() - t * 1000;
    const tick = (now: number) => {
      const nt = Math.min(5, (now - start) / 1000);
      setT(nt);
      if (nt < 5) raf.current = requestAnimationFrame(tick);
      else setRun(false);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  useEffect(() => onCharging(run), [run, onCharging]);
  const vc = 9 * (1 - Math.exp(-t));
  const X = (s: number) => 34 + (s / 5) * 250;
  const Y = (v: number) => 104 - (v / 9) * 86;
  const curve = Array.from({ length: 51 }, (_, i) => i / 10).map((s, i) => `${i ? "L" : "M"}${X(s).toFixed(1)} ${Y(9 * (1 - Math.exp(-s))).toFixed(1)}`).join(" ");
  return (
    <div className="rounded-2xl border border-line bg-surface p-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            if (t >= 5) setT(0);
            setRun(true);
          }}
          disabled={run}
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent disabled:opacity-60"
        >
          {run ? "Cargando…" : t > 0 ? "Pulsar S1 otra vez" : "Pulsar S1"}
        </button>
        <button onClick={() => (setRun(false), setT(0))} className="rounded-full border border-line px-4 py-2 text-sm">
          Descargar C1
        </button>
        <span className="ml-auto font-mono text-sm">
          t = {t.toFixed(2)} s · <b className="text-accent-deep">Vc = {vc.toFixed(2)} V</b> ({Math.round((vc / 9) * 100)} %)
        </span>
      </div>
      <svg viewBox="0 0 300 124" className="mt-2 h-auto w-full" role="img" aria-label="Gráfica de carga del capacitor">
        <path d={`M34 18 V104 H290`} stroke="rgb(var(--text-dim))" fill="none" />
        <path d={`M34 ${Y(9)} H290`} stroke="rgb(var(--text-faint))" strokeDasharray="3 4" />
        <text x={30} y={Y(9) + 3} fontSize={8} textAnchor="end" fill="rgb(var(--text-dim))">9 V</text>
        {[1, 5].map((s) => (
          <g key={s}>
            <path d={`M${X(s)} 104 V${Y(9 * (1 - Math.exp(-s)))}`} stroke="rgb(var(--accent))" strokeDasharray="3 3" />
            <text x={X(s)} y={116} fontSize={8} textAnchor="middle" fill="rgb(var(--text-dim))">{s === 1 ? "τ = 1 s · 63 %" : "5τ · 99 %"}</text>
          </g>
        ))}
        <path d={curve} fill="none" stroke="rgb(var(--text-faint))" strokeWidth={1.5} />
        <path d={curve} fill="none" stroke="rgb(var(--accent-deep))" strokeWidth={2.5} strokeDasharray={600} strokeDashoffset={600 - (t / 5) * 600} />
        <circle cx={X(t)} cy={Y(vc)} r={4} fill="rgb(var(--accent-deep))" />
        <text x={34} y={12} fontSize={8} fill="rgb(var(--text-dim))">Vc</text>
        <text x={290} y={100} fontSize={8} textAnchor="end" fill="rgb(var(--text-dim))">t</text>
      </svg>
    </div>
  );
}

function Explorer({ c, style }: { c: DCircuit; style: SymStyle }) {
  const [sel, setSel] = useState<string | null>(null);
  const [path, setPath] = useState<string | null>(null);
  const [mode, setMode] = useState<string | null>(c.modes ? c.modes[c.modes.length > 2 ? 1 : 0].id : null);
  const [step, setStep] = useState<number | null>(null);
  const [inputs, setInputs] = useState<Record<string, boolean>>({ A: true, B: false, C: true });
  const [blinkOn, setBlinkOn] = useState(true);
  const [charging, setCharging] = useState(false);

  useEffect(() => {
    if (!c.blink) return;
    const id = setInterval(() => setBlinkOn((b) => !b), 360);
    return () => clearInterval(id);
  }, [c.blink]);

  const m = c.modes?.find((x) => x.id === mode) ?? null;
  const logic = c.logic ? c.logic.evaluate(inputs) : null;
  const part = sel ? c.parts.find((p) => p.id === sel) ?? null : null;
  const st = step !== null ? c.steps[step] : null;

  const activePaths = part
    ? part.paths ?? []
    : path
      ? [path]
      : st
        ? []
        : logic
          ? logic.paths
          : c.extra === "rc"
            ? charging
              ? ["charge", "meas"]
              : []
            : m
              ? m.paths
              : [];
  const onParts = [
    ...(m?.on ?? []),
    ...(logic?.out && c.logic ? [c.logic.outPart] : []),
    ...(c.blink && blinkOn ? [c.blink] : []),
    ...(charging ? ["S1"] : []),
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-3">
        {c.modes && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Estado del circuito">
            {c.modes.map((x) => (
              <button
                key={x.id}
                onClick={() => (setMode(x.id), setSel(null), setPath(null), setStep(null))}
                aria-pressed={mode === x.id}
                className={clsx(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                  mode === x.id ? (x.danger ? "border-transparent bg-[rgb(200_60_60)] text-white" : "border-transparent bg-accent text-on-accent") : "border-line bg-surface hover:border-accent/50",
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
        )}
        {c.logic && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Entradas lógicas">
            {c.logic.inputs.map((x) => (
              <button
                key={x.id}
                onClick={() => (setInputs((v) => ({ ...v, [x.id]: !v[x.id] })), setSel(null), setPath(null), setStep(null))}
                aria-pressed={!!inputs[x.id]}
                className={clsx("rounded-full border px-3.5 py-1.5 text-sm font-medium transition", inputs[x.id] ? "border-transparent bg-accent text-on-accent" : "border-line bg-surface")}
              >
                {x.label}: <b>{inputs[x.id] ? 1 : 0}</b>
              </button>
            ))}
            <span className={clsx("inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold", logic?.out ? "bg-terra-soft text-terra-deep" : "bg-surface-2 text-parchment-dim")}>
              {logic?.out ? <span className="inline-flex items-center gap-1"><Bell size={14} /> ¡Suena!</span> : "Silencio"}
            </span>
          </div>
        )}

        <div className="rounded-2xl border border-line bg-surface p-2 shadow-soft">
          <CircuitDiagram
            c={c}
            style={style}
            selected={sel}
            hlParts={st?.hl ?? []}
            activePaths={activePaths}
            onParts={onParts}
            marks={st?.mark ?? []}
            danger={!part && !path && !!m?.danger}
            onPick={(id) => (setSel(id), setPath(null))}
          />
        </div>
        <p className="text-center text-xs text-parchment-faint">Toca un componente para ver qué es y por dónde pasa su corriente.</p>

        {c.extra === "rc" && <RcPanel onCharging={setCharging} />}
      </div>

      <div className="min-w-0 space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={part?.id ?? (st ? `s${step}` : m?.id ?? "intro")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={clsx("rounded-2xl border-2 p-4 text-center shadow-soft", m?.danger && !part && !st ? "border-[rgb(200_60_60)] bg-terra-soft" : "border-accent/40 bg-accent-soft")}
          >
            {part ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-deep">
                  {part.ref} {part.value ? `· ${part.value}` : ""}
                </p>
                <h4 className="mt-1 font-serif text-xl">{part.name}</h4>
                <p className="mt-2 text-sm text-parchment-dim">
                  <b className="text-parchment">Qué es:</b> {part.what}
                </p>
                <p className="mt-1.5 text-[0.95rem]">
                  <b>Qué hace aquí:</b> {part.does}
                </p>
                {part.calc && <p className="mt-2 rounded-xl bg-surface px-3 py-2 font-mono text-sm text-accent-deep">{part.calc}</p>}
                {part.paths?.length ? (
                  <p className="mt-2 text-xs text-parchment-dim">
                    Resaltado: {c.paths.filter((x) => part.paths?.includes(x.id)).map((x) => x.label).join(" · ")}
                  </p>
                ) : null}
              </>
            ) : st ? (
              <>
                <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-deep">
                  <Footprints size={14} /> Paso {step! + 1} de {c.steps.length}
                </p>
                <p className="mt-2 text-[1.02rem] leading-relaxed">{st.text}</p>
              </>
            ) : m ? (
              <>
                <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-deep">
                  {m.danger ? <TriangleAlert size={14} /> : <Info size={14} />} {m.label}
                </p>
                <p className="mt-2 text-[1.02rem] leading-relaxed">{m.text}</p>
              </>
            ) : (
              <>
                <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-deep">
                  <Info size={14} /> Qué hace este circuito
                </p>
                <p className="mt-2 text-[1.02rem] leading-relaxed">{c.summary}</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="rounded-2xl border border-line bg-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <Footprints size={16} className="text-accent-deep" /> Leer paso a paso
            </p>
            <div className="flex items-center gap-1">
              <button aria-label="Paso anterior" disabled={step === null || step === 0} onClick={() => (setSel(null), setPath(null), setStep((s) => (s ?? 1) - 1))} className="grid h-9 w-9 place-items-center rounded-full border border-line disabled:opacity-40">
                <ChevronLeft size={18} />
              </button>
              <button
                aria-label="Paso siguiente"
                disabled={step !== null && step >= c.steps.length - 1}
                onClick={() => (setSel(null), setPath(null), setStep((s) => (s === null ? 0 : s + 1)))}
                className="grid h-9 min-w-9 place-items-center rounded-full bg-accent px-3 text-sm font-semibold text-on-accent disabled:opacity-40"
              >
                {step === null ? "Empezar" : <ChevronRight size={18} />}
              </button>
            </div>
          </div>
          <div className="mt-2 flex gap-1">
            {c.steps.map((_, i) => (
              <button key={i} aria-label={`Paso ${i + 1}`} onClick={() => (setSel(null), setPath(null), setStep(i))} className={clsx("h-1.5 flex-1 rounded-full", step !== null && i <= step ? "bg-accent" : "bg-line")} />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-3">
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            <Route size={16} className="text-accent-deep" /> Recorridos de la corriente
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {c.paths.map((x) => (
              <button
                key={x.id}
                onClick={() => (setSel(null), setStep(null), setPath(path === x.id ? null : x.id))}
                aria-pressed={path === x.id}
                className={clsx("rounded-xl border px-2.5 py-1.5 text-left text-xs transition", path === x.id ? "border-accent bg-accent-soft text-accent-deep" : "border-line hover:border-accent/50")}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        {c.logic && (
          <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-3">
            <p className="text-sm font-semibold">Tabla de verdad (resumida)</p>
            <table className="mt-2 w-full text-center font-mono text-sm">
              <thead>
                <tr>{c.logic.table.cols.map((h) => <th key={h} className="px-1 py-1 text-parchment-dim">{h}</th>)}</tr>
              </thead>
              <tbody>
                {c.logic.table.rows.map((r, i) => {
                  const cur = r[0] === +!!inputs.A && r[1] === +!!inputs.B && r[2] === +!!inputs.C;
                  return (
                    <tr key={i} className={clsx(cur && "bg-accent-soft font-bold text-accent-deep")}>
                      {r.map((v, j) => <td key={j} className="px-1 py-0.5">{v}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function CircuitReader({ style }: { style: SymStyle }) {
  const [id, setId] = useState(CIRCUITS[0].id);
  const c = useMemo(() => CIRCUITS.find((x) => x.id === id) ?? CIRCUITS[0], [id]);
  return (
    <div className="space-y-4">
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar" role="tablist" aria-label="Circuitos para leer">
        {CIRCUITS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === id}
            onClick={() => setId(x.id)}
            className={clsx("shrink-0 rounded-2xl border px-3 py-2 text-left transition", x.id === id ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/50")}
          >
            <span className="block text-[0.68rem] font-semibold uppercase tracking-wide text-parchment-faint">
              {i + 1}. {x.tag}
            </span>
            <span className={clsx("block whitespace-nowrap text-sm font-semibold", x.id === id && "text-accent-deep")}>{x.title}</span>
          </button>
        ))}
      </div>

      <div>
        <h3 className="font-serif text-2xl">{c.title}</h3>
        <p className="mt-1 text-parchment-dim">{c.summary}</p>
      </div>

      <Explorer key={c.id} c={c} style={style} />

      <div className="rounded-2xl border border-line bg-surface-2 p-4">
        <p className="mb-3 flex items-center gap-2 font-semibold">
          <BookOpenCheck size={18} className="text-accent-deep" /> Comprueba si lo leíste bien
        </p>
        <DiagramQuiz key={c.id} items={c.quiz} />
      </div>
    </div>
  );
}
