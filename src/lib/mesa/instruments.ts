/**
 * Instrumentos físicos de la Mesa (regla, escuadra, cartabón, transportador, compás).
 * Todo en milímetros de la hoja. Cada instrumento tiene una posición (origen local) y un giro en grados
 * (mismo sentido que `rotate()` de SVG: positivo = horario en pantalla).
 */
import type { Pt } from "./types";

export type InstrumentKind = "regla" | "escuadra" | "cartabon" | "transportador" | "compas";
/** Objetos del estuche que no se colocan en la hoja: activan una herramienta de trazo. */
export type TrayKind = InstrumentKind | "portaminas" | "goma";

export interface Instrument {
  id: string;
  kind: InstrumentKind;
  x: number;
  y: number;
  /** grados */
  rot: number;
  /** solo compás: abertura en mm */
  open?: number;
  /** fijado con la mano: los toques pasan a la hoja (salvo el asa) */
  locked?: boolean;
}

export const TRAY: Record<TrayKind, { name: string; short: string; use: string }> = {
  regla: { name: "Regla graduada 15 cm", short: "Regla", use: "Medir y trazar rectas: apoya el portaminas en el borde graduado." },
  escuadra: { name: "Escuadra 45°", short: "Escuadra", use: "Ángulos de 45° y 90°. Deslízala sobre el cartabón para trazar paralelas y perpendiculares." },
  cartabon: { name: "Cartabón 30°/60°", short: "Cartabón", use: "Ángulos de 30°, 60° y 90°: ejes isométricos, hexágonos y paralelas." },
  transportador: { name: "Transportador 180°", short: "Transportador", use: "Medir y marcar ángulos: pon el centro en el vértice y la base sobre un lado." },
  compas: { name: "Compás", short: "Compás", use: "Pincha la aguja en el centro, abre hasta el radio y gira la cabeza para trazar." },
  portaminas: { name: "Portaminas 0,5 mm", short: "Portaminas", use: "Traza líneas: apóyalo en el borde de la regla o de las escuadras." },
  goma: { name: "Goma de borrar", short: "Goma", use: "Toca un trazo para borrarlo." },
};

/* --------------------------------------------------------------- medidas */
export const RULER = { len: 160, w: 24, zero: 5, cm: 15 };
export const ESC = { leg: 80 }; // escuadra: catetos de 80 mm
export const CART = { short: 50, long: 50 * Math.sqrt(3) }; // cartabón: 50 × 86,6 mm
export const PROT = { r: 45, base: 4 }; // transportador: radio 45 mm
export const COMPASS = { leg: 62 };

/** Vértices locales del cuerpo (polígono) de cada instrumento de borde recto. */
export function bodyPolygon(kind: Exclude<InstrumentKind, "compas" | "transportador">): Pt[] {
  if (kind === "regla") return [p(0, 0), p(RULER.len, 0), p(RULER.len, RULER.w), p(0, RULER.w)];
  if (kind === "escuadra") return [p(0, 0), p(ESC.leg, 0), p(0, -ESC.leg)];
  return [p(0, 0), p(CART.long, 0), p(0, -CART.short)];
}

/** Bordes rectos (locales) por los que se puede deslizar el portaminas. */
export function localEdges(kind: InstrumentKind): [Pt, Pt][] {
  if (kind === "compas") return [];
  if (kind === "transportador") return [[p(-PROT.r - 3, 0), p(PROT.r + 3, 0)]];
  const poly = bodyPolygon(kind);
  if (kind === "regla") return [[poly[0], poly[1]], [poly[3], poly[2]]];
  return poly.map((a, i) => [a, poly[(i + 1) % poly.length]] as [Pt, Pt]);
}

