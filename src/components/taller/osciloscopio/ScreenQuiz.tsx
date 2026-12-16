"use client";

import clsx from "clsx";
import { ChevronRight, RotateCcw, Trophy } from "lucide-react";
import { useState } from "react";
import { SCREEN_QUIZ } from "@/lib/data/taller/osciloscopio";
import { fmtDiv, shape } from "@/lib/data/taller/osciloscopio-sim";
import { CH_COLORS, Screen, tracePath } from "./Screen";

/** Práctica: leer voltaje y tiempo contando divisiones. */
export function ScreenQuiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= SCREEN_QUIZ.length;
  if (done)
    return (
      <div className="card p-6 text-center">
        <Trophy className="mx-auto text-accent-deep" size={32} />
        <p className="mt-2 font-serif text-2xl">
          {score} de {SCREEN_QUIZ.length}
        </p>
        <p className="mt-1 text-parchment-dim">{score === SCREEN_QUIZ.length ? "¡Lees la pantalla como un técnico!" : "Repasa: voltaje = divisiones × V/div y tiempo = divisiones × tiempo/div."}</p>
        <button
          onClick={() => {
            setI(0);
            setPick(null);
            setScore(0);
          }}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
        >
          <RotateCcw size={14} /> Otra vez
        </button>
      </div>
    );
  const q = SCREEN_QUIZ[i];
  const d = tracePath((x) => (q.ppDiv / 2) * shape(q.wave, x / q.perDiv));
  return (
    <div className="card overflow-hidden">
      <div className="grid gap-0 md:grid-cols-2 [&>*]:min-w-0">
        <div className="bg-[#1D2422] p-3">
          <div className="rounded-xl bg-[#0B1311] p-1.5">
            <Screen traces={[{ d, color: CH_COLORS.ch1 }]} label="Pantalla para leer" />
          </div>
          <p className="mt-2 px-1 font-mono text-xs text-[#C9D3CF]">
            <span style={{ color: CH_COLORS.ch1 }}>CH1 {fmtDiv(q.vdiv, "V")}</span> · {fmtDiv(q.tdiv, "s")}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-parchment-dim">
            Pregunta {i + 1} de {SCREEN_QUIZ.length} · puntaje {score}
          </p>
          <p className="mt-1 font-serif text-xl">{q.q}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {q.options.map((o, k) => (
              <button
                key={o}
                disabled={pick !== null}
                onClick={() => {
                  setPick(k);
                  if (k === q.answer) setScore((s) => s + 1);
                }}
                className={clsx(
                  "rounded-xl border px-3 py-2.5 text-sm font-medium transition",
                  pick === null ? "border-line hover:border-accent" : k === q.answer ? "border-accent bg-accent-soft text-accent-deep" : k === pick ? "border-terra bg-terra-soft text-terra-deep" : "border-line opacity-60",
                )}
              >
                {o}
              </button>
            ))}
          </div>
          {pick !== null && (
            <div className="mt-3 rounded-xl bg-surface-2 p-3 text-center text-sm">
              <p className={clsx("font-semibold", pick === q.answer ? "text-accent-deep" : "text-terra-deep")}>{pick === q.answer ? "¡Correcto!" : "No exactamente."}</p>
              <p className="mt-1">{q.why}</p>
              <button
                onClick={() => {
                  setI(i + 1);
                  setPick(null);
                }}
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-on-accent"
              >
                Siguiente <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
