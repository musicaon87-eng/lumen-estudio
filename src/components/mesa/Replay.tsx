"use client";

import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { describe } from "@/lib/mesa/geometry";
import { SHEET, type MEl } from "@/lib/mesa/types";
import type { SheetMeta } from "@/lib/mesa/export";
import { PAPER } from "./paper";
import { ShapeView } from "./ShapeView";
import { SheetBackground } from "./SheetBackground";

/** «Ver paso a paso»: repite el dibujo del estudiante elemento por elemento, como un timelapse. */
export function Replay({ elements, onClose, meta = {} }: { elements: MEl[]; onClose: () => void; meta?: SheetMeta }) {
  const n = elements.length;
  const [k, setK] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!playing) return;
    if (k >= n) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setK((x) => x + 1), k === 0 ? 400 : 1000);
    return () => clearTimeout(t);
  }, [playing, k, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;
  const current = elements[k - 1];

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-md" role="dialog" aria-label="Ver paso a paso">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <p className="eyebrow">Ver paso a paso</p>
          <p className="font-serif text-lg">Así lo dibujaste</p>
        </div>
        <button onClick={onClose} className="rounded-full p-2 hover:bg-parchment/10" aria-label="Cerrar">
          <X />
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center overflow-hidden p-3">
        <svg viewBox={`0 0 ${SHEET.w} ${SHEET.h}`} className="max-h-full w-full max-w-3xl rounded-xl2 shadow-soft">
          <SheetBackground grid={false} title={meta.title} name={meta.name} sheetNo={meta.sheetNo} date={meta.date} european={meta.title?.startsWith("Vistas")} />
          {elements.slice(0, k).map((e, i) => (
            <ShapeView key={`${e.id}-${i === k - 1 ? "new" : "old"}`} s={e} animate={i === k - 1} color={i === k - 1 ? PAPER.guide : PAPER.ink} />
          ))}
        </svg>
      </div>
      <div className="mx-auto w-full max-w-3xl space-y-3 px-5 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
        <p className="min-h-[1.5rem] text-center text-sm text-parchment-dim">
          {n === 0 ? "Aún no has dibujado nada." : current ? `${k}/${n} · ${describe(current)}` : "Toca reproducir para ver tu dibujo trazo a trazo."}
        </p>
        <input type="range" min={0} max={n} value={k} onChange={(e) => (setPlaying(false), setK(Number(e.target.value)))} className="w-full" aria-label="Paso" />
        <div className="flex justify-center gap-2">
          <button onClick={() => (setK(0), setPlaying(true))} className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm">
            <RotateCcw size={16} /> Desde el inicio
          </button>
          <button onClick={() => (k >= n ? (setK(0), setPlaying(true)) : setPlaying((p) => !p))} disabled={n === 0} className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent disabled:opacity-40">
            {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? "Pausar" : "Reproducir"}
          </button>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
