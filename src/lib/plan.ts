import type { Exam, SubjectId, Topic } from "./types";
import type { TopicState } from "./store";
import { getSubject } from "./data/subjects";
import { addDays, daysBetween, fromKey, toKey } from "./dates";
import { isTopicComplete, topicProgress } from "./progress";

/**
 * Plan de estudio OPCIONAL: solo se genera cuando el alumno presiona «Plan de estudio»
 * y responde el cuestionario (exámenes, temas que ya domina, días y minutos disponibles).
 * Se guarda en el store con ids (serializable) y se puede regenerar o borrar.
 */

export type TimeOfDay = "manana" | "tarde" | "noche";

export interface PlanPrefs {
  /** Exámenes incluidos (puede ser varios a la vez). */
  examIds: string[];
  /** Temas que el alumno dice que ya domina: no se programan como estudio, solo entran al repaso. */
  masteredTopicIds: string[];
  /** Días por semana disponibles para estudiar (1–7). */
  daysPerWeek: number;
  /** Minutos por día de estudio. */
  minutesPerDay: number;
  timeOfDay: TimeOfDay;
}

export interface PlanItem {
  examId: string;
  subjectId: SubjectId;
  topicId: string;
}

export interface SavedPlanDay {
  date: string; // yyyy-mm-dd
  kind: "study" | "review" | "exam";
  items: PlanItem[];
  minutes: number;
  pomodoros: number;
  note: string;
}

export interface SavedPlan {
  createdAt: string;
  prefs: PlanPrefs;
  days: SavedPlanDay[];
  /** Avisos: temas que no alcanzaron a entrar antes de su examen, etc. */
  warnings: string[];
}

export const TIME_LABEL: Record<TimeOfDay, string> = { manana: "Mañana", tarde: "Tarde", noche: "Noche" };

/** Orden en que se eligen los días de la semana según cuántos días quiere estudiar (0 = domingo). */
const WEEKDAY_ORDER = [1, 3, 5, 2, 4, 6, 0];

export function allowedWeekdays(daysPerWeek: number): Set<number> {
  const n = Math.max(1, Math.min(7, Math.round(daysPerWeek)));
  return new Set(WEEKDAY_ORDER.slice(0, n));
}

const topicMinutes = (t: Topic) => Math.round(t.minutes * (t.hard ? 1.5 : 1));

/** Temas que entran en un examen (vacío = todos los de la materia). */
export function examTopics(exam: Exam): Topic[] {
  const subject = getSubject(exam.subjectId);
  if (!subject) return [];
  return exam.topicIds.length ? subject.topics.filter((t) => exam.topicIds.includes(t.id)) : subject.topics;
}

