"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw, Trophy, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button, ProgressBar } from "@/components/ui";
import { Confetti, playChime } from "@/components/Celebrate";
import { saveGuideScore } from "@/lib/data/guias/progress";
import type { Guide, GuideQuestion } from "@/lib/data/guias/types";

type Answer = { correct: boolean; given: string };

function isRight(q: GuideQuestion, given: string) {
  if (q.kind === "choice") return Number(given) === q.correct;
  const n = Number(given.replace(",", ".").trim());
  if (given.trim() === "" || Number.isNaN(n)) return false;
  const tol = q.tol ?? Math.max(1e-6, Math.abs(q.answer) * 0.01);
  return Math.abs(n - q.answer) <= tol;
}

/** Mini test de repaso: retroalimentación inmediata, puntaje y repaso de las falladas. */
export function GuideQuiz({ guide }: { guide: Guide }) {
  const [pool, setPool] = useState<GuideQuestion[]>(guide.quiz);
  const [round, setRound] = useState(0);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [value, setValue] = useState("");
  const [burst, setBurst] = useState(0);
  const [saved, setSaved] = useState<number | null>(null);

  const q = pool[idx];
  const done = idx >= pool.length;
  const current = q ? answers[q.id] : undefined;
  const allCorrect = useMemo(() => guide.quiz.filter((x) => answers[x.id]?.correct).length, [answers, guide.quiz]);

  const answer = (given: string) => {
    if (!q || current) return;
    const ok = isRight(q, given);
    setAnswers((a) => ({ ...a, [q.id]: { correct: ok, given } }));
    if (ok) playChime("soft");
  };

  const next = () => {
    setValue("");
    const ni = idx + 1;
    setIdx(ni);
    if (ni >= pool.length) {
      const score = guide.quiz.filter((x) => answers[x.id]?.correct).length / guide.quiz.length;
      saveGuideScore(guide.id, score);
      setSaved(score);
      if (score >= 0.8) {
        setBurst((b) => b + 1);
        playChime("success");
      }
    }
  };

  const restart = (onlyWrong: boolean) => {
    const wrong = guide.quiz.filter((x) => !answers[x.id]?.correct);
    const nextPool = onlyWrong ? wrong : guide.quiz;
    setPool(nextPool);
    setAnswers((a) => {
      if (!onlyWrong) return {};
      const keep = { ...a };
      wrong.forEach((w) => delete keep[w.id]);
      return keep;
    });
    setIdx(0);
    setValue("");
    setSaved(null);
    setRound((r) => r + 1);
  };

  if (done) {
    const total = guide.quiz.length;
    const pct = Math.round((allCorrect / total) * 100);
    const wrong = total - allCorrect;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 text-center">
        <Confetti fire={burst} />
        <Trophy className={clsx("mx-auto", pct >= 80 ? "text-accent-deep" : "text-parchment-faint")} size={32} />
        <p className="mt-2 font-serif text-5xl">{pct}%</p>
        <p className="mt-1 text-parchment-dim">
          {allCorrect} de {total} correctas · {pct >= 80 ? "¡Guía completada!" : "Necesitas 80 % para completarla"}
        </p>
        <div className="mx-auto mt-4 max-w-xs">
          <ProgressBar value={allCorrect / total} />
        </div>
        {saved !== null && <p className="mt-3 text-xs text-parchment-faint">Puntaje guardado en este dispositivo.</p>}
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {wrong > 0 && (
            <Button onClick={() => restart(true)}>
              <RotateCcw size={16} /> Repetir solo las falladas ({wrong})
            </Button>
          )}
          <Button variant="secondary" onClick={() => restart(false)} className={wrong === 0 ? "sm:col-span-2" : ""}>
            Empezar de nuevo
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="card p-5" data-round={round}>
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={idx / pool.length} className="flex-1" />
        <span className="font-mono text-xs text-parchment-dim">
          {idx + 1}/{pool.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${round}-${q.id}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
          <p className="font-serif text-xl leading-snug">{q.q}</p>
          {q.kind === "choice" ? (
            <div className="mt-4 grid gap-2">
              {q.options.map((o, i) => {
                const picked = current?.given === String(i);
                const right = i === q.correct;
                return (
                  <button
                    key={i}
                    disabled={!!current}
                    onClick={() => answer(String(i))}
                    className={clsx(
                      "rounded-xl border px-4 py-3 text-left transition",
                      !current && "border-line bg-surface hover:border-accent/60",
                      current && right && "border-accent bg-accent-soft",
                      current && picked && !right && "border-terra bg-terra-soft",
                      current && !right && !picked && "border-line opacity-50",
                    )}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          ) : (
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (current) return next();
                if (value.trim()) answer(value);
              }}
            >
              <div className="relative flex-1">
                <input className="input pr-14" inputMode="decimal" placeholder="Tu respuesta" value={value} onChange={(e) => setValue(e.target.value)} disabled={!!current} aria-label="Respuesta" />
                {q.unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-parchment-faint">{q.unit}</span>}
              </div>
              {!current && (
                <Button type="submit" disabled={!value.trim()}>
                  Comprobar
                </Button>
              )}
            </form>
          )}

          {current && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
              <div className={clsx("flex gap-3 rounded-xl p-4 text-sm", current.correct ? "bg-accent-soft" : "bg-terra-soft")}>
                <span className={clsx("grid h-6 w-6 shrink-0 place-items-center rounded-full text-on-accent", current.correct ? "bg-accent" : "bg-terra")}>{current.correct ? <Check size={14} /> : <X size={14} />}</span>
                <div>
                  <p className="font-semibold">{current.correct ? "¡Correcto!" : q.kind === "num" ? `Era ${q.answer.toLocaleString("es")}${q.unit ? ` ${q.unit}` : ""}` : "No es esa"}</p>
                  <p className="mt-0.5 text-parchment/90">{q.why}</p>
                </div>
              </div>
              <Button full className="mt-3" onClick={next} autoFocus>
                {idx === pool.length - 1 ? "Ver resultado" : "Siguiente"}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
