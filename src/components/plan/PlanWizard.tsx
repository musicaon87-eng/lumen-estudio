"use client";

import clsx from "clsx";
import { Check, ChevronLeft, ChevronRight, Moon, Sun, Sunrise } from "lucide-react";
import { useMemo, useState } from "react";
import { Sheet } from "@/components/Sheet";
import { Button } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { daysBetween, fromKey, shortDate, toKey } from "@/lib/dates";
import { examTopics, generatePlan, type PlanPrefs, type TimeOfDay } from "@/lib/plan";
import { isTopicComplete } from "@/lib/progress";
import { useApp } from "@/lib/store";

const STEPS = ["Exámenes", "Lo que ya dominas", "Tu tiempo"] as const;
const TIMES: { id: TimeOfDay; label: string; icon: typeof Sun }[] = [
  { id: "manana", label: "Mañana", icon: Sunrise },
  { id: "tarde", label: "Tarde", icon: Sun },
  { id: "noche", label: "Noche", icon: Moon },
];
const MINUTES = [25, 45, 60, 90, 120];

/**
 * Cuestionario previo al plan: el plan NUNCA se crea solo.
 * 1) qué exámenes (varios a la vez), 2) qué temas ya domina (varios), 3) días/semana, minutos y horario.
 */
export function PlanWizard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const exams = useApp((s) => s.exams);
  const topicsState = useApp((s) => s.topics);
  const saved = useApp((s) => s.studyPlan);
  const masteredStore = useApp((s) => s.mastered);
  const setStudyPlan = useApp((s) => s.setStudyPlan);
  const setMastered = useApp((s) => s.setMastered);

  const today = toKey(new Date());
  const upcoming = useMemo(() => exams.filter((e) => e.date >= today), [exams, today]);

  const [step, setStep] = useState(0);
  const [examIds, setExamIds] = useState<string[]>(saved?.prefs.examIds.filter((id) => upcoming.some((e) => e.id === id)) ?? upcoming.map((e) => e.id));
  const [mastered, setMasteredLocal] = useState<string[]>(saved?.prefs.masteredTopicIds ?? masteredStore);
  const [daysPerWeek, setDays] = useState(saved?.prefs.daysPerWeek ?? 5);
  const [minutesPerDay, setMinutes] = useState(saved?.prefs.minutesPerDay ?? 60);
  const [timeOfDay, setTime] = useState<TimeOfDay>(saved?.prefs.timeOfDay ?? "tarde");

  const chosen = upcoming.filter((e) => examIds.includes(e.id));
  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const finish = () => {
    const prefs: PlanPrefs = { examIds, masteredTopicIds: mastered, daysPerWeek, minutesPerDay, timeOfDay };
    setMastered(mastered);
    setStudyPlan(generatePlan(exams, prefs, topicsState));
    setStep(0);
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title="Arma tu plan de estudio">
      {/* Pasos */}
      <ol className="mb-5 flex gap-2 text-xs">
        {STEPS.map((s, i) => (
          <li key={s} className={clsx("flex-1 rounded-full px-2 py-1.5 text-center", i === step ? "bg-accent text-on-accent font-semibold" : i < step ? "bg-accent-soft text-accent-deep" : "bg-surface-2 text-parchment-dim")}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-3">
          <p className="text-sm text-parchment-dim">¿Para qué exámenes quieres el plan? Puedes elegir varios a la vez.</p>
          {upcoming.length === 0 && <p className="rounded-xl bg-surface-2 p-4 text-sm">Primero agrega al menos un examen próximo.</p>}
          {upcoming.map((e) => {
            const on = examIds.includes(e.id);
            const s = getSubject(e.subjectId);
            return (
              <button
                key={e.id}
                type="button"
                aria-pressed={on}
                onClick={() => setExamIds((x) => toggle(x, e.id))}
                className={clsx("flex w-full items-center gap-3 rounded-xl border p-3 text-left transition", on ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/50")}
              >
                <span className={clsx("grid h-6 w-6 shrink-0 place-items-center rounded-md border", on ? "border-accent bg-accent text-on-accent" : "border-line")}>{on && <Check size={15} />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{e.title}</span>
                  <span className="block text-xs text-parchment-dim">
                    {s?.name} · {shortDate(fromKey(e.date))} · en {daysBetween(new Date(), fromKey(e.date))} días
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-parchment-dim">
            Marca los temas que <b>ya dominas</b> (puedes marcar varios). No los programamos como estudio nuevo; solo entran en el repaso.
          </p>
          {chosen.map((e) => {
            const topics = examTopics(e);
            return (
              <div key={e.id}>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold">{e.title}</p>
                  <button
                    type="button"
                    className="text-xs text-accent-deep"
                    onClick={() => {
                      const ids = topics.map((t) => t.id);
                      const all = ids.every((id) => mastered.includes(id));
                      setMasteredLocal((m) => (all ? m.filter((x) => !ids.includes(x)) : Array.from(new Set([...m, ...ids]))));
                    }}
                  >
                    {topics.every((t) => mastered.includes(t.id)) ? "Quitar todos" : "Marcar todos"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => {
                    const done = isTopicComplete(t, topicsState[t.id]);
                    const on = mastered.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        disabled={done}
                        aria-pressed={on || done}
                        onClick={() => setMasteredLocal((m) => toggle(m, t.id))}
                        className={clsx(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition",
                          done ? "border-line bg-surface-2 text-parchment-faint" : on ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim hover:border-accent/50",
                        )}
                      >
                        {(on || done) && <Check size={14} />} {t.title}
                        {done && <span className="text-[0.7rem]">(visto)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-sm font-medium">¿Cuántos días por semana puedes estudiar?</p>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button key={n} type="button" aria-pressed={daysPerWeek === n} onClick={() => setDays(n)} className={clsx("h-11 flex-1 rounded-xl border text-sm font-semibold transition", daysPerWeek === n ? "border-accent bg-accent text-on-accent" : "border-line bg-surface")}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">¿Cuánto tiempo cada día?</p>
            <div className="flex flex-wrap gap-2">
              {MINUTES.map((m) => (
                <button key={m} type="button" aria-pressed={minutesPerDay === m} onClick={() => setMinutes(m)} className={clsx("rounded-full border px-4 py-2 text-sm transition", minutesPerDay === m ? "border-accent bg-accent text-on-accent font-semibold" : "border-line bg-surface")}>
                  {m < 60 ? `${m} min` : `${m / 60} h`.replace(".5", ",5")}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">¿A qué hora estudias mejor?</p>
            <div className="grid grid-cols-3 gap-2">
              {TIMES.map((t) => (
                <button key={t.id} type="button" aria-pressed={timeOfDay === t.id} onClick={() => setTime(t.id)} className={clsx("flex flex-col items-center gap-1 rounded-xl border p-3 text-sm transition", timeOfDay === t.id ? "border-accent bg-accent-soft text-accent-deep font-semibold" : "border-line bg-surface")}>
                  <t.icon size={18} /> {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-2">
        {step === 0 ? (
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
        ) : (
          <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
            <ChevronLeft size={16} /> Atrás
          </Button>
        )}
        {step < 2 ? (
          <Button type="button" disabled={step === 0 && chosen.length === 0} onClick={() => setStep((s) => s + 1)}>
            Siguiente <ChevronRight size={16} />
          </Button>
        ) : (
          <Button type="button" onClick={finish}>
            Crear mi plan
          </Button>
        )}
      </div>
    </Sheet>
  );
}
