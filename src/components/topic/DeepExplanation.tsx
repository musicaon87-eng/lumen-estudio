"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Compass, Sprout, Wrench } from "lucide-react";
import type { DeepExplanation as Deep } from "@/lib/types";

const PARTS = [
  { key: "origin", title: "¿De dónde sale?", icon: Sprout, color: "rgb(var(--accent-deep))" },
  { key: "why", title: "¿Por qué funciona?", icon: Compass, color: "rgb(var(--lavender-deep))" },
  { key: "useFor", title: "¿Para qué sirve?", icon: Wrench, color: "rgb(var(--accent-deep))" },
] as const;

export function DeepExplanation({ deep, open }: { deep: Deep; open: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
          <ol className="relative mt-2 space-y-4 border-l border-dashed border-line pl-6">
            {PARTS.map((p, i) => (
              <motion.li key={p.key} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }} className="relative">
                <span
                  className="absolute -left-[2.15rem] top-0 grid h-7 w-7 place-items-center rounded-full border"
                  style={{ borderColor: `color-mix(in srgb, ${p.color} 53%, transparent)`, background: `color-mix(in srgb, ${p.color} 20%, transparent)`, color: p.color }}
                >
                  <p.icon size={14} />
                </span>
                <h4 className="mb-1 font-serif text-lg" style={{ color: p.color }}>
                  {p.title}
                </h4>
                <p className="leading-relaxed text-parchment/90">{deep[p.key]}</p>
              </motion.li>
            ))}
          </ol>
          {deep.formula && (
            <div className="mt-5 rounded-xl border border-accent/25 bg-ink/50 px-4 py-3 text-center font-serif text-lg text-accent-deep">{deep.formula}</div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
