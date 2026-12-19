"use client";

import { ExamCalendarTree } from "@/components/scene/EntryAnims";

import clsx from "clsx";
import { motion } from "framer-motion";
import { CalendarPlus, ListChecks, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PlanView } from "@/components/plan/PlanView";
import { PlanWizard } from "@/components/plan/PlanWizard";
import { Button, Chip, SectionTitle } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { addDays, daysBetween, fromKey, shortDate, toKey } from "@/lib/dates";
import { useApp } from "@/lib/store";
import type { Exam, SubjectId } from "@/lib/types";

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
        <Button type="submit">Guardar examen</Button>
      </div>
    </form>
  );
}

function ExamCard({ exam }: { exam: Exam }) {
  const removeExam = useApp((s) => s.removeExam);
  const subject = getSubject(exam.subjectId)!;
  const daysLeft = Math.max(0, daysBetween(new Date(), fromKey(exam.date)));
  const topics = exam.topicIds.length ? subject.topics.filter((t) => exam.topicIds.includes(t.id)) : subject.topics;

  return (
    <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
      <header className="flex items-start gap-4 p-5" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${subject.accent} 21%, transparent), transparent 70%)` }}>
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-ink/50 text-center">
          <div>
            <p className="font-serif text-3xl leading-none">{daysLeft}</p>
            <p className="text-[0.6rem] uppercase tracking-wider text-parchment-dim">días</p>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-xl leading-tight">{exam.title}</p>
          <p className="text-sm text-parchment-dim">{shortDate(fromKey(exam.date))}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {topics.map((t) => (
              <Link key={t.id} href={`/materias/${subject.id}/${t.id}`}>
                <Chip>{t.title}</Chip>
              </Link>
            ))}
          </div>
        </div>
        <button onClick={() => removeExam(exam.id)} className="rounded-full p-2 text-parchment-faint hover:bg-parchment/10 hover:text-parchment" aria-label="Eliminar examen">
          <Trash2 size={18} />
        </button>
      </header>
    </motion.article>
  );
}

export default function Examenes() {
  const exams = useApp((s) => s.exams);
  const plan = useApp((s) => s.studyPlan);
  const [adding, setAdding] = useState(false);
  const [wizard, setWizard] = useState(false);
  const upcoming = exams.filter((e) => daysBetween(new Date(), fromKey(e.date)) >= 0);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SectionTitle
        eyebrow="Planificación"
        title="Exámenes"
        action={
          !adding && (
            <Button className="!px-3 !py-2 text-sm" onClick={() => setAdding(true)}>
              <CalendarPlus size={16} /> Agregar
            </Button>
          )
        }
      />
      <ExamCalendarTree exams={upcoming} />
      {adding && <ExamForm onDone={() => setAdding(false)} />}
      {upcoming.length === 0 && !adding && (
        <div className="card p-8 text-center">
          <CalendarPlus className="mx-auto mb-3 text-accent-deep" size={32} />
          <p className="font-serif text-xl">Sin exámenes próximos</p>
          <p className="mt-1 text-sm text-parchment-dim">Agrega la fecha y los temas que entran. Puedes agregar varios exámenes.</p>
          <Button className="mt-5" onClick={() => setAdding(true)}>
            Agregar examen
          </Button>
        </div>
      )}
      {upcoming.map((e) => (
        <ExamCard key={e.id} exam={e} />
      ))}

      {/* Plan de estudio: opcional, solo si el alumno lo pide */}
      {upcoming.length > 0 &&
        (plan ? (
          <PlanView plan={plan} onEdit={() => setWizard(true)} />
        ) : (
          <div className="card flex flex-wrap items-center gap-4 p-5">
            <ListChecks className="shrink-0 text-accent-deep" size={28} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">¿Quieres un plan de estudio?</p>
              <p className="text-sm text-parchment-dim">Es opcional. Antes te preguntamos qué exámenes incluir, qué temas ya dominas y cuánto tiempo tienes.</p>
            </div>
            <Button onClick={() => setWizard(true)}>Plan de estudio</Button>
          </div>
        ))}
      <PlanWizard key={wizard ? "open" : "closed"} open={wizard} onClose={() => setWizard(false)} />
    </div>
  );
}