export function generatePlan(exams: Exam[], prefs: PlanPrefs, topicsState: Record<string, TopicState>, today = new Date()): SavedPlan {
  const todayKey = toKey(today);
  const chosen = exams
    .filter((e) => prefs.examIds.includes(e.id) && e.date >= todayKey)
    .sort((a, b) => a.date.localeCompare(b.date));
  const allowed = allowedWeekdays(prefs.daysPerWeek);
  const cap = Math.max(15, prefs.minutesPerDay);
  const mastered = new Set(prefs.masteredTopicIds);
  const warnings: string[] = [];

  if (!chosen.length) return { createdAt: new Date().toISOString(), prefs, days: [], warnings: ["Elige al menos un examen próximo."] };

  // Tareas de estudio: temas pendientes de cada examen, los más difíciles y con menos avance primero.
  type Task = { exam: Exam; topic: Topic; minutes: number; deadline: string; score: number };
  const tasks: Task[] = [];
  const reviewDayFor = new Map<string, string>(); // examId → fecha de repaso
  const lastDate = chosen[chosen.length - 1].date;

  // Días disponibles (sin contar días de examen).
  const examDates = new Set(chosen.map((e) => e.date));
  const span = Math.max(0, daysBetween(today, fromKey(lastDate)));
  const available: string[] = [];
  for (let k = 0; k < span; k++) {
    const d = addDays(today, k);
    const key = toKey(d);
    if (allowed.has(d.getDay()) && !examDates.has(key)) available.push(key);
  }

  for (const exam of chosen) {
    // El último día disponible antes del examen se reserva para repaso (si hay al menos 2 días).
    const before = available.filter((d) => d < exam.date && ![...reviewDayFor.values()].includes(d));
    if (before.length >= 2) reviewDayFor.set(exam.id, before[before.length - 1]);
    const deadline = reviewDayFor.get(exam.id) ?? exam.date;
    for (const topic of examTopics(exam)) {
      if (mastered.has(topic.id) || isTopicComplete(topic, topicsState[topic.id])) continue;
      const progress = topicProgress(topic, topicsState[topic.id]);
      tasks.push({ exam, topic, minutes: Math.max(10, Math.round(topicMinutes(topic) * (1 - progress * 0.6))), deadline, score: topic.difficulty * (1 - progress) + (topic.hard ? 1 : 0) });
    }
  }

  const reviewDays = new Set(reviewDayFor.values());
  const days: SavedPlanDay[] = [];
  const pending = [...tasks];

  for (const date of available) {
    if (reviewDays.has(date)) {
      const exam = chosen.find((e) => reviewDayFor.get(e.id) === date)!;
      days.push({
        date,
        kind: "review",
        items: examTopics(exam).map((t) => ({ examId: exam.id, subjectId: exam.subjectId, topicId: t.id })),
        minutes: cap,
        pomodoros: Math.max(1, Math.round(cap / 25)),
        note: "Repaso general y Repaso Flash de todo lo que entra. Nada nuevo hoy.",
      });
      continue;
    }
    // Primero lo que vence antes (examen más cercano), luego lo más difícil.
    const usable = pending.filter((t) => t.deadline > date).sort((a, b) => a.deadline.localeCompare(b.deadline) || b.score - a.score);
    if (!usable.length) continue;
    const items: Task[] = [];
    let used = 0;
    for (const t of usable) {
      if (items.length && used + t.minutes > cap) continue;
      items.push(t);
      used += t.minutes;
      if (used >= cap) break;
    }
    items.forEach((t) => pending.splice(pending.indexOf(t), 1));
    const minutes = Math.min(cap, Math.max(used, 15));
    days.push({
      date,
      kind: "study",
      items: items.map((t) => ({ examId: t.exam.id, subjectId: t.exam.subjectId, topicId: t.topic.id })),
      minutes,
      pomodoros: Math.max(1, Math.round(minutes / 25)),
      note: items.some((t) => t.topic.hard)
        ? "Tema difícil: lee la explicación profunda y haz todos los ejercicios."
        : "Teoría + ejercicios + Repaso Flash al final.",
    });
  }

  for (const exam of chosen) days.push({ date: exam.date, kind: "exam", items: [], minutes: 0, pomodoros: 0, note: exam.title });
  days.sort((a, b) => a.date.localeCompare(b.date) || (a.kind === "exam" ? 1 : -1));

  if (pending.length) {
    const byExam = new Map<string, number>();
    pending.forEach((t) => byExam.set(t.exam.title, (byExam.get(t.exam.title) ?? 0) + 1));
    byExam.forEach((n, title) =>
      warnings.push(`No alcanzan los días para ${n} ${n === 1 ? "tema" : "temas"} de «${title}». Prueba con más días por semana o más minutos.`),
    );
  }
  if (!tasks.length) warnings.push("Ya dominas o completaste todos los temas: el plan solo tiene repasos.");

  return { createdAt: new Date().toISOString(), prefs, days, warnings };
}

/** Busca el tema de un ítem del plan. */
export function planTopic(item: PlanItem): Topic | undefined {
  return getSubject(item.subjectId)?.topics.find((t) => t.id === item.topicId);
}
