"use client";

import clsx from "clsx";
import { AlertTriangle, BookMarked, GraduationCap, RefreshCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { getSubject } from "@/lib/data/subjects";
import { fromKey, shortDate, toKey } from "@/lib/dates";
import { planTopic, TIME_LABEL, type SavedPlan, type SavedPlanDay } from "@/lib/plan";
import { isTopicComplete } from "@/lib/progress";
import { useApp } from "@/lib/store";

const KIND: Record<SavedPlanDay["kind"], { icon: typeof BookMarked; color: string; label: string }> = {
  study: { icon: BookMarked, color: "rgb(var(--accent))", label: "Estudio" },
  review: { icon: RefreshCcw, color: "rgb(var(--lavender-deep))", label: "Repaso" },
  exam: { icon: GraduationCap, color: "rgb(var(--terra-deep))", label: "Examen" },
};

/** Muestra el plan guardado (solo existe si el alumno lo pidió). */
export function PlanView({ plan, onEdit }: { plan: SavedPlan; onEdit: () => void }) {
  const topicsState = useApp((s) => s.topics);
  const setStudyPlan = useApp((s) => s.setStudyPlan);
  const today = toKey(new Date());
  const days = plan.days.filter((d) => d.date >= today);
  const { prefs } = plan;

  return (
    <article className="card overflow-hidden">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5">
        <div>
          <p className="eyebrow">Tu plan de estudio</p>
          <p className="mt-1 text-sm text-parchment-dim">
            {prefs.examIds.length} {prefs.examIds.length === 1 ? "examen" : "exámenes"} · {prefs.daysPerWeek} días/semana · {prefs.minutesPerDay} min/día ·{" "}
            {TIME_LABEL[prefs.timeOfDay].toLowerCase()}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={onEdit} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-accent/50">
            Ajustar
          </button>
          <button onClick={() => setStudyPlan(null)} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-sm text-parchment-dim hover:text-parchment" aria-label="Borrar plan">
            <Trash2 size={14} /> Borrar
          </button>
        </div>
      </header>

      {plan.warnings.length > 0 && (
        <div className="space-y-1 border-b border-line bg-terra-soft px-5 py-3 text-sm">
          {plan.warnings.map((w) => (
            <p key={w} className="flex gap-2">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-terra-deep" /> {w}
            </p>
          ))}
        </div>
      )}

      <ol className="relative m-5 space-y-3 border-l border-line pl-5">
        {days.length === 0 && <li className="text-sm text-parchment-dim">El plan ya terminó. Puedes ajustarlo o borrarlo.</li>}
        {days.map((d) => {
          const k = KIND[d.kind];
          return (
            <li key={d.date + d.kind + d.note} className="relative">
              <span className="absolute -left-[1.85rem] top-1 grid h-5 w-5 place-items-center rounded-full" style={{ background: k.color }}>
                <k.icon size={11} className="text-white" />
              </span>
              <div className={clsx("rounded-xl p-3", d.date === today ? "bg-accent/15 ring-1 ring-accent/40" : "bg-surface-2")}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {d.date === today ? "Hoy" : shortDate(fromKey(d.date))} · <span style={{ color: k.color }}>{k.label}</span>
                  </p>
                  {d.minutes > 0 && <span className="text-xs text-parchment-dim">{d.minutes} min · {d.pomodoros} {d.pomodoros === 1 ? "pomodoro" : "pomodoros"}</span>}
                </div>
                {d.kind === "study" && (
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {d.items.map((it) => {
                      const t = planTopic(it);
                      if (!t) return null;
                      const done = isTopicComplete(t, topicsState[t.id]);
                      return (
                        <li key={it.examId + it.topicId}>
                          <Link href={`/materias/${it.subjectId}/${it.topicId}`} className={clsx("underline-offset-2 hover:underline", done ? "text-parchment-faint line-through" : "text-accent-deep")}>
                            {getSubject(it.subjectId)?.name}: {t.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <p className="mt-1 text-xs text-parchment-dim">{d.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </article>
  );
}
