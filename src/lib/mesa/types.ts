/** Tipos de la Mesa de dibujo técnico. Todas las coordenadas están en milímetros (hoja A5 apaisada 210 × 148). */
export type Pt = { x: number; y: number };

/** Tipos de línea según ISO 128. */
export type LineStyle = "gruesa" | "fina" | "oculta" | "eje";

export type Shape =
  | { kind: "line"; a: Pt; b: Pt; style: LineStyle }
  | { kind: "rect"; a: Pt; b: Pt; style: LineStyle }
  | { kind: "circle"; c: Pt; r: number; style: LineStyle }
  /** Arco menor (≤ 180°): empieza en el ángulo a0 y recorre d radianes (con signo). */
  | { kind: "arc"; c: Pt; r: number; a0: number; d: number; style: LineStyle }
  /** Cota: mide de a a b; la línea de cota se desplaza `off` mm en perpendicular. */
  | { kind: "dim"; a: Pt; b: Pt; off: number; style: LineStyle };

export type MEl = Shape & { id: string };

export type Tool = "select" | "line" | "rect" | "circle" | "arc" | "dim" | "erase" | "pan";

export const SHEET = { w: 210, h: 148 };

export const STYLE_INFO: Record<LineStyle, { name: string; use: string; width: number; dash?: string }> = {
  gruesa: { name: "Continua gruesa", use: "Aristas y contornos visibles", width: 0.7 },
  fina: { name: "Continua fina", use: "Construcción, cotas, rayados", width: 0.3 },
  oculta: { name: "Discontinua", use: "Aristas ocultas", width: 0.45, dash: "3 1.5" },
  eje: { name: "Trazo y punto", use: "Ejes y centros", width: 0.3, dash: "8 1.5 1 1.5" },
};
