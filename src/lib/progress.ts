import type { Subject, Topic } from "./types";
import type { TopicState } from "./store";

/** Progreso de un tema (0–1): teoría leída + ejercicios resueltos. Completar manualmente = 100 %. */
export function topicProgress(topic: Topic, state?: TopicState): number {
  if (!state) return 0;
  if (state.completed) return 1;
  const total = 1 + topic.exercises.length;
  const done = (state.theoryRead ? 1 : 0) + topic.exercises.filter((e) => state.exercises[e.id]).length;
  return done / total;
}

export function subjectProgress(subject: Subject, topics: Record<string, TopicState>): number {
  if (!subject.topics.length) return 0;
  return subject.topics.reduce((acc, t) => acc + topicProgress(t, topics[t.id]), 0) / subject.topics.length;
}

/** Índice del tema «actual»: el primero que no está terminado. */
export function currentTopicIndex(subject: Subject, topics: Record<string, TopicState>): number {
  const idx = subject.topics.findIndex((t) => topicProgress(t, topics[t.id]) < 1);
  return idx === -1 ? subject.topics.length - 1 : idx;
}

export const pct = (v: number) => `${Math.round(v * 100)}%`;
