"use client";

import clsx from "clsx";
import { SeedDrop } from "@/components/scene/EntryAnims";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { Confetti, playChime } from "@/components/Celebrate";
import { todayKey } from "@/lib/dates";
import { Plant } from "./Plant";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui";

const PRESETS = [
  { focus: 25, rest: 5, label: "25 / 5" },
  { focus: 50, rest: 10, label: "50 / 10" },
  { focus: 15, rest: 3, label: "15 / 3" },
];

/** Temporizador de estudio: Pomodoro (enfoque/descanso) o cronómetro libre. */
export function PomodoroTimer() {
  const pomodoro = useApp((s) => s.pomodoro);
  const setPomodoro = useApp((s) => s.setPomodoro);
  const logStudy = useApp((s) => s.logStudy);
  const plantsToday = useApp((s) => s.garden[todayKey()] ?? 0);
  const addPlant = useApp((s) => s.addPlant);
  const [burst, setBurst] = useState(0);
  const [note, setNote] = useState<string | null>(null);

  const [usePomodoro, setUsePomodoro] = useState(true);
  const [phase, setPhase] = useState<"focus" | "rest">("focus");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // segundos en la fase actual
  const [cycles, setCycles] = useState(0);
  const [customOpen, setCustomOpen] = useState(false);
  const pendingMinutes = useRef(0);

  const phaseTotal = (phase === "focus" ? pomodoro.focus : pomodoro.rest) * 60;
  const remaining = usePomodoro ? Math.max(0, phaseTotal - elapsed) : elapsed;
  const progress = usePomodoro ? elapsed / phaseTotal : (elapsed % 3600) / 3600;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setElapsed((e) => e + 1);
      if (phase === "focus") {
        pendingMinutes.current += 1 / 60;
        if (pendingMinutes.current >= 1) {
          logStudy(1);
          pendingMinutes.current -= 1;
        }
      }
    }, 1000);
    return () => clearInterval(t);
  }, [running, phase, logStudy]);

  useEffect(() => {
    if (!usePomodoro || elapsed < phaseTotal) return;
    // Cambio de fase
    if (phase === "focus") {
      setCycles((c) => c + 1);
      addPlant();
      setBurst((b) => b + 1);
      playChime("success");
      setNote("¡Bloque completado! Una planta nueva en tu jardín. Toca descansar.");
    } else {
      playChime("soft");
      setNote("Descanso terminado. ¿Otro bloque de enfoque?");
    }
    setPhase((p) => (p === "focus" ? "rest" : "focus"));
    setElapsed(0);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(200);
  }, [elapsed, phaseTotal, phase, usePomodoro, addPlant]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const color = phase === "focus" || !usePomodoro ? "rgb(var(--accent))" : "rgb(var(--accent-deep))";
  const size = 280;
  const r = 126;
  const circ = 2 * Math.PI * r;

  const resetAll = () => {
    if (usePomodoro && phase === "focus" && elapsed > 60) setNote("Tu brote quedó a medias. No pasa nada: empieza otro bloque cuando quieras.");
    setRunning(false);
    setElapsed(0);
    setPhase("focus");
  };

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="eyebrow">{usePomodoro ? (phase === "focus" ? "Enfoque" : "Descanso") : "Cronómetro libre"}</span>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-parchment-dim">
          Pomodoro
          <button
            role="switch"
            aria-checked={usePomodoro}
            onClick={() => {
              setUsePomodoro((v) => !v);
              resetAll();
            }}
            className={clsx("relative h-6 w-11 rounded-full transition", usePomodoro ? "bg-accent" : "bg-parchment/20")}
          >
            <span className={clsx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", usePomodoro ? "left-[1.4rem]" : "left-0.5")} />
          </button>
        </label>
      </div>

      <div className="relative mx-auto grid place-items-center" style={{ width: size, height: size, maxWidth: "100%" }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(var(--text) / 0.08)" strokeWidth={10} fill="none" />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={color}
            strokeWidth={10}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circ}
            animate={{ strokeDashoffset: circ * (1 - progress) }}
            transition={{ duration: 0.9, ease: "linear" }}
          />
        </svg>
        <div className="flex flex-col items-center text-center">
          {usePomodoro ? (
            <div className="relative">
              <Plant growth={phase === "focus" ? progress : 1} resting={phase === "rest"} size={84} />
              <SeedDrop size={84} />
            </div>
          ) : null}
          <p className="font-sans text-5xl font-light tabular-nums tracking-tight text-parchment">
            {mm}:{ss}
          </p>
          {usePomodoro && <p className="mt-1 text-xs text-parchment-faint">{phase === "focus" ? "Tu planta crece mientras te enfocas" : "Descansa: estira, toma agua"}</p>}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        <Button variant="secondary" className="!px-3" onClick={resetAll} aria-label="Reiniciar">
          <RotateCcw size={18} />
        </Button>
        <Button className="min-w-[9rem]" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause size={18} /> : <Play size={18} />} {running ? "Pausar" : elapsed ? "Continuar" : "Comenzar"}
        </Button>
        {usePomodoro && (
          <Button
            variant="secondary"
            className="!px-3"
            aria-label="Saltar fase"
            onClick={() => {
              setPhase((p) => (p === "focus" ? "rest" : "focus"));
              setElapsed(0);
            }}
          >
            <SkipForward size={18} />
          </Button>
        )}
      </div>

      {note && <p className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-center text-sm text-accent-deep">{note}</p>}

      {usePomodoro && (
        <div className="mt-6 rounded-2xl bg-ink px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <p className="text-sm font-medium">Tu jardín de hoy</p>
            <p className="text-xs text-parchment-dim">
              {plantsToday} {plantsToday === 1 ? "pomodoro" : "pomodoros"} · {cycles} en esta sesión
            </p>
          </div>
          {plantsToday ? (
            <div className="mt-1 flex flex-wrap items-end gap-1">
              {Array.from({ length: Math.min(plantsToday, 12) }, (_, i) => (
                <Plant key={i} growth={1} size={30} />
              ))}
            </div>
          ) : (
            <p className="mt-1 text-xs text-parchment-faint">Completa un bloque de enfoque para plantar tu primera planta.</p>
          )}
        </div>
      )}
      <Confetti fire={burst} />

      {usePomodoro && (
        <div className="mt-6 border-t border-line pt-4">
          <p className="mb-2 text-sm text-parchment-dim">Duración (enfoque / descanso)</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setPomodoro({ focus: p.focus, rest: p.rest });
                  resetAll();
                }}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-sm transition",
                  pomodoro.focus === p.focus && pomodoro.rest === p.rest ? "border-accent bg-accent/20 text-accent-deep" : "border-line text-parchment-dim",
                )}
              >
                {p.label}
              </button>
            ))}
            <button onClick={() => setCustomOpen((v) => !v)} className="rounded-full border border-line px-3 py-1.5 text-sm text-parchment-dim">
              Personalizar
            </button>
          </div>
          {customOpen && (
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className="text-sm text-parchment-dim">
                Enfoque (min)
                <input
                  type="number"
                  min={5}
                  max={120}
                  className="input mt-1"
                  value={pomodoro.focus}
                  onChange={(e) => setPomodoro({ ...pomodoro, focus: Math.max(1, Math.min(120, Number(e.target.value) || 1)) })}
                />
              </label>
              <label className="text-sm text-parchment-dim">
                Descanso (min)
                <input
                  type="number"
                  min={1}
                  max={60}
                  className="input mt-1"
                  value={pomodoro.rest}
                  onChange={(e) => setPomodoro({ ...pomodoro, rest: Math.max(1, Math.min(60, Number(e.target.value) || 1)) })}
                />
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
