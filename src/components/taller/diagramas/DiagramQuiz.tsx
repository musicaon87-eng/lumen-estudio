"use client";

import clsx from "clsx";
import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import type { DQuiz } from "@/lib/data/taller/diagramas-circuitos";

/** Preguntas de opción múltiple con corrección inmediata y explicación. */
export function DiagramQuiz({ items }: { items: DQuiz[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  const done = picked.filter((p) => p !== null).length;
  const good = picked.filter((p, i) => p === items[i].answer).length;
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const p = picked[i];
        return (
          <div key={i} className="rounded-2xl border border-line bg-surface p-3">
            <p className="font-medium">
              {i + 1}. {it.q}
            </p>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {it.options.map((o, j) => {
                const isAns = j === it.answer;
                const chosen = p === j;
                return (
                  <button
                    key={j}
                    disabled={p !== null}
                    onClick={() => setPicked((arr) => arr.map((v, k) => (k === i ? j : v)))}
                    className={clsx(
                      "flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition",
                      p === null && "border-line hover:border-accent/60",
                      p !== null && isAns && "border-accent bg-accent-soft font-semibold text-accent-deep",
                      p !== null && chosen && !isAns && "border-terra bg-terra-soft text-terra-deep",
                      p !== null && !chosen && !isAns && "border-line opacity-60",
                    )}
                  >
                    {p !== null && isAns ? <Check size={16} /> : p !== null && chosen ? <X size={16} /> : <span className="h-4 w-4 rounded-full border border-line" />}
                    {o}
                  </button>
                );
              })}
            </div>
            {p !== null && <p className={clsx("mt-2 text-sm", p === it.answer ? "text-accent-deep" : "text-terra-deep")}>{p === it.answer ? "¡Bien! " : "Casi. "}{it.why}</p>}
          </div>
        );
      })}
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-parchment-dim">
          {done === items.length ? (
            <b className="text-parchment">
              Resultado: {good}/{items.length} {good === items.length ? "— ¡lo leíste perfecto!" : ""}
            </b>
          ) : (
            `${done}/${items.length} respondidas`
          )}
        </p>
        {done > 0 && (
          <button onClick={() => setPicked(items.map(() => null))} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm">
            <RotateCcw size={14} /> Repetir
          </button>
        )}
      </div>
    </div>
  );
}
