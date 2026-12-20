"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BookOpen, Brain, Check, Compass, Headphones, Lightbulb, Music, PencilRuler, Puzzle, Rotate3d, Sigma, Wrench } from "lucide-react";

// un ícono por pregunta (si se agregan preguntas, se repiten en orden: nunca queda una sin ícono)
const Q_ICONS = [Compass, Wrench, PencilRuler, Brain, BookOpen, Puzzle, Rotate3d, Sigma, Headphones, Lightbulb, Music];
const Q_TINTS = ["rgb(var(--accent))", "rgb(var(--sky))", "rgb(var(--terra))", "rgb(var(--lavender))", "rgb(var(--accent))", "rgb(var(--sky))", "rgb(var(--terra))", "rgb(var(--lavender))", "rgb(var(--accent))", "#D9B46B", "rgb(var(--sky))"];
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { VarkChart } from "@/components/profile/VarkChart";
import { RemiBubble, RemiCharacter } from "@/components/remi/RemiCharacter";
import { SceneSky } from "@/components/scene/SceneHero";
import { Button, ProgressBar } from "@/components/ui";
import { useHydrated } from "@/components/useHydrated";
import { GARDNER_INFO, QUIZ, VARK_INFO } from "@/lib/data/quiz";
import { useApp } from "@/lib/store";
import type { Intelligence, LearningProfile, VarkStyle } from "@/lib/types";

function computeProfile(answers: number[]): LearningProfile {
  const vark: Record<VarkStyle, number> = { V: 0, A: 0, R: 0, K: 0 };
  const gardner: Record<Intelligence, number> = { espacial: 0, logica: 0, linguistica: 0, musical: 0, corporal: 0, interpersonal: 0, intrapersonal: 0 };
  answers.forEach((a, qi) => {
    const opt = QUIZ[qi].options[a];
    if (!opt) return;
    if (opt.vark) vark[opt.vark]++;
    opt.gardner?.forEach((g) => gardner[g]++);
  });
  const sortedVark = (Object.keys(vark) as VarkStyle[]).sort((a, b) => vark[b] - vark[a]);
  const sortedG = (Object.keys(gardner) as Intelligence[]).sort((a, b) => gardner[b] - gardner[a]);
  const dominant = sortedVark[0];
  const secondary = vark[sortedVark[1]] >= vark[dominant] - 1 && vark[sortedVark[1]] > 0 ? sortedVark[1] : undefined;
  return {
    vark,
    dominant,
    secondary,
    gardner,
    strengths: sortedG.filter((g) => gardner[g] > 0).slice(0, 3),
    createdAt: new Date().toISOString(),
  };
}

