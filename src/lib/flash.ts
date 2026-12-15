import type { FlashQuestion, Subject } from "./types";
import { FLASH_BANK, arithmeticQuestion } from "./data/flash";
import type { TopicState } from "./store";
import { currentTopicIndex } from "./progress";

export interface DeckCard {
  q: FlashQuestion;
  /** true si la pregunta viene de un tema anterior (repaso espaciado). */
  review: boolean;
  topicTitle: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Construye un mazo de repaso con repetición espaciada (sistema Leitner simplificado):
 *  - El tema actual aporta la mayoría de preguntas.
 *  - A partir del 2º tema, se mezclan preguntas de temas anteriores; la proporción crece
 *    con el avance (20 % en el tema 2, 35 % en el 3, hasta 50 %).
 *  - Entre las de repaso se priorizan las de «caja» más baja (falladas o poco vistas).
 *  - En Cálculo se antepone un calentamiento aritmético (respuesta escrita).
 */
export function buildDeck(
  subject: Subject,
  topics: Record<string, TopicState>,
  boxes: Record<string, number>,
  size = 8,
): { cards: DeckCard[]; currentIdx: number; reviewCount: number } {
  const bank = FLASH_BANK[subject.id] ?? [];
  const currentIdx = currentTopicIndex(subject, topics);
  const title = (id: string) => subject.topics.find((t) => t.id === id)?.title ?? "Aritmética";

  const unlocked = new Set(subject.topics.slice(0, currentIdx + 1).map((t) => t.id));
  const currentId = subject.topics[currentIdx]?.id;
  const currentPool = bank.filter((q) => q.topicId === currentId);
  const prevPool = bank.filter((q) => unlocked.has(q.topicId) && q.topicId !== currentId);

  const cards: DeckCard[] = [];

  // Calentamiento aritmético para matemática.
  if (subject.id === "calculo") {
    const base = Date.now() % 100000;
    const n = currentIdx === 0 ? 4 : 3;
    for (let k = 0; k < n; k++) {
      cards.push({ q: arithmeticQuestion(base + k * 7919, Math.min(currentIdx, 2)), review: false, topicTitle: "Calentamiento aritmético" });
    }
  }

  const remaining = size - cards.length;
  const reviewRatio = currentIdx === 0 ? 0 : Math.min(0.5, 0.05 + 0.15 * currentIdx);
  const nReview = Math.min(prevPool.length, Math.round(remaining * reviewRatio));

  const weakFirst = shuffle(prevPool).sort((a, b) => (boxes[a.id] ?? 0) - (boxes[b.id] ?? 0));
  const reviewPicked = weakFirst.slice(0, nReview);

  const currentPicked = shuffle(currentPool)
    .sort((a, b) => (boxes[a.id] ?? 0) - (boxes[b.id] ?? 0))
    .slice(0, remaining - reviewPicked.length);

  // Si el tema actual tiene pocas preguntas, completa con repaso.
  const fill = weakFirst.slice(nReview, nReview + (remaining - reviewPicked.length - currentPicked.length));

  const body = shuffle([
    ...currentPicked.map((q) => ({ q, review: false, topicTitle: title(q.topicId) })),
    ...[...reviewPicked, ...fill].map((q) => ({ q, review: true, topicTitle: title(q.topicId) })),
  ]);

  return { cards: [...cards, ...body], currentIdx, reviewCount: reviewPicked.length + fill.length };
}

export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(",", ".")
    .replace(/²/g, "^2")
    .replace(/\*\*/g, "^")
    .replace(/\*/g, "");
}

export function checkInput(q: Extract<FlashQuestion, { kind: "input" }>, value: string): boolean {
  const v = normalizeAnswer(value);
  if (!v) return false;
  const expected = [q.answer, ...(q.accept ?? [])].map(normalizeAnswer);
  if (expected.includes(v)) return true;
  const n = Number(v);
  return !Number.isNaN(n) && expected.some((e) => !Number.isNaN(Number(e)) && Math.abs(Number(e) - n) < 1e-6);
}
