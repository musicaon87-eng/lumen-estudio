"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Box, ChevronLeft, ChevronRight, HelpCircle, Mountain, Pause, PenLine, PencilRuler, Play, RotateCcw, Ruler, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { DrawingId } from "@/lib/types";
import { TRAY } from "@/lib/mesa/instruments";
import { TrayIcon } from "@/components/mesa/tools/Tray";
import { stepTools, topicDrawings } from "./catalog";
import { Button } from "@/components/ui";
import { ArrowDefs, Element } from "./DrawingElements";
import { DrawWithMe } from "./DrawWithMe";
import { Lamina } from "./Lamina";
import { REAL_FOR_DRAWING, REAL_INFO, RealPiece } from "@/components/real/RealPieces";

const SHEET_NO: Record<string, number> = { lineas: 1, hexagono: 2, proyecciones: 3, acotacion: 4, isometrico: 5, cortes: 6 };

/**
 * Dibujo técnico paso a paso: cada paso explica el trazo, la medida exacta, por qué esa medida y qué instrumentos usar.
 * Cada tema tiene un ejercicio básico y, si existe, un reto avanzado.
 */
export function StepDrawing({ id, topicId }: { id?: DrawingId | string | null; topicId?: string | null }) {
  const { basico, reto } = topicDrawings(id, topicId);
  const [level, setLevel] = useState<"basico" | "reto">("basico");
  const drawing = (level === "reto" && reto) || basico;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [withMe, setWithMe] = useState(false);
  const [view, setView] = useState<"lamina" | "real">("lamina");
  const [mounted, setMounted] = useState(false);
  const total = drawing?.steps.length ?? 0;
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setStep(0);
    setPlaying(false);
    if (level === "reto") setView("lamina");
  }, [level]);
  useEffect(() => {
    if (!playing) return;
    if (step >= total - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), 3200);
    return () => clearTimeout(t);
  }, [playing, step, total]);

  if (!drawing) return null;
  const current = drawing.steps[Math.min(step, total - 1)];
  const realId = level === "basico" && id && id in REAL_FOR_DRAWING ? REAL_FOR_DRAWING[id as DrawingId] : null;
  const tools = stepTools(current);
  const sheetNo = SHEET_NO[(id as string) ?? ""] ?? undefined;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="min-w-0">
          <p className="eyebrow">{level === "reto" ? "Reto avanzado" : "Dibujo paso a paso"}</p>
          <p className="font-serif text-lg leading-tight">{drawing.title}</p>
        </div>
        <span className="shrink-0 rounded-full bg-parchment/10 px-3 py-1 font-mono text-xs">
          {step + 1}/{total}
        </span>
      </div>

      {/* básico / reto */}
      {reto && (
        <div className="px-4 pt-3">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface-2/60 p-1 text-sm" role="tablist" aria-label="Nivel del ejercicio">
            {(
              [
                ["basico", "Ejercicio básico", PencilRuler],
                ["reto", "Reto avanzado", Mountain],
              ] as const
            ).map(([k, label, Icon]) => (
              <button key={k} role="tab" aria-selected={level === k} onClick={() => setLevel(k)} className={clsx("inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 transition", level === k ? "bg-surface font-semibold text-accent-deep shadow-soft" : "text-parchment-dim")}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {drawing.brief && <p className="px-5 pt-3 text-sm leading-relaxed text-parchment/85">{drawing.brief}</p>}

      {/* Lámina / pieza real */}
      {realId && (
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
      )}
      <div className="p-3">
        <div className="mx-auto max-w-md rounded-xl bg-[#CFC6B6] p-1.5 shadow-soft dark:bg-[#3A3530]">
          {view === "lamina" || !realId ? (
            <Lamina key={drawing.id} viewBox={drawing.viewBox} title={drawing.title} sheetNo={sheetNo} european={id === "proyecciones"} className="block w-full rounded-md">
              <ArrowDefs />
              {drawing.steps.slice(0, step + 1).map((s, si) =>
                s.elements.map((el, ei) => (
                  <Element key={`${si}-${ei}-${si === step ? step : "done"}`} el={el} animate={si === step} delay={si === step ? ei * 0.35 : 0} faded={si < step && el.kind === "path" && el.style === "construction"} />
                )),
              )}
            </Lamina>
          ) : (
            <RealPiece id={realId} className="block w-full rounded-md" />
          )}
        </div>
        {view === "real" && realId && (
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-parchment/85">
            <b className="font-semibold text-parchment">{REAL_INFO[realId].title}</b> ({REAL_INFO[realId].material.toLowerCase()}). {REAL_INFO[realId].caption}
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
        <motion.div key={`${level}-${step}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="px-5 py-4">
          <h4 className="font-serif text-xl">
            {step + 1}. {current.title}
          </h4>
          <p className="mt-2 leading-relaxed text-parchment/90">{current.explanation}</p>
          {current.measure && (
            <div className="mt-3 rounded-xl border border-lavender/40 bg-lavender-soft px-3 py-2">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-lavender-deep">
                <Ruler size={14} /> Medida: {current.measure}
              </p>
              {current.why && (
                <p className="mt-1 flex gap-1.5 text-sm leading-snug text-parchment/85">
                  <HelpCircle size={14} className="mt-0.5 shrink-0 text-lavender-deep" /> <span>
                    <b className="font-semibold">¿Por qué?</b> {current.why}
                  </span>
                </p>
              )}
            </div>
          )}
          {(tools.length > 0 || current.tool) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-sky-deep">
                <Wrench size={12} /> Herramientas:
              </span>
              {tools.map((k) => (
                <span key={k} className="inline-flex items-center gap-1 rounded-full bg-sky-soft py-0.5 pl-1 pr-2.5 text-sky-deep">
                  <TrayIcon kind={k} size={18} /> {TRAY[k].short}
                </span>
              ))}
              {!tools.length && current.tool && <span className="rounded-full bg-sky-soft px-3 py-1 text-sky-deep">{current.tool}</span>}
            </div>
          )}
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
          <AnimatePresence>{withMe && <DrawWithMe key={drawing.id} drawing={drawing} initialStep={step} onClose={() => setWithMe(false)} />}</AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
