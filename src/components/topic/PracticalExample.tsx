"use client";

import { motion } from "framer-motion";
import { Briefcase, Check } from "lucide-react";
import { useState } from "react";
import type { PracticalExample as Ex } from "@/lib/types";

/** Ejemplo práctico resuelto paso a paso (se revela de a un paso para pensar antes de leer). */
export function PracticalExample({ example }: { example: Ex }) {
  const [shown, setShown] = useState(1);
  const all = shown > example.steps.length;
  return (
    <div className="card p-5">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra-deep">
          <Briefcase size={18} />
        </span>
        <div>
          <p className="font-serif text-xl leading-tight">{example.title}</p>
          <p className="mt-1 leading-relaxed text-parchment/90">{example.situation}</p>
        </div>
      </div>
      <ol className="mt-4 space-y-2">
        {example.steps.slice(0, shown).map((s, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 rounded-xl bg-ink px-3 py-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-semibold text-accent-deep">{i + 1}</span>
            <span className="leading-relaxed">{s}</span>
          </motion.li>
        ))}
      </ol>
      {all ? (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-accent-deep">
          <Check size={18} className="mt-0.5 shrink-0" />
          <span>
            <b>Resultado:</b> {example.result}
          </span>
        </motion.p>
      ) : (
        <button onClick={() => setShown((n) => n + 1)} className="mt-3 text-sm font-semibold text-accent-deep">
          {shown < example.steps.length ? "Siguiente paso →" : "Ver resultado →"}
        </button>
      )}
    </div>
  );
}
