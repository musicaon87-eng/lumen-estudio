import { dist, fmt, matchShape, segmentsOf } from "./geometry";
import type { Shape } from "./types";

const lenOf = (a: { x: number; y: number }, b: { x: number; y: number }) => dist(a, b);
const angDeg = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  let d = (-Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  if (d < 0) d += 180;
  if (d >= 180) d -= 180;
  return d;
};

/**
 * Compara el último trazo con los objetivos que faltan y explica, con números, qué no coincide
 * (tolerancia de 2 mm). Devuelve null si el trazo coincide con algo o no se parece a nada.
 */
export function nearMiss(el: Shape, targets: Shape[], done: (string | null)[]): string | null {
  if (targets.some((t) => matchShape(el, t) === "ok")) return null;
  let best: { score: number; msg: string } | null = null;
  const consider = (score: number, msg: string) => {
    if (!best || score < best.score) best = { score, msg };
  };
  targets.forEach((t, i) => {
    if (done[i] === "ok") return;
    if (t.kind === "line" && el.kind === "line") {
      const lt = lenOf(t.a, t.b), le = lenOf(el.a, el.b);
      const dAng = Math.abs(angDeg(t.a, t.b) - angDeg(el.a, el.b));
      const ang = Math.min(dAng, 180 - dAng);
      const off = Math.min(dist(el.a, t.a) + dist(el.b, t.b), dist(el.a, t.b) + dist(el.b, t.a)) / 2;
      if (ang > 8 && off > 15) return;
      if (Math.abs(lt - le) > 2) consider(off + Math.abs(lt - le), `Tu línea mide ${fmt(le)} mm y debe medir ${fmt(lt)} mm (tolerancia ±2 mm).`);
      else if (ang > 1.5) consider(off + ang, `La longitud está bien (${fmt(le)} mm), pero la inclinación es ${fmt(angDeg(el.a, el.b))}° y debe ser ${fmt(angDeg(t.a, t.b))}°.`);
      else consider(off, `Medida e inclinación correctas, pero está desplazada ${fmt(off)} mm: empieza en el punto que marca la guía.`);
    }
    if (t.kind === "rect" && (el.kind === "rect" || el.kind === "line")) {
      if (el.kind === "rect") {
        const wt = Math.abs(t.b.x - t.a.x), ht = Math.abs(t.b.y - t.a.y);
        const we = Math.abs(el.b.x - el.a.x), he = Math.abs(el.b.y - el.a.y);
        if (Math.abs(wt - we) > 2 || Math.abs(ht - he) > 2) consider(Math.abs(wt - we) + Math.abs(ht - he), `Tu rectángulo es de ${fmt(we)} × ${fmt(he)} mm y debe ser de ${fmt(wt)} × ${fmt(ht)} mm.`);
        else consider(dist(el.a, t.a), "Las medidas son correctas, pero el rectángulo está desplazado: colócalo sobre la guía.");
      } else {
        // una línea suelta que forma parte del rectángulo
        const sides = segmentsOf(t);
        const okSide = sides.some(([a, b]) => matchShape(el, { kind: "line", a, b, style: t.style }) === "ok");
        if (!okSide) {
          const le = lenOf(el.a, el.b);
          const near = sides.reduce((m, [a, b]) => Math.min(m, Math.abs(lenOf(a, b) - le)), 99);
          if (near > 2) consider(near + 5, `Ese lado mide ${fmt(le)} mm; los lados de este contorno miden ${sides.map(([a, b]) => fmt(lenOf(a, b))).slice(0, 2).join(" y ")} mm.`);
        }
      }
    }
    if ((t.kind === "circle" || t.kind === "arc") && (el.kind === "circle" || el.kind === "arc")) {
      const dc = dist(el.c, t.c), dr = Math.abs(el.r - t.r);
      if (dc > 15) return;
      if (dc > 2) consider(dc + dr, `La aguja quedó ${fmt(dc)} mm fuera del centro: pínchala justo en el punto marcado.`);
      else if (dr > 2) consider(dr, `Radio ${fmt(el.r)} mm: el compás debe abrirse a ${fmt(t.r)} mm${t.kind === "circle" && t.r === 10 ? " (Ø20 ÷ 2)" : ""}.`);
      else if (t.kind === "arc") consider(5, "Centro y radio correctos: gira un poco más para que el arco corte la circunferencia por arriba y por abajo.");
    }
    if (t.kind === "dim" && el.kind === "dim") {
      const vt = lenOf(t.a, t.b), ve = lenOf(el.a, el.b);
      consider(Math.abs(vt - ve), Math.abs(vt - ve) > 1 ? `Tu cota mide ${fmt(ve)}; esta debe medir ${fmt(vt)}. Engancha los extremos a las aristas.` : "La cota mide lo correcto, pero sus extremos no están en los puntos pedidos.");
    }
  });
  return (best as { score: number; msg: string } | null)?.msg ?? null;
}
