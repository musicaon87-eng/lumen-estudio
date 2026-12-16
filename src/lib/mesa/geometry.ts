import type { LineStyle, MEl, Pt, Shape } from "./types";

export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export const angleOf = (c: Pt, p: Pt) => Math.atan2(p.y - c.y, p.x - c.x);
export const onCircle = (c: Pt, r: number, a: number): Pt => ({ x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) });
const TAU = Math.PI * 2;

/** Normaliza un ángulo a (−π, π]. */
export function normAngle(a: number) {
  let x = ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  if (x <= -Math.PI) x += TAU;
  return x;
}

export const fmt = (n: number) => (Math.abs(n - Math.round(n)) < 0.05 ? String(Math.round(n)) : n.toFixed(1).replace(".", ","));

/** Arco menor entre dos puntos alrededor de un centro. */
export function arcFrom(c: Pt, start: Pt, end: Pt, style: LineStyle): Extract<Shape, { kind: "arc" }> {
  const a0 = angleOf(c, start);
  const d = normAngle(angleOf(c, end) - a0);
  return { kind: "arc", c, r: dist(c, start), a0, d, style };
}

export const arcStart = (s: Extract<Shape, { kind: "arc" }>) => onCircle(s.c, s.r, s.a0);
export const arcEnd = (s: Extract<Shape, { kind: "arc" }>) => onCircle(s.c, s.r, s.a0 + s.d);

/** ¿El ángulo `a` está dentro del barrido del arco? */
function inArc(s: Extract<Shape, { kind: "arc" }>, a: number) {
  const rel = normAngle(a - s.a0);
  const e = 1e-6;
  // los arcos del compás pueden barrer más de 180°: se prueba también el ángulo dado una vuelta
  return s.d >= 0 ? (rel >= -e && rel <= s.d + e) || rel + TAU <= s.d + e : (rel <= e && rel >= s.d - e) || rel - TAU >= s.d - e;
}

export function rectCorners(a: Pt, b: Pt): Pt[] {
  return [
    { x: a.x, y: a.y },
    { x: b.x, y: a.y },
    { x: b.x, y: b.y },
    { x: a.x, y: b.y },
  ];
}

/** Segmentos rectos de una figura (líneas y lados de rectángulos). */
export function segmentsOf(s: Shape): [Pt, Pt][] {
  if (s.kind === "line") return [[s.a, s.b]];
  if (s.kind === "rect") {
    const c = rectCorners(s.a, s.b);
    return c.map((p, i) => [p, c[(i + 1) % 4]] as [Pt, Pt]);
  }
  return [];
}

/* ------------------------------------------------------------ cotas */
export function dimGeometry(s: Extract<Shape, { kind: "dim" }>) {
  const L = dist(s.a, s.b) || 1;
  const u = { x: (s.b.x - s.a.x) / L, y: (s.b.y - s.a.y) / L };
  const n = { x: -u.y, y: u.x };
  const sgn = s.off >= 0 ? 1 : -1;
  const a2 = { x: s.a.x + n.x * s.off, y: s.a.y + n.y * s.off };
  const b2 = { x: s.b.x + n.x * s.off, y: s.b.y + n.y * s.off };
  const ext = (p: Pt, q: Pt): [Pt, Pt] => [
    { x: p.x + n.x * sgn * 1, y: p.y + n.y * sgn * 1 },
    { x: q.x + n.x * sgn * 2, y: q.y + n.y * sgn * 2 },
  ];
  let ang = (Math.atan2(u.y, u.x) * 180) / Math.PI;
  if (ang > 90) ang -= 180;
  if (ang <= -90) ang += 180;
  const m = mid(a2, b2);
  // texto siempre «encima» de la línea de cota (lado opuesto a la pieza)
  const textPos = { x: m.x + n.x * sgn * 1.8, y: m.y + n.y * sgn * 1.8 };
  return { L, u, n, a2, b2, extA: ext(s.a, a2), extB: ext(s.b, b2), ang, textPos, value: fmt(L) };
}

/** Desplazamiento perpendicular de un punto respecto a la recta ab. */
export function offsetFrom(a: Pt, b: Pt, p: Pt) {
  const L = dist(a, b) || 1;
  const n = { x: -(b.y - a.y) / L, y: (b.x - a.x) / L };
  return (p.x - a.x) * n.x + (p.y - a.y) * n.y;
}

