import type { Subject, Topic } from "./types";
import type { TopicState } from "./store";

/**
 * Un tema cuenta como VISTO (completo) solo si:
 *  - se leyó la teoría, y
 *  - todos sus ejercicios se resolvieron correctamente
 *    (si el tema no tiene ejercicios, además el alumno debe confirmarlo con «Marcar como visto»).
 * Cualquier avance parcial es «En progreso» y nunca llega al 100 %.
 */
export function topicRequirements(topic: Topic, state?: TopicState) {
  const total = topic.exercises.length;
  const solved = topic.exercises.filter((e) => state?.exercises?.[e.id]).length;
  return { theory: !!state?.theoryRead, solved, total };
}

export function isTopicComplete(topic: Topic, state?: TopicState): boolean {
  if (!state) return false;
  const r = topicRequirements(topic, state);
  if (!r.theory || r.solved < r.total) return false;
  return r.total > 0 || !!state.completed;
}

/** ¿Se puede marcar a mano? (solo los temas sin ejercicios, con la teoría leída). */
export function canConfirmTopic(topic: Topic, state?: TopicState): boolean {
  return topic.exercises.length === 0 && !!state?.theoryRead;
}

export type TopicStatus = "nuevo" | "en-progreso" | "visto";

export function topicStatus(topic: Topic, state?: TopicState): TopicStatus {
  if (isTopicComplete(topic, state)) return "visto";
  const r = topicRequirements(topic, state);
  return r.theory || r.solved > 0 ? "en-progreso" : "nuevo";
}

export const STATUS_LABEL: Record<TopicStatus, string> = { nuevo: "Sin empezar", "en-progreso": "En progreso", visto: "Visto" };

/** Progreso (0–1): teoría + ejercicios. Solo llega a 1 cuando el tema está realmente completo. */
export function topicProgress(topic: Topic, state?: TopicState): number {
  if (!state) return 0;
  if (isTopicComplete(topic, state)) return 1;
  const r = topicRequirements(topic, state);
  const done = (r.theory ? 1 : 0) + r.solved;
  return Math.min(0.95, done / (1 + r.total));
}

export function subjectProgress(subject: Subject, topics: Record<string, TopicState>): number {
  if (!subject.topics.length) return 0;
  return subject.topics.reduce((acc, t) => acc + topicProgress(t, topics[t.id]), 0) / subject.topics.length;
}

/** Cantidad de temas realmente vistos (completos) de una materia. */
export function seenCount(subject: Subject, topics: Record<string, TopicState>): number {
  return subject.topics.filter((t) => isTopicComplete(t, topics[t.id])).length;
}

/** Índice del tema «actual»: el primero que no está terminado. */
export function currentTopicIndex(subject: Subject, topics: Record<string, TopicState>): number {
  const idx = subject.topics.findIndex((t) => !isTopicComplete(t, topics[t.id]));
  return idx === -1 ? subject.topics.length - 1 : idx;
}

export const pct = (v: number) => `${Math.round(v * 100)}%`;