/** Punto donde se agarra para girar (local). */
export function rotateHandle(kind: InstrumentKind): Pt {
  switch (kind) {
    case "regla":
      return p(RULER.len - 8, RULER.w / 2);
    case "escuadra":
      return p(ESC.leg * 0.62, -8);
    case "cartabon":
      return p(CART.long * 0.62, -7);
    case "transportador":
      return p(0, -PROT.r - 6);
    default:
      return p(0, 0);
  }
}

/* --------------------------------------------------------------- transformaciones */
const p = (x: number, y: number): Pt => ({ x, y });
const rad = (d: number) => (d * Math.PI) / 180;

export function toWorld(ins: Pick<Instrument, "x" | "y" | "rot">, q: Pt): Pt {
  const c = Math.cos(rad(ins.rot)), s = Math.sin(rad(ins.rot));
  return { x: ins.x + q.x * c - q.y * s, y: ins.y + q.x * s + q.y * c };
}

export function toLocal(ins: Pick<Instrument, "x" | "y" | "rot">, w: Pt): Pt {
  const c = Math.cos(rad(ins.rot)), s = Math.sin(rad(ins.rot));
  const dx = w.x - ins.x, dy = w.y - ins.y;
  return { x: dx * c + dy * s, y: -dx * s + dy * c };
}

export function worldEdges(ins: Instrument): [Pt, Pt][] {
  return localEdges(ins.kind).map(([a, b]) => [toWorld(ins, a), toWorld(ins, b)] as [Pt, Pt]);
}

export const normDeg = (d: number) => ((d % 360) + 540) % 360 - 180;

/** Ángulo de giro con «tope» suave en múltiplos de 15° (como notar el clic de la escuadra). */
export function snapRotation(deg: number, step = 15, tol = 2.5) {
  const n = Math.round(deg / step) * step;
  return Math.abs(deg - n) <= tol ? n : Math.round(deg * 2) / 2;
}

/* --------------------------------------------------------------- compás */
export function compassPoints(ins: Instrument) {
  const open = ins.open ?? 30;
  const a = rad(ins.rot);
  const needle = p(ins.x, ins.y);
  const pencil = p(ins.x + open * Math.cos(a), ins.y + open * Math.sin(a));
  const half = Math.min(open / 2, COMPASS.leg - 4);
  // visto desde arriba (inclinado): la bisagra se ve más baja de lo que mide la pata
  const h = Math.min(26, Math.max(14, Math.sqrt(Math.max(16, COMPASS.leg * COMPASS.leg - half * half)) * 0.42));
  // la cabeza queda «arriba» respecto a la dirección aguja→mina
  const mid = p((needle.x + pencil.x) / 2, (needle.y + pencil.y) / 2);
  const nx = Math.sin(a), ny = -Math.cos(a);
  const hinge = p(mid.x + nx * h, mid.y + ny * h);
  const head = p(hinge.x + nx * 7, hinge.y + ny * 7);
  return { needle, pencil, hinge, head, open };
}

/* --------------------------------------------------------------- deslizar sobre el portaminas */
const segDistInfo = (q: Pt, a: Pt, b: Pt) => {
  const L2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
  const t = ((q.x - a.x) * (b.x - a.x) + (q.y - a.y) * (b.y - a.y)) / L2;
  const proj = p(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y));
  return { t, proj, d: Math.hypot(q.x - proj.x, q.y - proj.y) };
};

/**
 * Engancha un punto al borde de un instrumento (como apoyar el portaminas en la regla).
 * Si ya hay un primer punto sobre un borde, el segundo se mantiene en esa misma recta
 * y la longitud se redondea al milímetro (lo que se lee en la graduación).
 */