/* ------------------------------------------------------- trazado SVG */
export function shapePath(s: Shape): string {
  switch (s.kind) {
    case "line":
      return `M ${s.a.x} ${s.a.y} L ${s.b.x} ${s.b.y}`;
    case "rect": {
      const x1 = Math.min(s.a.x, s.b.x), x2 = Math.max(s.a.x, s.b.x), y1 = Math.min(s.a.y, s.b.y), y2 = Math.max(s.a.y, s.b.y);
      return `M ${x1} ${y1} H ${x2} V ${y2} H ${x1} Z`;
    }
    case "circle":
      return `M ${s.c.x - s.r} ${s.c.y} A ${s.r} ${s.r} 0 1 1 ${s.c.x + s.r} ${s.c.y} A ${s.r} ${s.r} 0 1 1 ${s.c.x - s.r} ${s.c.y}`;
    case "arc": {
      const p0 = arcStart(s), p1 = arcEnd(s);
      return `M ${p0.x} ${p0.y} A ${s.r} ${s.r} 0 ${Math.abs(s.d) > Math.PI ? 1 : 0} ${s.d >= 0 ? 1 : 0} ${p1.x} ${p1.y}`;
    }
    case "dim": {
      const g = dimGeometry(s);
      return `M ${g.extA[0].x} ${g.extA[0].y} L ${g.extA[1].x} ${g.extA[1].y} M ${g.extB[0].x} ${g.extB[0].y} L ${g.extB[1].x} ${g.extB[1].y} M ${g.a2.x} ${g.a2.y} L ${g.b2.x} ${g.b2.y}`;
    }
  }
}

/* ------------------------------------------------------------ snap */
export type SnapKind = "extremo" | "centro" | "punto medio" | "intersección" | "cuadrante" | "guía" | "cuadrícula" | "libre";

function segInter(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt | null {
  const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(d) < 1e-9) return null;
  const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / d;
  const u = -((p1.x - p2.x) * (p1.y - p3.y) - (p1.y - p2.y) * (p1.x - p3.x)) / d;
  if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) return null;
  return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) };
}

function circInter(c1: Pt, r1: number, c2: Pt, r2: number): Pt[] {
  const d = dist(c1, c2);
  if (d < 1e-6 || d > r1 + r2 + 1e-6 || d < Math.abs(r1 - r2) - 1e-6) return [];
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const m = { x: c1.x + (a * (c2.x - c1.x)) / d, y: c1.y + (a * (c2.y - c1.y)) / d };
  return [
    { x: m.x + (h * (c2.y - c1.y)) / d, y: m.y - (h * (c2.x - c1.x)) / d },
    { x: m.x - (h * (c2.y - c1.y)) / d, y: m.y + (h * (c2.x - c1.x)) / d },
  ];
}

function segCircInter(p: Pt, q: Pt, c: Pt, r: number): Pt[] {
  const dx = q.x - p.x, dy = q.y - p.y;
  const fx = p.x - c.x, fy = p.y - c.y;
  const A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - r * r;
  const disc = B * B - 4 * A * C;
  if (A < 1e-9 || disc < 0) return [];
  const s = Math.sqrt(disc);
  return [(-B - s) / (2 * A), (-B + s) / (2 * A)].filter((t) => t >= -1e-6 && t <= 1 + 1e-6).map((t) => ({ x: p.x + t * dx, y: p.y + t * dy }));
}

type Round = { c: Pt; r: number; arc?: Extract<Shape, { kind: "arc" }> };
const roundOf = (s: Shape): Round | null => (s.kind === "circle" ? { c: s.c, r: s.r } : s.kind === "arc" ? { c: s.c, r: s.r, arc: s } : null);
const onRound = (rd: Round, p: Pt) => !rd.arc || inArc(rd.arc, angleOf(rd.c, p));

