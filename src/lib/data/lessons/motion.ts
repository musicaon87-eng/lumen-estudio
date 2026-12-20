import type { LessonScene, SceneColor, SceneEl, TopicExtras } from "@/lib/types";

/**
 * Da vida a las escenas que no tienen ningún movimiento propio (fx):
 * - por las flechas de proceso (no de cota) viaja un punto de su mismo color, de la cola a la punta;
 * - el elemento clave (el último cuadro o punto relleno) late suavemente.
 * Las escenas que ya traen fx se dejan tal cual: ahí el movimiento está diseñado a mano.
 */
type Line = Extract<SceneEl, { t: "line" }>;

/** Solo por flechas con nombre: el punto que viaja lleva ese nombre pegado (y la flecha ya no lo repite fija). */
function travelers(els: SceneEl[]): SceneEl[] {
  const out: SceneEl[] = [];
  els.forEach((e, i) => {
    if (out.length >= 2 || e.t !== "line" || !e.arrow || e.dash || e.c === "lavender" || e.c === "gold") return;
    const a = e as Line;
    const name = (a.tag ?? a.label ?? "").trim();
    if (!/[\p{L}\p{N}]/u.test(name) || Math.hypot(a.x2 - a.x1, a.y2 - a.y1) < 28) return;
    els[i] = { ...a, label: undefined, tag: undefined };
    out.push({
      t: "circle" as const,
      cx: a.x1,
      cy: a.y1,
      r: 3.2,
      c: (a.c ?? "dim") as SceneColor,
      tag: name,
      tagAt: Math.abs(a.x2 - a.x1) >= Math.abs(a.y2 - a.y1) ? "t" : "r",
      fx: { dx: (a.x2 - a.x1) * 0.82, dy: (a.y2 - a.y1) * 0.82, dur: 1.8, ease: "linear" as const, loop: true, delay: 0.6 + out.length * 0.4 },
    });
  });
  return out;
}

function keyElement(els: SceneEl[]): number {
  for (let i = els.length - 1; i >= 0; i--) {
    const e = els[i];
    if ((e.t === "rect" && e.fill && e.label) || (e.t === "circle" && (e.fill || e.label))) return i;
  }
  return -1;
}

function animateScene(s: LessonScene): LessonScene {
  if (s.els.some((e) => e.fx)) return s;
  const els = [...s.els];
  const k = keyElement(els);
  if (k >= 0) els[k] = { ...els[k], fx: { pulse: true, delay: 1.2 } };
  els.push(...travelers(els));
  return { ...s, els };
}

export function withMotion(rec: Record<string, TopicExtras>): Record<string, TopicExtras> {
  return Object.fromEntries(Object.entries(rec).map(([id, ex]) => [id, { ...ex, lesson: ex.lesson.map(animateScene) }]));
}
