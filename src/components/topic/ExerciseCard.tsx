"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ListOrdered, Lightbulb, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import type { Exercise } from "@/lib/types";
import { Button } from "@/components/ui";
import { playChime } from "@/components/Celebrate";

/** Ejercicio con feedback inmediato: no solo «correcto/incorrecto», sino POR QUÉ. */
export function ExerciseCard({
  exercise,
  index,
  solved,
  onResult,
}: {
  exercise: Exercise;
  index: number;
  solved?: boolean;
  onResult: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showSteps, setShowSteps] = useState(false);
  const steps = exercise.steps ?? [];

  const reset = () => {
    setPicked(null);
    setValue("");
    setFeedback(null);
  };

  const submitChoice = (i: number) => {
    if (exercise.type !== "choice" || feedback?.ok) return;
    const opt = exercise.options[i];
    setPicked(i);
    setAttempts((a) => a + 1);
    setFeedback({ ok: !!opt.correct, text: opt.why });
    if (opt.correct) playChime("success");
    onResult(!!opt.correct);
  };

  const submitNumeric = () => {
    if (exercise.type !== "numeric") return;
    const n = Number(value.replace(",", "."));
    if (value.trim() === "" || Number.isNaN(n)) {
      setFeedback({ ok: false, text: "Escribe un número (usa punto o coma para decimales)." });
      return;
    }
    setAttempts((a) => a + 1);
    const tol = exercise.tolerance ?? Math.max(1e-6, Math.abs(exercise.answer) * 0.01);
    const ok = Math.abs(n - exercise.answer) <= tol;
    if (ok) {
      setFeedback({ ok, text: exercise.why });
    } else {
      const mistake = exercise.commonMistakes?.find((m) => Math.abs(m.value - n) <= Math.max(1e-6, Math.abs(m.value) * 0.01));
      setFeedback({
        ok,
        text: mistake ? mistake.why : attempts >= 1 ? `Revisa el procedimiento. ${exercise.hint}` : "No es correcto todavía. Revisa los datos y vuelve a intentar, o abre la pista.",
      });
    }
    if (ok) playChime("success");
    onResult(ok);
  };

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="eyebrow">Ejercicio {index + 1}</span>
        {solved && (
          <span className="inline-flex items-center gap-1 text-xs text-accent-deep">
            <Check size={14} /> Resuelto
          </span>
        )}
      </div>
      <p className="mb-4 font-serif text-lg leading-snug">{exercise.prompt}</p>

      {exercise.type === "choice" ? (
        <div className="grid gap-2">
          {exercise.options.map((opt, i) => {
            const isPicked = picked === i;
            const reveal = feedback?.ok && opt.correct;
            return (
              <button
                key={i}
                onClick={() => submitChoice(i)}
                className={clsx(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-[0.95rem] transition",
                  isPicked && opt.correct && "border-accent-deep bg-accent/30",
                  isPicked && !opt.correct && "border-terra-deep bg-terra/25",
                  !isPicked && reveal && "border-accent-deep/60",
                  !isPicked && !reveal && "border-line bg-ink/40 hover:border-accent/50",
                )}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-xs">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt.text}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            submitNumeric();
          }}
        >
          <div className="relative flex-1">
            <input
              className="input pr-14"
              inputMode="decimal"
              placeholder="Tu respuesta"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (feedback && !feedback.ok) setFeedback(null);
              }}
              disabled={feedback?.ok}
            />
            {exercise.unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-parchment-faint">{exercise.unit}</span>}
          </div>
          <Button type="submit" disabled={feedback?.ok}>
            Comprobar
          </Button>
        </form>
      )}

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={clsx(
                "mt-4 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",
                feedback.ok ? "border-accent-deep/40 bg-accent/20" : "border-terra-deep/40 bg-terra/20",
              )}
            >
              <span className={clsx("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full", feedback.ok ? "bg-accent" : "bg-terra")}>
                {feedback.ok ? <Check size={14} /> : <X size={14} />}
              </span>
              <div>
                <p className="mb-1 font-semibold">{feedback.ok ? "¡Correcto! Así funciona:" : "Casi. Esto es lo que pasó:"}</p>
                <p className="text-parchment/90">{feedback.text}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 flex flex-wrap gap-2">
        {exercise.type === "numeric" && !feedback?.ok && (
          <Button variant="ghost" className="!px-3 !py-2 text-sm" onClick={() => setShowHint((v) => !v)}>
            <Lightbulb size={16} /> {showHint ? "Ocultar pista" : "Ver pista"}
          </Button>
        )}
        {steps.length > 0 && (attempts > 0 || solved) && !(feedback?.ok || solved) && (
          <Button variant="ghost" className="!px-3 !py-2 text-sm" onClick={() => setShowSteps((v) => !v)}>
            <ListOrdered size={16} /> {showSteps ? "Ocultar la resolución" : "Ver la resolución paso a paso"}
          </Button>
        )}
        {feedback && (
          <Button variant="ghost" className="!px-3 !py-2 text-sm" onClick={reset}>
            <RotateCcw size={16} /> Intentar de nuevo
          </Button>
        )}
      </div>
      {showHint && exercise.type === "numeric" && !feedback?.ok && (
        <p className="mt-2 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent-deep">💡 {exercise.hint}</p>
      )}
      {/* al resolverlo (o al pedirla después de intentar) se ve cómo se resuelve, paso a paso */}
      {steps.length > 0 && (feedback?.ok || solved || showSteps) && (
        <div className="mt-3 rounded-xl border border-line bg-surface-2/70 p-4 text-sm leading-relaxed">
          <p className="mb-2 font-semibold">Cómo se resuelve, paso a paso</p>
          <ol className="space-y-2">
            {steps.map((st, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>
                <span>{st}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
