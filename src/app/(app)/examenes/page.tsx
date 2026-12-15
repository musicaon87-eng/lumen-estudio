"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { BedDouble, BookMarked, CalendarPlus, GraduationCap, RefreshCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button, Chip, SectionTitle } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { addDays, daysBetween, fromKey, shortDate, toKey } from "@/lib/dates";
import { buildPlan, type PlanDay } from "@/lib/plan";
import { useApp } from "@/lib/store";
import type { Exam, SubjectId } from "@/lib/types";

const KIND_STYLE: Record<PlanDay["kind"], { icon: typeof BookMarked; color: string; label: string }> = {
  study: { icon: BookMarked, color: "rgb(var(--accent))", label: "Estudio" },
  review: { icon: RefreshCcw, color: "rgb(var(--lavender-deep))", label: "Repaso general" },
  rest: { icon: BedDouble, color: "rgb(var(--accent-deep))", label: "Descanso" },
  exam: { icon: GraduationCap, color: "rgb(var(--terra-deep))", label: "Examen" },
};

function ExamForm({ onDone }: { onDone: () => void }) {
  const active = useApp((s) => s.subjects);
  const addExam = useApp((s) => s.addExam);
  const [subjectId, setSubjectId] = useState<SubjectId>(active[0]);
  const [date, setDate] = useState(toKey(addDays(new Date(), 10)));
  const [topicIds, setTopicIds] = useState<string[]>([]);
  const subject = getSubject(subjectId);

  return (
    <form
      className="card space-y-4 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!subject) return;
        const exam: Exam = {
          id: crypto.randomUUID(),
          subjectId,
          topicIds,
          date,
          title: topicIds.length === 1 ? `${subject.name}: ${subject.topics.find((t) => t.id === topicIds[0])?.title}` : `Examen de ${subject.name}`,
        };
        addExam(exam);
        onDone();
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-sm text-parchment-dim">Materia</span>
        <select
          className="input"
          value={subjectId}
          onChange={(e) => {
            setSubjectId(e.target.value as SubjectId);
            setTopicIds([]);
          }}
        >
          {active.map((id) => (
            <option key={id} value={id}>
              {getSubject(id)?.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm text-parchment-dim">Fecha del examen</span>
        <input className="input" type="date" min={toKey(new Date())} value={date} onChange={(e) => setDate(e.target.value)} required />
      </label>
      <div>
        <span className="mb-1.5 block text-sm text-parchment-dim">Temas que entran (vacío = todos)</span>
        <div className="flex flex-wrap gap-2">
          {subject?.topics.map((t) => {
            const on = topicIds.includes(t.id);
            return (
              <button
                type="button"
                key={t.id}
                onClick={() => setTopicIds((x) => (on ? x.filter((i) => i !== t.id) : [...x, t.id]))}
                className={clsx("rounded-full border px-3 py-1.5 text-sm transition", on ? "border-accent bg-accent/20 text-accent-deep" : "border-line text-parchment-dim")}
              >
                {t.title}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancelar
        </Button>
        <Button type="submit">Generar plan</Button>
      </div>
    </form>
  );
}

function ExamPlan({ exam }: { exam: Exam }) {
  const topicsState = useApp((s) => s.topics);
  const removeExam = useApp((s) => s.removeExam);
  const plan = useMemo(() => buildPlan(exam, topicsState), [exam, topicsState]);
  const subject = getSubject(exam.subjectId)!;
  const [expanded, setExpanded] = useState(true);
  const today = toKey(new Date());

  return (
    <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
      <header className="flex items-start gap-4 p-5" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${subject.accent} 21%, transparent), transparent 70%)` }}>
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-ink/50 text-center">
          <div>
            <p className="font-serif text-3xl leading-none">{plan.daysLeft}</p>
            <p className="text-[0.6rem] uppercase tracking-wider text-parchment-dim">días</p>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-xl leading-tight">{exam.title}</p>
          <p className="text-sm text-parchment-dim">{shortDate(fromKey(exam.date))}</p>
          <p className="mt-1 text-xs text-parchment-faint">
            {plan.totalPomodoros} pomodoros recomendados · {plan.priority.length} temas
          </p>
        </div>
        <button onClick={() => removeExam(exam.id)} className="rounded-full p-2 text-parchment-faint hover:bg-parchment/10 hover:text-parchment" aria-label="Eliminar examen">
          <Trash2 size={18} />
        </button>
      </header>

      <div className="border-t border-line p-5">
        <p className="eyebrow mb-3">Temas prioritarios</p>
        <div className="flex flex-wrap gap-2">
          {plan.priority.slice(0, 5).map((p, i) => (
            <Link key={p.topic.id} href={`/materias/${subject.id}/${p.topic.id}`}>
              <Chip color={i === 0 ? "rgb(var(--terra-deep))" : p.progress >= 1 ? "rgb(var(--accent-deep))" : "rgb(var(--accent-deep))"}>
                {i + 1}. {p.topic.title} · {Math.round(p.progress * 100)}%
              </Chip>
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-line p-5">
        <button className="eyebrow mb-3" onClick={() => setExpanded((e) => !e)}>
          Plan día a día {expanded ? "▾" : "▸"}
        </button>
        {expanded && (
          <ol className="relative space-y-3 border-l border-line pl-5">
            {plan.days.map((d) => {
              const k = KIND_STYLE[d.kind];
              return (
                <li key={d.date} className="relative">
                  <span className="absolute -left-[1.85rem] top-1 grid h-5 w-5 place-items-center rounded-full" style={{ background: k.color }}>
                    <k.icon size={11} className="text-parchment" />
                  </span>
                  <div className={clsx("rounded-xl p-3", d.date === today ? "bg-accent/15 ring-1 ring-accent/40" : "bg-ink/40")}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold">
                        {d.date === today ? "Hoy" : shortDate(fromKey(d.date))} · <span style={{ color: k.color }}>{k.label}</span>
                      </p>
                      {d.pomodoros > 0 && <span className="text-xs text-parchment-dim">{"🍅".repeat(d.pomodoros)}</span>}
                    </div>
                    {d.kind === "study" && (
                      <p className="mt-1 text-sm">
                        {d.topics.map((t) => (
                          <Link key={t.id} href={`/materias/${subject.id}/${t.id}`} className="mr-2 text-accent-deep underline-offset-2 hover:underline">
                            {t.title}
                          </Link>
                        ))}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-parchment-dim">{d.note}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </motion.article>
  );
}

export default function Examenes() {
  const exams = useApp((s) => s.exams);
  const [adding, setAdding] = useState(false);
  const upcoming = exams.filter((e) => daysBetween(new Date(), fromKey(e.date)) >= 0);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SectionTitle
        eyebrow="Planificación"
        title="Exámenes y plan de estudio"
        action={
          !adding && (
            <Button className="!px-3 !py-2 text-sm" onClick={() => setAdding(true)}>
              <CalendarPlus size={16} /> Agregar
            </Button>
          )
        }
      />
      {adding && <ExamForm onDone={() => setAdding(false)} />}
      {upcoming.length === 0 && !adding && (
        <div className="card p-8 text-center">
          <CalendarPlus className="mx-auto mb-3 text-accent-deep" size={32} />
          <p className="font-serif text-xl">Sin exámenes próximos</p>
          <p className="mt-1 text-sm text-parchment-dim">Agrega la fecha y los temas: calculamos los días restantes, priorizamos lo difícil y repartimos sesiones.</p>
          <Button className="mt-5" onClick={() => setAdding(true)}>
            Agregar examen
          </Button>
        </div>
      )}
      {upcoming.map((e) => (
        <ExamPlan key={e.id} exam={e} />
      ))}
    </div>
  );
}
