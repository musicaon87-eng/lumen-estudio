"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Tag } from "lucide-react";
import { useState } from "react";
import { CATALOG, type ComponentId } from "@/lib/taller/catalog";
import { Protoboard } from "./Protoboard";
import { RealView } from "./RealViews";
import { SymbolView } from "./Symbols";

/** Catálogo: lista de componentes + ficha con vista real (con partes), símbolo y cómo leerlo. */
export function Catalog() {
  const [sel, setSel] = useState<ComponentId>("resistencia");
  const [labels, setLabels] = useState(true);
  const info = CATALOG.find((c) => c.id === sel)!;

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {CATALOG.map((c) => (
          <button
            key={c.id}
            onClick={() => setSel(c.id)}
            aria-pressed={sel === c.id}
            className={clsx("flex shrink-0 items-center gap-2 rounded-2xl border px-2 py-1.5 pr-3 text-sm transition", sel === c.id ? "border-accent bg-accent-soft font-medium text-accent-deep" : "border-line bg-surface text-parchment-dim hover:border-accent/50")}
          >
            <span className="grid h-8 w-10 place-items-center overflow-hidden rounded-lg bg-ink">
              {c.id === "protoboard" ? (
                <span className="grid grid-cols-4 gap-0.5">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} className="h-1 w-1 rounded-[1px] bg-parchment/50" />
                  ))}
                </span>
              ) : (
                <span className="block w-10">
                  <RealView id={c.id} />
                </span>
              )}
            </span>
            {c.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="card mt-4 overflow-hidden">
          <div className="border-b border-line px-5 py-4">
            <p className="eyebrow">{info.short}</p>
            <h3 className="font-serif text-2xl">{info.name}</h3>
          </div>
          <div className="grid gap-0 md:grid-cols-[1.4fr_1fr]">
            <div className="border-line p-4 md:border-r">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold">Cómo se ve en la realidad</p>
                {sel !== "protoboard" && (
                  <button onClick={() => setLabels((l) => !l)} className={clsx("inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs", labels ? "border-accent text-accent-deep" : "border-line text-parchment-dim")}>
                    <Tag size={12} /> {labels ? "Ocultar partes" : "Mostrar partes"}
                  </button>
                )}
              </div>
              <div className="rounded-2xl bg-ink p-2">{sel === "protoboard" ? <Protoboard /> : <RealView id={sel} labels={labels} />}</div>
            </div>
            <div className="p-4">
              <p className="mb-2 text-sm font-semibold">Símbolo en el diagrama</p>
              <div className="rounded-2xl bg-ink p-3">
                <SymbolView id={sel} />
              </div>
              <p className="mt-2 text-xs text-parchment-dim">{info.symbolNote}</p>
            </div>
          </div>
          <div className="grid gap-4 border-t border-line p-5 md:grid-cols-2">
            <div>
              <p className="flex items-center gap-1.5 font-semibold">
                <BookOpen size={16} className="text-accent-deep" /> Cómo leerlo
              </p>
              <ul className="mt-2 space-y-1.5">
                {info.read.map((t) => (
                  <li key={t} className="flex gap-2 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Para qué sirve</p>
                <p className="mt-1 text-sm leading-relaxed text-parchment/90">{info.what}</p>
              </div>
              <div className="rounded-xl bg-accent-soft px-3 py-2 text-sm">
                <span className="font-semibold text-accent-deep">Valores típicos:</span> {info.typical}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
