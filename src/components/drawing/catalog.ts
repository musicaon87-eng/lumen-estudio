import { CORTES_BASICO, CORTES_RETO, DRAWINGS, RETOS, type DrawStep, type Drawing } from "@/lib/data/drawings";
import { DRAWINGS_EXTRA } from "@/lib/data/drawings-extra";
import type { InstrumentKind, TrayKind } from "@/lib/mesa/instruments";
import type { DrawingId } from "@/lib/types";

const BY_TOPIC: Record<string, { basico?: Drawing; reto?: Drawing }> = {
  "dib-cortes": { basico: CORTES_BASICO, reto: CORTES_RETO },
};

/** Ejercicio básico y reto avanzado de un tema (por su DrawingId o por el id del tema). */
export function topicDrawings(id?: DrawingId | string | null, topicId?: string | null): { basico?: Drawing; reto?: Drawing } {
  const out: { basico?: Drawing; reto?: Drawing } = {};
  if (topicId) {
    if (DRAWINGS_EXTRA[topicId]) out.basico = DRAWINGS_EXTRA[topicId];
    if (DRAWINGS_EXTRA[`${topicId}-reto`]) out.reto = DRAWINGS_EXTRA[`${topicId}-reto`];
    if (BY_TOPIC[topicId]) {
      out.basico ??= BY_TOPIC[topicId].basico;
      out.reto ??= BY_TOPIC[topicId].reto;
    }
  }
  if (id) {
    if (id in DRAWINGS) {
      out.basico ??= DRAWINGS[id as DrawingId];
      out.reto ??= RETOS[id as DrawingId];
    } else if (DRAWINGS_EXTRA[id]) {
      out.basico ??= DRAWINGS_EXTRA[id];
      out.reto ??= DRAWINGS_EXTRA[`${id}-reto`];
    }
  }
  return out;
}

/** ¿El tema tiene algún ejercicio de dibujo? */
export const hasTopicDrawing = (id?: string | null, topicId?: string | null) => !!topicDrawings(id, topicId).basico;

const RE: [RegExp, TrayKind][] = [
  [/regla/i, "regla"],
  [/escuadra/i, "escuadra"],
  [/cartab[oó]n/i, "cartabon"],
  [/transportador/i, "transportador"],
  [/comp[aá]s/i, "compas"],
];

/** Instrumentos del paso: los declarados o los que menciona el texto de herramienta. */
export function stepTools(step: DrawStep): InstrumentKind[] {
  const list = step.tools ?? RE.filter(([re]) => re.test(step.tool ?? "")).map(([, k]) => k);
  return list.filter((k): k is InstrumentKind => k !== "portaminas" && k !== "goma");
}

export const unitsPerMm = (d: Drawing) => d.unitsPerMm ?? 2;
