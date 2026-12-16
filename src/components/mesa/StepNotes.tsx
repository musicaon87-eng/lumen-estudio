"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Eye, HelpCircle, Lightbulb, Ruler, Sparkles, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type { Exercise } from "@/lib/mesa/exercises";
import { TRAY, type TrayKind } from "@/lib/mesa/instruments";
import { STYLE_INFO } from "@/lib/mesa/types";
import { TrayIcon } from "./tools/Tray";

export interface StepNotesProps {
  ex: Exercise;
  stepIdx: number;
  finished: boolean;
  okCount: number;
  total: number;
  styleIssue: boolean;
  feedback: string | null;
  placed: Set<TrayKind>;
  onPlace: (k: TrayKind) => void;
  onHow: () => void;
  showGuide: boolean;
  onToggleGuide: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoto: (i: number) => void;
  /** contenido extra al terminar (botones de repetición, pieza real…) */
  finishedSlot?: React.ReactNode;
  compact?: boolean;
}

/** Enunciado con medidas exactas: qué se dibuja, a qué escala y por qué esas medidas. */
function Spec({ ex }: { ex: Exercise }) {
  const [why, setWhy] = useState(false);
  return (
    <div className="rounded-2xl border border-line bg-surface p-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-deep">
          <Ruler size={14} /> Medidas exactas
        </span>
        <span className="rounded-full bg-sky-soft px-2 py-0.5 text-[0.68rem] font-semibold text-sky-deep">Escala 1:1 · A5 210 × 148 mm</span>
      </div>
      <p className="mt-1.5 text-[0.92rem] leading-snug text-parchment">{ex.spec}</p>
      <button onClick={() => setWhy((w) => !w)} className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-parchment-dim hover:text-parchment" aria-expanded={why}>
        <HelpCircle size={13} /> ¿Por qué estas medidas? <ChevronDown size={13} className={clsx("transition", why && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {why && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-[0.85rem] leading-snug text-parchment-dim">
            <span className="block pt-1">{ex.specWhy}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Checklist({ ex, stepIdx, onGoto }: { ex: Exercise; stepIdx: number; onGoto: (i: number) => void }) {
  return (
    <ol className="space-y-1">
      {ex.steps.map((s, i) => {
        const done = i < stepIdx;
        const cur = i === stepIdx;
        return (
          <li key={i}>
            <button onClick={() => onGoto(i)} className={clsx("flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left text-[0.82rem] transition", cur ? "bg-accent-soft/70 font-semibold text-parchment" : "text-parchment-dim hover:bg-surface-2")}>
              <span className={clsx("grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.65rem] font-bold", done ? "bg-accent text-on-accent" : cur ? "border-2 border-accent text-accent-deep" : "border border-line text-parchment-faint")}>
                {done ? <Check size={11} strokeWidth={3} /> : i + 1}
              </span>
              <span className={clsx("min-w-0 flex-1 truncate", done && "line-through decoration-parchment-faint/60")}>{s.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Notas del paso: qué hacer, por qué y con qué instrumento. Se colocan fuera de la hoja
 * (al costado en escritorio, debajo del estuche en el móvil) para no tapar el dibujo.
 */
export function StepNotes(props: StepNotesProps) {
  const { ex, stepIdx, finished, okCount, total, styleIssue, feedback, placed, onPlace, onHow, showGuide, onToggleGuide, onPrev, onNext, onGoto, finishedSlot, compact } = props;
  const [open, setOpen] = useState(!compact);
  const [list, setList] = useState(false);
  const step = ex.steps[stepIdx];

  if (!ex.steps.length)
    return (
      <div className="space-y-3">
        <Spec ex={ex} />
        <div className="rounded-2xl border border-line bg-surface p-3.5 text-sm text-parchment-dim">
          <p className="font-serif text-lg text-parchment">Hoja libre</p>
          <p className="mt-1">Saca del estuche lo que necesites y dibuja como en tu mesa: apoya el portaminas en la regla, gira las escuadras y abre el compás. Tu lámina se guarda sola en este dispositivo.</p>
        </div>
      </div>
    );

  const body = finished ? (
    <div className="space-y-3">{finishedSlot}</div>
  ) : (
    step && (
      <div className="space-y-2.5">
        <div>
          <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wide text-accent-deep">Qué hacer</p>
          <p className="mt-0.5 text-[0.93rem] leading-snug text-parchment">{step.text}</p>
        </div>
        <div className="rounded-xl bg-lavender-soft/70 px-3 py-2">
          <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wide text-lavender-deep">
            <Lightbulb size={12} /> Por qué
          </p>
          <p className="mt-0.5 text-[0.85rem] leading-snug text-parchment/90">{step.why}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[0.72rem] font-medium text-parchment-dim">Usa:</span>
          {step.uses.map((k) => (
            <button
              key={k}
              onClick={() => onPlace(k)}
              title={TRAY[k].use}
              className={clsx("inline-flex h-8 items-center gap-1 rounded-full border pl-1 pr-2.5 text-xs font-medium transition", placed.has(k) ? "border-accent/60 bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment hover:border-accent/50")}
            >
              <TrayIcon kind={k} size={22} /> {TRAY[k].short}
              {placed.has(k) && <Check size={12} strokeWidth={3} />}
            </button>
          ))}
          <span className="inline-flex h-8 items-center rounded-full bg-surface-2 px-2.5 text-xs text-parchment-dim">{STYLE_INFO[step.style].name}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex flex-1 gap-0.5" aria-label={`${okCount} de ${total} trazos`}>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i < okCount ? "rgb(var(--accent))" : "rgb(var(--text) / 0.12)" }} />
            ))}
          </div>
          <span className="shrink-0 text-xs text-parchment-dim">
            {okCount}/{total} trazos
          </span>
        </div>
        {styleIssue && (
          <p className="rounded-xl bg-terra-soft px-3 py-2 text-[0.85rem] text-terra-deep">La forma está bien, pero este paso pide «{STYLE_INFO[step.style].name}». Toca la figura con Seleccionar y cambia su tipo de línea.</p>
        )}
        {feedback && !styleIssue && (
          <p className="flex gap-2 rounded-xl bg-terra-soft px-3 py-2 text-[0.85rem] leading-snug text-terra-deep">
            <TriangleAlert size={15} className="mt-0.5 shrink-0" /> {feedback}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <button onClick={onHow} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/50 bg-accent-soft px-3.5 text-[0.82rem] font-medium text-accent-deep">
            <Sparkles size={14} /> Ver cómo se hace
          </button>
          <button onClick={onToggleGuide} className={clsx("inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[0.82rem]", showGuide ? "text-parchment" : "text-parchment-faint")}>
            <Eye size={14} /> {showGuide ? "Ocultar guía" : "Mostrar guía"}
          </button>
        </div>
      </div>
    )
  );

  const header = (
    <div className="flex items-center gap-2">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent-deep">{finished ? <Check size={14} /> : stepIdx + 1}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-parchment-dim">{finished ? "Ejercicio terminado" : `Nota · paso ${stepIdx + 1} de ${ex.steps.length}`}</p>
        <p className="truncate font-serif text-[1.05rem] leading-tight">{finished ? `¡${ex.title} listo!` : step?.title}</p>
      </div>
      {!compact && !finished && (
        <div className="flex gap-1">
          <button onClick={onPrev} disabled={stepIdx === 0} className="grid h-8 w-8 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Paso anterior">
            <ChevronLeft size={16} />
          </button>
          <button onClick={onNext} className="grid h-8 w-8 place-items-center rounded-full border border-line" aria-label="Saltar paso">
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );

  if (compact)
    return (
      <div className="space-y-2">
        <div className="rounded-2xl border border-line bg-surface">
          <button onClick={() => setOpen((o) => !o)} className="w-full px-3 py-2.5 text-left" aria-expanded={open}>
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">{header}</div>
              <span className="shrink-0 text-[0.7rem] font-medium text-parchment-dim">{open ? "Ocultar" : "Ver nota"}</span>
              <ChevronDown size={18} className={clsx("shrink-0 text-parchment-dim transition", open && "rotate-180")} />
            </div>
            {!open && !finished && step && <p className="mt-1 line-clamp-2 pl-9 text-[0.8rem] leading-snug text-parchment-dim">{step.text}</p>}
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="space-y-3 px-3 pb-3">
                  {body}
                  <Spec ex={ex} />
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-2">
                    <button onClick={() => setList((l) => !l)} className="inline-flex items-center gap-1 text-xs font-medium text-parchment-dim" aria-expanded={list}>
                      Todos los pasos <ChevronDown size={13} className={clsx("transition", list && "rotate-180")} />
                    </button>
                    {!finished && (
                      <div className="flex gap-1">
                        <button onClick={onPrev} disabled={stepIdx === 0} className="grid h-8 w-8 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Paso anterior">
                          <ChevronLeft size={15} />
                        </button>
                        <button onClick={onNext} className="grid h-8 w-8 place-items-center rounded-full border border-line" aria-label="Saltar paso">
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                  {list && <Checklist ex={ex} stepIdx={stepIdx} onGoto={onGoto} />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );

  return (
    <div className="space-y-3">
      <Spec ex={ex} />
      <div className="space-y-3 rounded-2xl border border-line bg-surface p-3.5">
        {header}
        {body}
      </div>
      <div className="rounded-2xl border border-line bg-surface p-3">
        <p className="mb-1.5 px-1.5 text-xs font-semibold text-parchment-dim">Pasos del ejercicio</p>
        <Checklist ex={ex} stepIdx={stepIdx} onGoto={onGoto} />
      </div>
    </div>
  );
}
