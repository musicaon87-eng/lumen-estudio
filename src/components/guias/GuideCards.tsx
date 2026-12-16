"use client";

import { Check, ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import { GUIDES } from "@/lib/data/guias";
import { useGuideProgress } from "@/lib/data/guias/progress";
import { ProgressBar } from "@/components/ui";
import { GuideIcon } from "./GuideIcon";

/** Sección «Antes de empezar» de la Biblioteca. */
export function GuideCards() {
  const progress = useGuideProgress();
  const done = GUIDES.filter((g) => progress[g.id]?.completed).length;
  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl">Antes de empezar</h2>
          <p className="text-sm text-parchment-dim">Lo que conviene saber antes de las lecciones, con un test corto de repaso.</p>
        </div>
        <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-deep">
          {done}/{GUIDES.length} completadas
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {GUIDES.map((g) => {
          const p = progress[g.id];
          return (
            <Link key={g.id} href={`/biblioteca/guias/${g.id}`} className="card flex items-center gap-4 p-4 transition hover:border-accent/50">
              <GuideIcon icon={g.icon} color={g.color} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-medium leading-snug">
                  {g.title}
                  {p?.completed && <Check size={15} className="shrink-0 text-accent-deep" />}
                </span>
                <span className="mt-0.5 flex items-center gap-2 text-xs text-parchment-dim">
                  <Clock size={12} /> {g.minutes} min · {g.quiz.length} preguntas
                  {p && <span className="font-semibold text-accent-deep">· mejor {Math.round(p.best * 100)}%</span>}
                </span>
                <ProgressBar value={p?.best ?? 0} height={4} className="mt-2" color={g.color} />
              </span>
              <ChevronRight size={18} className="shrink-0 text-parchment-faint" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