export default function Cuestionario() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useApp((s) => s.user);
  const setProfile = useApp((s) => s.setProfile);
  const [answers, setAnswers] = useState<number[]>([]);
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<LearningProfile | null>(null);

  useEffect(() => {
    if (hydrated && !user) router.replace("/registro");
  }, [hydrated, user, router]);

  const q = QUIZ[idx];

  const choose = (opt: number) => {
    const next = [...answers];
    next[idx] = opt;
    setAnswers(next);
    setTimeout(() => {
      if (idx < QUIZ.length - 1) setIdx(idx + 1);
      else {
        const p = computeProfile(next);
        setProfile(p);
        setResult(p);
      }
    }, 260);
  };

  if (result) {
    const info = VARK_INFO[result.dominant];
    return (
      <main className="scene-page mx-auto max-w-lg px-6 pb-12 pt-10">
        <SceneSky />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="float-right -mt-2 ml-2">
            <RemiCharacter mood="party" pose="hop" size={92} />
          </div>
          <p className="eyebrow">Tu perfil de aprendizaje</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight">
            Eres <em style={{ color: info.color === "rgb(var(--accent))" ? "rgb(var(--accent-deep))" : info.color }}>{info.name}</em>
            {result.secondary && <span className="mt-1 block text-xl text-parchment-dim">con rasgos {VARK_INFO[result.secondary].name}</span>}
          </h1>
          <p className="mt-3 leading-relaxed text-parchment/90">{info.description}</p>

          <div className="card mt-6 p-4">
            <VarkChart vark={result.vark} />
          </div>

          <h2 className="mb-3 mt-8 font-serif text-2xl">Tus fortalezas</h2>
          <div className="space-y-3">
            {result.strengths.map((s, i) => (
              <motion.div key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="card p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-semibold">{GARDNER_INFO[s].name}</p>
                  <span className="font-mono text-xs text-accent-deep">{result.gardner[s]} pts</span>
                </div>
                <ProgressBar value={result.gardner[s] / Math.max(...Object.values(result.gardner))} />
                <p className="mt-2 text-sm text-parchment-dim">{GARDNER_INFO[s].description}</p>
              </motion.div>
            ))}
          </div>

          <h2 className="mb-3 mt-8 font-serif text-2xl">Cómo adaptaremos la app</h2>
          <ul className="space-y-2">
            {info.tips.map((t) => (
              <li key={t} className="flex gap-3 text-parchment/90">
                <Check size={18} className="mt-0.5 shrink-0 text-accent-deep" /> {t}
              </li>
            ))}
          </ul>

          <Button full className="mt-10" onClick={() => router.push("/materias/seleccion")}>
            Elegir mis materias
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="scene-page relative mx-auto flex min-h-dvh max-w-lg flex-col px-6 pb-10 pt-8">
      <SceneSky />
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="rounded-full p-2 text-parchment-dim hover:bg-parchment/10 disabled:opacity-30"
          aria-label="Pregunta anterior"
        >
          <ArrowLeft size={18} />
        </button>
        <ProgressBar value={(idx + (answers[idx] !== undefined ? 1 : 0)) / QUIZ.length} className="flex-1" />
        <span className="font-mono text-xs text-parchment-dim">
          {idx + 1}/{QUIZ.length}
        </span>
      </div>

      {/* Remi arriba a la derecha, explicando para qué son las preguntas */}
      <div className="mb-2 flex items-start justify-end gap-2">
        <RemiBubble side="right" className="max-w-[15rem] text-sm">
          {idx === 0
            ? "Estas preguntas son para conocerte: con tus respuestas armo tus clases según tu tipo de inteligencia y cómo aprendes mejor."
            : idx === QUIZ.length - 1
              ? "¡Última! Ya casi tengo tu perfil listo."
              : idx < 5
                ? "Responde con lo primero que pienses, sin miedo: no hay respuestas malas."
                : "¡Vas muy bien! Con esto adapto la teoría, los ejemplos y las actividades a ti."}
        </RemiBubble>
        <RemiCharacter mood={idx === 0 ? "wave" : idx === QUIZ.length - 1 ? "happy" : idx % 3 === 0 ? "wink" : "talk"} pose={idx % 2 ? "tilt" : "sway"} size={76} className="shrink-0" />
      </div>

      <p className="eyebrow">Paso 2 de 3 · Estilo de aprendizaje</p>

      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
          {(() => {
            const Icon = Q_ICONS[idx % Q_ICONS.length];
            const tint = Q_TINTS[idx % Q_TINTS.length];
            return (
              <span className="mt-6 grid h-14 w-14 place-items-center rounded-2xl" style={{ background: `color-mix(in srgb, ${tint} 18%, transparent)`, color: tint === "#D9B46B" ? "#9A7426" : undefined }}>
                <Icon size={26} strokeWidth={1.7} className={tint === "#D9B46B" ? "" : "text-parchment/75"} />
              </span>
            );
          })()}
          <h1 className="mt-3 font-serif text-[1.7rem] leading-snug">{q.prompt}</h1>
          <div className="mt-8 grid gap-3">
            {q.options.map((o, i) => (
              <button
                key={i}
                onClick={() => choose(i)}
                className={clsx(
                  "rounded-xl2 border px-5 py-4 text-left transition active:scale-[0.99]",
                  answers[idx] === i ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/60 hover:bg-surface-2",
                )}
              >
                {o.text}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-auto pt-8 text-center text-xs text-parchment-faint">No hay respuestas correctas: elige la que más se parezca a ti.</p>
    </main>
  );
}