export function edgeSnap(raw: Pt, instruments: Instrument[], tol: number, from: Pt | null): { p: Pt; label: string; len?: number } | null {
  let best: { p: Pt; label: string; d: number; a: Pt; b: Pt } | null = null;
  for (const ins of instruments) {
    for (const [a, b] of worldEdges(ins)) {
      const info = segDistInfo(raw, a, b);
      if (info.t < -0.03 || info.t > 1.03) continue;
      if (info.d < tol && (!best || info.d < best.d)) best = { p: info.proj, label: `borde de ${TRAY[ins.kind].short.toLowerCase()}`, d: info.d, a, b };
    }
  }
  if (!best) return null;
  if (from) {
    const onSame = segDistInfo(from, best.a, best.b);
    if (onSame.d < 0.6) {
      const L = Math.hypot(best.b.x - best.a.x, best.b.y - best.a.y) || 1;
      const ux = (best.b.x - best.a.x) / L, uy = (best.b.y - best.a.y) / L;
      const along = (best.p.x - from.x) * ux + (best.p.y - from.y) * uy;
      const len = Math.round(along);
      return { p: p(from.x + ux * len, from.y + uy * len), label: best.label, len: Math.abs(len) };
    }
  }
  return { p: best.p, label: best.label };
}

/**
 * Imán entre instrumentos: si un borde del que se mueve queda casi paralelo y pegado a un borde de otro,
 * se alinea exactamente (así la escuadra «desliza» sobre el cartabón o la regla).
 */
export function magnetize(moving: Instrument, others: Instrument[]): Instrument {
  if (moving.kind === "compas") return moving;
  let best = null as { dRot: number; shift: Pt; score: number } | null;
  for (const o of others) {
    if (o.id === moving.id || o.kind === "compas") continue;
    const mine = worldEdges(moving);
    for (const [oa, ob] of worldEdges(o)) {
      const oAng = (Math.atan2(ob.y - oa.y, ob.x - oa.x) * 180) / Math.PI;
      for (let i = 0; i < mine.length; i++) {
        const [ma, mb] = mine[i];
        const mAng = (Math.atan2(mb.y - ma.y, mb.x - ma.x) * 180) / Math.PI;
        let dRot = normDeg(oAng - mAng);
        if (dRot > 90) dRot -= 180;
        if (dRot < -90) dRot += 180;
        if (Math.abs(dRot) > 4) continue;
        // tras girar, distancia perpendicular entre las rectas
        const [ra, rb] = worldEdges({ ...moving, rot: moving.rot + dRot })[i];
        const mid = p((ra.x + rb.x) / 2, (ra.y + rb.y) / 2);
        const info = segDistInfo(mid, oa, ob);
        if (info.t < -0.4 || info.t > 1.4 || info.d > 3) continue;
        const shift = p(info.proj.x - mid.x, info.proj.y - mid.y);
        const score = info.d + Math.abs(dRot) * 0.3;
        if (!best || score < best.score) best = { dRot, shift, score };
      }
    }
  }
  if (!best) return moving;
  return { ...moving, rot: moving.rot + best.dRot, x: moving.x + best.shift.x, y: moving.y + best.shift.y };
}

/** ¿El punto (mundo) cae dentro del cuerpo del instrumento? */
export function hitsBody(ins: Instrument, w: Pt): boolean {
  const q = toLocal(ins, w);
  if (ins.kind === "transportador") return q.y <= 0.5 && q.y >= -PROT.r - 1 && Math.hypot(q.x, q.y) <= PROT.r + 1;
  if (ins.kind === "compas") return false;
  const poly = bodyPolygon(ins.kind);
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if (a.y > q.y !== b.y > q.y && q.x < ((b.x - a.x) * (q.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

/** Posición inicial razonable al sacar un instrumento del estuche. */
export function defaultPlacement(kind: InstrumentKind): Omit<Instrument, "id"> {
  switch (kind) {
    case "regla":
      return { kind, x: 22, y: 112, rot: 0 };
    case "escuadra":
      return { kind, x: 22, y: 104, rot: 0 };
    case "cartabon":
      return { kind, x: 118, y: 120, rot: 0 };
    case "transportador":
      return { kind, x: 60, y: 118, rot: 0 };
    case "compas":
      return { kind, x: 105, y: 74, rot: 0, open: 30 };
  }
}
