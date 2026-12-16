import type { SceneColor, SceneEl } from "@/lib/types";

/** Sistema de coordenadas matemático dentro del lienzo 320×180. */
export interface Scale {
  ox: number; // píxel del origen x
  oy: number; // píxel del origen y
  sx: number; // píxeles por unidad en x
  sy: number; // píxeles por unidad en y
}

export const P = (sc: Scale, x: number, y: number): [number, number] => [sc.ox + x * sc.sx, sc.oy - y * sc.sy];

/** Ejes con flechas y etiquetas. */
export function axes(sc: Scale, w = 250, h = 150, xl = "x", yl = "y"): SceneEl[] {
  return [
    { t: "line", x1: sc.ox - 8, y1: sc.oy, x2: sc.ox + w, y2: sc.oy, c: "dim", arrow: true },
    { t: "line", x1: sc.ox, y1: sc.oy + 8, x2: sc.ox, y2: sc.oy - h, c: "dim", arrow: true },
    { t: "text", x: sc.ox + w + 2, y: sc.oy + 14, s: xl, c: "dim", size: 11, anchor: "end" },
    { t: "text", x: sc.ox - 6, y: sc.oy - h + 4, s: yl, c: "dim", size: 11, anchor: "end" },
  ];
}

/** Curva y = f(x) entre x0 y x1. */
export function plot(f: (x: number) => number, x0: number, x1: number, sc: Scale, c: SceneColor = "sky", n = 48): SceneEl {
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    const [px, py] = P(sc, x, f(x));
    return `${i ? "L" : "M"} ${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  return { t: "path", d: pts.join(" "), c, w: 2.5 };
}

export const box = (x: number, y: number, w: number, h: number, label: string, c: SceneColor = "accent"): SceneEl => ({ t: "rect", x, y, w, h, label, c, fill: true, r: 10 });
export const arrow = (x1: number, y1: number, x2: number, y2: number, c: SceneColor = "dim", label?: string): SceneEl => ({ t: "line", x1, y1, x2, y2, c, arrow: true, label });
export const txt = (x: number, y: number, s: string, c: SceneColor = "text", size = 12, anchor: "start" | "middle" | "end" = "middle"): SceneEl => ({ t: "text", x, y, s, c, size, anchor });
/** Le agrega movimiento a un elemento: fx(box(...), { dx: 120, ease: "in", loop: true }). */
export const fx = (el: SceneEl, m: NonNullable<SceneEl["fx"]>): SceneEl => ({ ...el, fx: m });
export const F = (...parts: (string | [string, SceneColor?, string?])[]): SceneEl => ({
  t: "formula",
  parts: parts.map((p) => (typeof p === "string" ? { s: p } : { s: p[0], c: p[1], label: p[2] })),
});