/** Puntos notables a los que se puede «enganchar» el cursor. */
export function snapPoints(shapes: Shape[]): { p: Pt; kind: SnapKind }[] {
  const out: { p: Pt; kind: SnapKind }[] = [];
  for (const s of shapes) {
    if (s.kind === "line") out.push({ p: s.a, kind: "extremo" }, { p: s.b, kind: "extremo" }, { p: mid(s.a, s.b), kind: "punto medio" });
    if (s.kind === "rect") {
      const c = rectCorners(s.a, s.b);
      c.forEach((p, i) => out.push({ p, kind: "extremo" }, { p: mid(p, c[(i + 1) % 4]), kind: "punto medio" }));
      out.push({ p: mid(s.a, s.b), kind: "centro" });
    }
    if (s.kind === "circle") {
      out.push({ p: s.c, kind: "centro" });
      [0, 1, 2, 3].forEach((k) => out.push({ p: onCircle(s.c, s.r, (k * Math.PI) / 2), kind: "cuadrante" }));
    }
    if (s.kind === "arc") out.push({ p: s.c, kind: "centro" }, { p: arcStart(s), kind: "extremo" }, { p: arcEnd(s), kind: "extremo" });
  }
  // intersecciones
  const segs = shapes.flatMap(segmentsOf);
  const rounds = shapes.map(roundOf).filter((r): r is Round => !!r);
  for (let i = 0; i < segs.length; i++)
    for (let j = i + 1; j < segs.length; j++) {
      const p = segInter(segs[i][0], segs[i][1], segs[j][0], segs[j][1]);
      if (p) out.push({ p, kind: "intersección" });
    }
  for (let i = 0; i < rounds.length; i++)
    for (let j = i + 1; j < rounds.length; j++)
      circInter(rounds[i].c, rounds[i].r, rounds[j].c, rounds[j].r)
        .filter((p) => onRound(rounds[i], p) && onRound(rounds[j], p))
        .forEach((p) => out.push({ p, kind: "intersección" }));
  for (const sg of segs) for (const rd of rounds) segCircInter(sg[0], sg[1], rd.c, rd.r).filter((p) => onRound(rd, p)).forEach((p) => out.push({ p, kind: "intersección" }));
  return out;
}

export function snap(
  raw: Pt,
  opts: { points: { p: Pt; kind: SnapKind }[]; guide: { p: Pt; kind: SnapKind }[]; radius: number; grid: number | null; from?: Pt | null; escuadra: boolean },
): { p: Pt; kind: SnapKind } {
  let best: { p: Pt; kind: SnapKind } | null = null;
  let bd = opts.radius;
  for (const c of [...opts.points, ...opts.guide]) {
    const d = dist(c.p, raw);
    if (d < bd) {
      bd = d;
      best = c;
    }
  }
  if (best) return best;
  if (opts.escuadra && opts.from) {
    // escuadra y cartabón: ángulos múltiplos de 15°
    const L = dist(opts.from, raw);
    const step = Math.PI / 12;
    const a = Math.round(angleOf(opts.from, raw) / step) * step;
    const len = opts.grid ? Math.max(1, Math.round(L)) : L; // con cuadrícula: mm enteros
    return { p: onCircle(opts.from, len, a), kind: "libre" };
  }
  if (opts.grid) return { p: { x: Math.round(raw.x / opts.grid) * opts.grid, y: Math.round(raw.y / opts.grid) * opts.grid }, kind: "cuadrícula" };
  return { p: raw, kind: "libre" };
}

