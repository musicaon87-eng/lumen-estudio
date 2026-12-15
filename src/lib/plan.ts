import type { Exam, Topic } from "./types";
import type { TopicState } from "./store";
import { getSubject } from "./data/subjects";
import { addDays, daysBetween, fromKey, toKey } from "./dates";
import { topicProgress } from "./progress";

export interface PlanDay {
  date: string;
  kind: "study" | "review" | "exam" | "rest";
  topics: Topic[];
  pomodoros: number;
  note: string;
}

export interface StudyPlan {
  daysLeft: number;
  priority: { topic: Topic; progress: number; score: number }[];
  days: PlanDay[];
  totalPomodoros: number;
}

/**
 * Plan simple: prioriza temas por (dificultad × lo que falta), reparte los temas en los días
 * disponibles, deja el último día para repaso general y un día de descanso cada 6.
 */
export function buildPlan(exam: Exam, topicsState: Record<string, TopicState>, today = new Date()): StudyPlan {
  const subject = getSubject(exam.subjectId)!;
  const examDate = fromKey(exam.date);
  const daysLeft = Math.max(0, daysBetween(today, examDate));

  const pool = exam.topicIds.length ? subject.topics.filter((t) => exam.topicIds.includes(t.id)) : subject.topics;
  const priority = pool
    .map((topic) => {
      const progress = topicProgress(topic, topicsState[topic.id]);
      return { topic, progress, score: topic.difficulty * (1 - progress) + (topic.hard ? 1 : 0) };
    })
    .sort((a, b) => b.score - a.score);

  const pending = priority.filter((p) => p.progress < 1);
  const days: PlanDay[] = [];

  if (daysLeft === 0) {
    days.push({ date: exam.date, kind: "exam", topics: [], pomodoros: 0, note: "¡Hoy es el examen! Repaso Flash ligero y confía en lo que estudiaste." });
    return { daysLeft, priority, days, totalPomodoros: 0 };
  }

  const studyDays: string[] = [];
  for (let k = 0; k < daysLeft; k++) {
    const d = addDays(today, k);
    const isLast = k === daysLeft - 1;
    if (!isLast && k > 0 && k % 6 === 5) {
      days.push({ date: toKey(d), kind: "rest", topics: [], pomodoros: 0, note: "Descanso: la memoria se consolida durmiendo bien." });
    } else if (isLast && daysLeft > 1) {
      days.push({ date: toKey(d), kind: "review", topics: pool, pomodoros: 3, note: "Repaso general + Repasos Flash de todos los temas. Nada nuevo hoy." });
    } else {
      studyDays.push(toKey(d));
      days.push({ date: toKey(d), kind: "study", topics: [], pomodoros: 0, note: "" });
    }
  }

  // Reparte temas pendientes (los difíciles primero) entre los días de estudio, en ronda.
  const studyEntries = days.filter((d) => d.kind === "study");
  if (studyEntries.length) {
    const list = pending.length ? pending : priority;
    list.forEach((p, idx) => {
      const day = studyEntries[idx % studyEntries.length];
      day.topics.push(p.topic);
    });
    // Si sobran días, refuerza los temas más prioritarios.
    studyEntries.forEach((d, idx) => {
      if (!d.topics.length) d.topics.push(list[idx % list.length].topic);
      const minutes = d.topics.reduce((acc, t) => acc + t.minutes * (t.hard ? 1.5 : 1), 0);
      d.pomodoros = Math.max(1, Math.min(6, Math.round(minutes / 25)));
      d.note = d.topics.some((t) => t.hard) ? "Tema difícil: usa Explicación profunda y haz todos los ejercicios." : "Teoría + ejercicios + Repaso Flash al final.";
    });
  }

  days.push({ date: exam.date, kind: "exam", topics: [], pomodoros: 0, note: "Día del examen." });
  const totalPomodoros = days.reduce((a, d) => a + d.pomodoros, 0);
  return { daysLeft, priority, days, totalPomodoros };
}
