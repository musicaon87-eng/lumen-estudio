"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Box, ChevronLeft, ChevronRight, Pause, PenLine, PencilRuler, Play, RotateCcw, Ruler, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { DRAWINGS } from "@/lib/data/drawings";
import type { DrawingId } from "@/lib/types";
import { Button } from "@/components/ui";
import { ArrowDefs, Element } from "./DrawingElements";
import { DrawWithMe } from "./DrawWithMe";
import { Lamina } from "./Lamina";
import { REAL_FOR_DRAWING, REAL_INFO, RealPiece } from "@/components/real/RealPieces";

const SHEET_NO: Record<DrawingId, number> = { lineas: 1, hexagono: 2, proyecciones: 3, acotacion: 4, isometrico: 5 };

/** Dibujo técnico paso a paso: cada paso explica el trazo, la medida y la herramienta. */
export function StepDrawing({ id }: { id: DrawingId }) {
  const drawing = DRAWINGS[id];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [withMe, setWithMe] = useState(false);
  const [view, setView] = useState<"lamina" | "real">("lamina");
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

      {/* Lámina / pieza real */}
      <div className="flex justify-center px-4 pt-3">
        <div className="inline-flex rounded-full border border-line bg-surface p-1 text-sm" role="tablist">
          {(
            [
              ["lamina", "Lámina", PencilRuler],
              ["real", "Pieza real", Box],
            ] as const
          ).map(([k, label, Icon]) => (
            <button key={k} role="tab" aria-selected={view === k} onClick={() => setView(k)} className={clsx("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition", view === k ? "bg-accent-soft font-semibold text-accent-deep" : "text-parchment-dim")}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-3">
        <div className="mx-auto max-w-md rounded-xl bg-[#CFC6B6] p-1.5 shadow-soft dark:bg-[#3A3530]">
          {view === "lamina" ? (
            <Lamina viewBox={drawing.viewBox} title={drawing.title} sheetNo={SHEET_NO[id]} european={id === "proyecciones"} className="block w-full rounded-md">
              <ArrowDefs />
              {drawing.steps.slice(0, step + 1).map((s, si) =>
                s.elements.map((el, ei) => (
                  <Element key={`${si}-${ei}-${si === step ? step : "done"}`} el={el} animate={si === step} delay={si === step ? ei * 0.35 : 0} faded={si < step && el.kind === "path" && el.style === "construction"} />
                )),
              )}
            </Lamina>
          ) : (
            <RealPiece id={REAL_FOR_DRAWING[id]} className="block w-full rounded-md" />
          )}
        </div>
        {view === "real" && (
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-parchment/85">
            <b className="font-semibold text-parchment">{REAL_INFO[REAL_FOR_DRAWING[id]].title}</b> ({REAL_INFO[REAL_FOR_DRAWING[id]].material.toLowerCase()}). {REAL_INFO[REAL_FOR_DRAWING[id]].caption}
          </p>
        )}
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
