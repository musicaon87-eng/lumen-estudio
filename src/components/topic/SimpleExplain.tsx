"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, ChevronDown, Lightbulb, ListOrdered, Smile, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { TopicSimple } from "@/lib/data/simple";

const KEY = "lumen-modo-facil";

/** Preferencia «Modo fácil» guardada en el dispositivo. */
export function useModoFacil(): [boolean, (v: boolean) => void] {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      setOn(localStorage.getItem(KEY) === "1");
    } catch {
      /* sin almacenamiento */
    }
  }, []);
  const set = (v: boolean) => {
    setOn(v);
    try {
      localStorage.setItem(KEY, v ? "1" : "0");
    } catch {
      /* sin almacenamiento */
    }
  };
  return [on, set];
}

export function ModoFacilSwitch({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={clsx(
        "inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition",
        on ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim hover:border-accent hover:text-accent-deep",
      )}
    >
      <Smile size={17} />
      Modo fácil
      <span className={clsx("relative h-5 w-9 rounded-full transition", on ? "bg-accent" : "bg-parchment/20")}>
        <span className={clsx("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all", on ? "left-[1.1rem]" : "left-0.5")} />
      </span>
    </button>
  );
}

function Block({ title, icon, children, tone = "accent" }: { title: string; icon: React.ReactNode; children: React.ReactNode; tone?: "accent" | "sky" | "terra" | "lavender" }) {
  const tones = {
    accent: "bg-accent-soft text-accent-deep",
    sky: "bg-sky-soft text-sky-deep",
    terra: "bg-terra-soft text-terra-deep",
    lavender: "bg-lavender-soft text-lavender-deep",
  };
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <span className={clsx("grid h-7 w-7 place-items-center rounded-lg", tones[tone])}>{icon}</span>
        {title}
      </p>
      {children}
    </div>
  );
}

/** Tarjeta «Modo fácil»: frase, analogía, 3 ideas, glosario, pasos, error común y comprobación. */
export function SimpleExplain({ data }: { data: TopicSimple }) {
  const [openTerm, setOpenTerm] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const q = data.checkQuestion;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-[1.5rem] border border-accent/40 shadow-soft"
      style={{ background: "linear-gradient(160deg, rgb(var(--accent-soft)) 0%, rgb(var(--surface)) 45%)" }}
      aria-label="Modo fácil"
    >
      {/* En una frase */}
      <div className="px-5 pb-4 pt-5">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-surface/80 px-3 py-1 text-xs font-semibold text-accent-deep">
          <Sparkles size={13} /> En una frase
        </p>
        <p className="mt-3 font-serif text-[1.35rem] leading-snug">{data.oneLiner}</p>
      </div>

      <div className="space-y-5 bg-surface/70 px-5 py-5">
        {/* Analogía */}
        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(217,180,90,0.25)] text-[#9A7426]">
              <Lightbulb size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">Piénsalo así</p>
              <p className="mt-1 leading-relaxed text-parchment/90">{data.analogy}</p>
              <p className="mt-2 text-sm text-parchment-dim">{data.analogyBreaks}</p>
            </div>
          </div>
        </div>

        {/* 3 ideas clave */}
        <Block title="Las 3 ideas clave" icon={<ListOrdered size={15} />}>
          <ol className="space-y-2">
            {data.keyIdeas.map((k, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-ink px-3 py-2.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>
                <span className="leading-relaxed">{k}</span>
              </li>
            ))}
          </ol>
        </Block>

        {/* Glosario */}
        <Block title="Palabras y símbolos nuevos (toca para ver)" icon={<span className="font-serif text-sm font-bold">Aa</span>} tone="lavender">
          <div className="flex flex-wrap gap-2">
            {data.glossary.map((g, i) => (
              <button
                key={g.term}
                onClick={() => setOpenTerm(openTerm === i ? null : i)}
                aria-expanded={openTerm === i}
                className={clsx(
                  "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-serif text-[0.95rem] transition",
                  openTerm === i ? "border-lavender bg-lavender-soft text-lavender-deep" : "border-line bg-surface hover:border-lavender",
                )}
              >
                {g.term}
                <ChevronDown size={13} className={clsx("transition", openTerm === i && "rotate-180")} />
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {openTerm !== null && (
              <motion.p
                key={openTerm}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 rounded-xl bg-lavender-soft px-4 py-2.5 text-sm text-lavender-deep"
              >
                <b className="font-serif text-base">{data.glossary[openTerm].term}</b> = {data.glossary[openTerm].meaning}
              </motion.p>
            )}
          </AnimatePresence>
        </Block>

        {/* Pasos */}
        <Block title="Cómo resolver un ejercicio típico" icon={<Check size={15} />} tone="sky">
          <ol className="relative space-y-2 border-l-2 border-dashed border-sky/50 pl-5">
            {data.steps.map((s, i) => (
              <li key={i} className="relative leading-relaxed">
                <span className="absolute -left-[1.85rem] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-sky text-[0.65rem] font-bold text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </Block>

        {/* Error común */}
        <div className="flex gap-3 rounded-2xl border border-terra/40 bg-terra-soft p-4">
          <AlertTriangle size={20} className="mt-0.5 shrink-0 text-terra-deep" />
          <div>
            <p className="text-sm font-semibold text-terra-deep">Error común</p>
            <p className="mt-1 leading-relaxed text-parchment/90">{data.commonMistake}</p>
          </div>
        </div>

        {/* Comprobación rápida */}
        <Block title="Comprueba en 10 segundos" icon={<Sparkles size={15} />}>
          <p className="mb-2 font-serif text-lg leading-snug">{q.q}</p>
          <div className="grid gap-2">
            {q.options.map((o, i) => {
              const isPicked = picked === i;
              const ok = i === q.answer;
              return (
                <button
                  key={o}
                  onClick={() => setPicked(i)}
                  disabled={picked !== null && picked === q.answer}
                  className={clsx(
                    "flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition",
                    picked === null && "border-line bg-surface hover:border-accent",
                    isPicked && ok && "border-accent bg-accent-soft text-accent-deep",
                    isPicked && !ok && "border-terra bg-terra-soft text-terra-deep",
                    picked !== null && !isPicked && "border-line bg-surface opacity-70",
                  )}
                >
                  {o}
                  {isPicked && (ok ? <Check size={16} /> : <X size={16} />)}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={clsx("mt-2 rounded-xl px-4 py-2.5 text-sm", picked === q.answer ? "bg-accent-soft text-accent-deep" : "bg-terra-soft text-terra-deep")}>
              {picked === q.answer ? "¡Bien! " : "Casi. "}
              {q.why}
              {picked !== q.answer && (
                <button onClick={() => setPicked(null)} className="ml-2 font-semibold underline">
                  Intentar otra vez
                </button>
              )}
            </motion.p>
          )}
        </Block>
      </div>
    </motion.section>
  );
}
