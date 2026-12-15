"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Check, History, RotateCcw, X, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildDeck, checkInput, type DeckCard } from "@/lib/flash";
import { useApp } from "@/lib/store";
import type { Subject } from "@/lib/types";
import { Button, LinkButton, ProgressBar } from "@/components/ui";
import { Confetti, playChime } from "@/components/Celebrate";

interface Answer {
  card: DeckCard;
  correct: boolean;
  given: string;
}

export function FlashSession({ subject }: { subject: Subject }) {
  const topics = useApp((s) => s.topics);
  const boxes = useApp((s) => s.flashBoxes);
  const recordFlash = useApp((s) => s.recordFlash);

  const [seed, setSeed] = useState(0);
  // El mazo se congela al iniciar la sesión (no se recalcula al responder).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deck = useMemo(() => buildDeck(subject, topics, boxes), [subject, seed]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Answer | null>(null);
  const [combo, setCombo] = useState(0);
  const [burst, setBurst] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const saved = useRef(false);

  const card = deck.cards[idx];
  const done = idx >= deck.cards.length;

  useEffect(() => {
    if (!done && card?.q.kind === "input" && !result) inputRef.current?.focus();
  }, [idx, done, card, result]);

  useEffect(() => {
    if (done && !saved.current && answers.length) {
      saved.current = true;
      setBurst((b) => b + 1);
      playChime("success");
      recordFlash(answers.filter((a) => a.card.q.topicId !== "aritmetica").map((a) => ({ id: a.card.q.id, correct: a.correct })));
    }
  }, [done, answers, recordFlash]);

  const answer = (given: string, correct: boolean) => {
    const a = { card, correct, given };
    setResult(a);
    setAnswers((xs) => [...xs, a]);
    setCombo((c) => (correct ? c + 1 : 0));
  };

  const next = () => {
    setResult(null);
    setValue("");
    setIdx((i) => i + 1);
  };

  const restart = () => {
    saved.current = false;
    setSeed((s) => s + 1);
    setIdx(0);
    setAnswers([]);
    setResult(null);
    setValue("");
    setCombo(0);
  };

  if (!deck.cards.length) {
    return <p className="card p-6 text-parchment-dim">Aún no hay preguntas Flash para esta materia.</p>;
  }

  if (done) {
    const correct = answers.filter((a) => a.correct).length;
    const reviewAnswers = answers.filter((a) => a.card.review);
    const byTopic = Object.entries(
      answers.reduce<Record<string, { ok: number; total: number }>>((acc, a) => {
        const k = a.card.topicTitle;
        acc[k] = acc[k] ?? { ok: 0, total: 0 };
        acc[k].total++;
        if (a.correct) acc[k].ok++;
        return acc;
      }, {}),
    );
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 text-center">
        <Confetti fire={burst} />
        <p className="eyebrow">Calentamiento completado</p>
        <p className="mt-3 font-serif text-5xl text-accent-deep">
          {correct}/{answers.length}
        </p>
        <p className="mt-2 text-parchment-dim">
          {correct === answers.length ? "¡Perfecto! Tu mente está lista." : correct / answers.length >= 0.7 ? "Muy bien. Ya estás en ritmo." : "Buen calentamiento: las falladas volverán pronto para reforzarlas."}
        </p>

        <div className="mt-6 space-y-3 text-left">
          {byTopic.map(([title, r]) => (
            <div key={title}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{title}</span>
                <span className="font-mono text-parchment-dim">
                  {r.ok}/{r.total}
                </span>
              </div>
              <ProgressBar value={r.ok / r.total} color={subject.accent} />
            </div>
          ))}
        </div>

        {reviewAnswers.length > 0 && (
          <p className="mt-5 flex items-start gap-2 rounded-xl bg-lavender/20 p-3 text-left text-sm text-parchment/90">
            <History size={18} className="mt-0.5 shrink-0 text-lavender-deep" />
            Incluimos {reviewAnswers.length} preguntas de temas anteriores (repetición espaciada) para que no olvides lo que ya estudiaste.
          </p>
        )}

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <Button variant="secondary" onClick={restart}>
            <RotateCcw size={18} /> Otra ronda
          </Button>
          <LinkButton href={`/materias/${subject.id}`}>Ir a estudiar</LinkButton>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={idx / deck.cards.length} color={subject.accent} className="flex-1" />
        <span className="font-mono text-xs text-parchment-dim">
          {idx + 1}/{deck.cards.length}
        </span>
        {combo >= 2 && (
          <motion.span key={combo} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1 text-sm font-bold text-accent-deep">
            <Zap size={14} fill="currentColor" /> {combo}
          </motion.span>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 40, rotate: 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          exit={{ opacity: 0, x: -40, rotate: -1.5 }}
          transition={{ duration: 0.3 }}
          className="card-raised p-6"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-parchment/10 px-2.5 py-1 text-parchment-dim">{card.topicTitle}</span>
            {card.review && (
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender/30 px-2.5 py-1 text-lavender-deep">
                <History size={12} /> Repaso de tema anterior
              </span>
            )}
          </div>

          <p className={clsx("font-serif leading-snug", card.q.topicId === "aritmetica" ? "text-center text-5xl" : "text-2xl")}>{card.q.prompt}</p>

          <div className="mt-6">
            {card.q.kind === "input" ? (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (result) return next();
                  if (!value.trim() || card.q.kind !== "input") return;
                  answer(value, checkInput(card.q, value));
                }}
              >
                <input
                  ref={inputRef}
                  className="input text-center text-xl"
                  inputMode={/^-?\d/.test(card.q.answer) ? "decimal" : "text"}
                  autoComplete="off"
                  placeholder="Escribe tu respuesta"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  disabled={!!result}
                />
                {!result && <Button type="submit">OK</Button>}
              </form>
            ) : (
              <div className="grid gap-2">
                {card.q.options.map((opt, i) => {
                  const q = card.q as Extract<typeof card.q, { kind: "choice" }>;
                  const isCorrect = i === q.correct;
                  const isPicked = result?.given === String(i);
                  return (
                    <button
                      key={i}
                      disabled={!!result}
                      onClick={() => answer(String(i), isCorrect)}
                      className={clsx(
                        "rounded-xl border px-4 py-3 text-left transition",
                        !result && "border-line bg-ink/40 hover:border-accent/50",
                        result && isCorrect && "border-accent-deep bg-accent/30",
                        result && isPicked && !isCorrect && "border-terra-deep bg-terra/25",
                        result && !isCorrect && !isPicked && "border-line opacity-50",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {result && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <div className={clsx("flex gap-3 rounded-xl p-4 text-sm", result.correct ? "bg-accent/25" : "bg-terra/25")}>
                <span className={clsx("grid h-6 w-6 shrink-0 place-items-center rounded-full", result.correct ? "bg-accent" : "bg-terra")}>
                  {result.correct ? <Check size={14} /> : <X size={14} />}
                </span>
                <div>
                  {!result.correct && card.q.kind === "input" && (
                    <p className="mb-1">
                      Respuesta: <strong className="text-accent-deep">{card.q.answer}</strong>
                    </p>
                  )}
                  <p className="text-parchment/90">{card.q.explain}</p>
                </div>
              </div>
              <Button full className="mt-4" onClick={next} autoFocus>
                {idx === deck.cards.length - 1 ? "Ver resultados" : "Siguiente"}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <p className="mt-4 text-center text-xs text-parchment-faint">
        Son opcionales: puedes <Link href={`/materias/${subject.id}`} className="underline underline-offset-2">saltar el calentamiento</Link> cuando quieras.
      </p>
    </div>
  );
}
