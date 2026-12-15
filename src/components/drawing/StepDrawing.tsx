"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, PenLine, Play, RotateCcw, Ruler, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { DRAWINGS } from "@/lib/data/drawings";
import type { DrawingId } from "@/lib/types";
import { Button } from "@/components/ui";
import { ArrowDefs, Element } from "./DrawingElements";
import { DrawWithMe } from "./DrawWithMe";

/** Dibujo técnico paso a paso: cada paso explica el trazo, la medida y la herramienta. */
export function StepDrawing({ id }: { id: DrawingId }) {
  const drawing = DRAWINGS[id];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [withMe, setWithMe] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const total = drawing.steps.length;
  const current = drawing.steps[step];

  useEffect(() => {
    if (!playing) return;
    if (step >= total - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), 3200);
    return () => clearTimeout(t);
  }, [playing, step, total]);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div>
          <p className="eyebrow">Dibujo paso a paso</p>
          <p className="font-serif text-lg leading-tight">{drawing.title}</p>
        </div>
        <span className="shrink-0 rounded-full bg-parchment/10 px-3 py-1 font-mono text-xs">
          {step + 1}/{total}
        </span>
      </div>

      <div className="bg-[rgb(var(--surface))] p-2">
        <svg viewBox={drawing.viewBox} className="mx-auto w-full max-w-md">
          <ArrowDefs />
          <rect width="100%" height="100%" fill="url(#paper-grid)" />
          {drawing.steps.slice(0, step + 1).map((s, si) =>
            s.elements.map((el, ei) => (
              <Element key={`${si}-${ei}-${si === step ? step : "done"}`} el={el} animate={si === step} delay={si === step ? ei * 0.35 : 0} faded={si < step && el.kind === "path" && el.style === "construction"} />
            )),
          )}
        </svg>
      </div>

      {/* progreso de pasos */}
      <div className="flex gap-1 px-5 pt-4">
        {drawing.steps.map((_, i) => (
          <button
            key={i}
            aria-label={`Ir al paso ${i + 1}`}
            onClick={() => {
              setPlaying(false);
              setStep(i);
            }}
            className="h-1.5 flex-1 rounded-full transition"
            style={{ background: i <= step ? "rgb(var(--accent))" : "rgb(var(--text) / 0.12)" }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="px-5 py-4">
          <h4 className="font-serif text-xl">
            {step + 1}. {current.title}
          </h4>
          <p className="mt-2 leading-relaxed text-parchment/90">{current.explanation}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {current.measure && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/25 px-3 py-1 text-lavender-deep">
                <Ruler size={12} /> {current.measure}
              </span>
            )}
            {current.tool && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/30 px-3 py-1 text-sky-deep">
                <Wrench size={12} /> {current.tool}
              </span>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-4">
        <Button variant="secondary" className="!px-3" aria-label="Paso anterior" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          <ChevronLeft size={18} />
        </Button>
        <Button variant="secondary" className="!px-3" aria-label={playing ? "Pausar" : "Reproducir"} onClick={() => (step >= total - 1 ? (setStep(0), setPlaying(true)) : setPlaying((p) => !p))}>
          {playing ? <Pause size={18} /> : step >= total - 1 ? <RotateCcw size={18} /> : <Play size={18} />}
        </Button>
        <Button variant="secondary" className="!px-3" aria-label="Paso siguiente" disabled={step >= total - 1} onClick={() => setStep((s) => s + 1)}>
          <ChevronRight size={18} />
        </Button>
        <Button className="ml-auto" onClick={() => setWithMe(true)}>
          <PenLine size={18} /> Dibujar conmigo
        </Button>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>{withMe && <DrawWithMe drawingId={id} initialStep={step} onClose={() => setWithMe(false)} />}</AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