/* ----------------------------------------------------------- selección */
function segDist(p: Pt, a: Pt, b: Pt) {
  const L2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
  if (L2 < 1e-9) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / L2));
  return dist(p, { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
}

export function distanceTo(s: Shape, p: Pt): number {
  switch (s.kind) {
    case "line":
    case "rect":
      return Math.min(...segmentsOf(s).map(([a, b]) => segDist(p, a, b)));
    case "circle":
      return Math.abs(dist(s.c, p) - s.r);
    case "arc":
      return inArc(s, angleOf(s.c, p)) ? Math.abs(dist(s.c, p) - s.r) : Math.min(dist(p, arcStart(s)), dist(p, arcEnd(s)));
    case "dim": {
      const g = dimGeometry(s);
      return Math.min(segDist(p, g.a2, g.b2), dist(p, g.textPos));
    }
  }
}

export function hitTest(els: MEl[], p: Pt, tol: number): MEl | null {
  let best: MEl | null = null;
  let bd = tol;
  for (let i = els.length - 1; i >= 0; i--) {
    const d = distanceTo(els[i], p);
    if (d < bd) {
      bd = d;
      best = els[i];
    }
  }
  return best;
}

/* --------------------------------------------- comparar con el objetivo */
export type MatchResult = "ok" | "style" | null;

function styleOk(target: LineStyle, got: LineStyle) {
  if (target === "eje" || target === "oculta") return got === target;
  if (target === "gruesa") return got === "gruesa";
  return got === "fina" || got === "gruesa";
}

const samePair = (a1: Pt, b1: Pt, a2: Pt, b2: Pt, tol: number) => (dist(a1, a2) <= tol && dist(b1, b2) <= tol) || (dist(a1, b2) <= tol && dist(b1, a2) <= tol);

/** ¿El elemento del estudiante cumple la figura objetivo? «style» = forma correcta, tipo de línea incorrecto. */
export function matchShape(el: Shape, target: Shape, tol = 2): MatchResult {
  let geom = false;
  switch (target.kind) {
    case "line":
      geom = segmentsOf(el).some(([a, b]) => samePair(a, b, target.a, target.b, tol));
      break;
    case "rect":
      geom = el.kind === "rect" && samePair(el.a, el.b, target.a, target.b, tol);
      if (!geom && el.kind === "rect") {
        const c1 = rectCorners(el.a, el.b), c2 = rectCorners(target.a, target.b);
        geom = c2.every((p) => c1.some((q) => dist(p, q) <= tol));
      }
      break;
    case "circle":
      geom = el.kind === "circle" && dist(el.c, target.c) <= tol && Math.abs(el.r - target.r) <= tol;
      break;
    case "arc":
      if (el.kind === "circle") geom = dist(el.c, target.c) <= tol && Math.abs(el.r - target.r) <= tol;
      if (el.kind === "arc") geom = dist(el.c, target.c) <= tol && Math.abs(el.r - target.r) <= tol && samePair(arcStart(el), arcEnd(el), arcStart(target), arcEnd(target), tol + 1);
      break;
    case "dim":
      geom = el.kind === "dim" && samePair(el.a, el.b, target.a, target.b, tol);
      return geom ? "ok" : null;
  }
  if (!geom) return null;
  return styleOk(target.style, el.style) ? "ok" : "style";
}

/** Para cada objetivo: el mejor resultado entre todos los elementos dibujados. */
export function evaluateTargets(els: Shape[], targets: Shape[]): MatchResult[] {
  return targets.map((t) => {
    if (t.kind === "rect") {
      // un rectángulo también vale si se dibujan sus 4 lados como líneas
      const edges = segmentsOf(t).map(([a, b]) => ({ kind: "line" as const, a, b, style: t.style }));
      const viaRect = els.map((e) => (e.kind === "rect" ? matchShape(e, t) : null));
      if (viaRect.includes("ok")) return "ok";
      const viaLines = evaluateTargets(els, edges);
      if (viaLines.every((m) => m === "ok")) return "ok";
      if (viaRect.includes("style") || viaLines.every((m) => m)) return "style";
      return null;
    }
    if (t.kind === "arc") {
      // Un arco objetivo se cumple si los arcos/circunferencias del estudiante con el mismo centro y radio
      // (dibujados con el compás, aunque giren de más) cubren sus dos extremos.
      const tol = 2;
      const same = els.filter((e): e is Extract<Shape, { kind: "arc" | "circle" }> => (e.kind === "arc" || e.kind === "circle") && dist(e.c, t.c) <= tol && Math.abs(e.r - t.r) <= tol);
      if (!same.length) return null;
      const slack = (tol + 1) / Math.max(t.r, 1);
      const covered = (pt: Pt) =>
        same.some((e) => {
          if (e.kind === "circle") return true;
          const a = angleOf(e.c, pt);
          const rel = normAngle(a - e.a0);
          if (e.d >= 0) return (rel >= -slack && rel <= e.d + slack) || (rel + 2 * Math.PI <= e.d + slack);
          return (rel <= slack && rel >= e.d - slack) || (rel - 2 * Math.PI >= e.d - slack);
        });
      if (!covered(arcStart(t)) || !covered(arcEnd(t))) return null;
      return same.some((e) => styleOk(t.style, e.style)) ? "ok" : "style";
    }
    let res: MatchResult = null;
    for (const e of els) {
      const m = matchShape(e, t);
      if (m === "ok") return "ok";
      if (m === "style") res = "style";
    }
    return res;
  });
}

export function describe(s: Shape): string {
  const st = { gruesa: "continua gruesa", fina: "continua fina", oculta: "discontinua", eje: "trazo y punto" }[s.style];
  switch (s.kind) {
    case "line":
      return `Línea de ${fmt(dist(s.a, s.b))} mm (${st})`;
    case "rect":
      return `Rectángulo ${fmt(Math.abs(s.b.x - s.a.x))} × ${fmt(Math.abs(s.b.y - s.a.y))} mm`;
    case "circle":
      return `Circunferencia r = ${fmt(s.r)} mm (${st})`;
    case "arc":
      return `Arco r = ${fmt(s.r)} mm, ${fmt((Math.abs(s.d) * 180) / Math.PI)}°`;
    case "dim":
      return `Cota de ${fmt(dist(s.a, s.b))} mm`;
  }
}
