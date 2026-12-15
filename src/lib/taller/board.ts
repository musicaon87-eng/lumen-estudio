/**
 * Modelo de la protoboard del «Arma tu circuito»: agujeros, conexiones internas,
 * piezas con patas que encajan en agujeros y cables.
 */
export const COLS = 24;
export const PITCH = 14;
export const X0 = 40;
export const BOARD_W = X0 * 2 + (COLS - 1) * PITCH;
export const BOARD_H = 254;

/** Filas de la placa: 0–1 rieles superiores, 2–6 a–e, 7–11 f–j, 12–13 rieles inferiores. */
export const ROWS: { y: number; label: string; rail?: "+" | "-"; side?: "t" | "b" }[] = [
  { y: 18, label: "riel + superior", rail: "+", side: "t" },
  { y: 32, label: "riel − superior", rail: "-", side: "t" },
  ...["a", "b", "c", "d", "e"].map((l, i) => ({ y: 58 + i * PITCH, label: l })),
  ...["f", "g", "h", "i", "j"].map((l, i) => ({ y: 142 + i * PITCH, label: l })),
  { y: 226, label: "riel + inferior", rail: "+", side: "b" },
  { y: 240, label: "riel − inferior", rail: "-", side: "b" },
];

export type HoleKey = string; // "c:r"
export const hk = (c: number, r: number): HoleKey => `${c}:${r}`;
export const parseHole = (k: HoleKey) => {
  const [c, r] = k.split(":").map(Number);
  return { c, r };
};
/** Coordenadas de un agujero; fuera de la placa se extrapola (para vistas previas). */
export const holeXY = (c: number, r: number) => ({
  x: X0 + c * PITCH,
  y: r < 0 ? ROWS[0].y + r * PITCH : r >= ROWS.length ? ROWS[ROWS.length - 1].y + (r - ROWS.length + 1) * PITCH : ROWS[r].y,
});
export const validHole = (c: number, r: number) => c >= 0 && c < COLS && r >= 0 && r < ROWS.length;

/** Grupo de conexión interno de un agujero (antes de sumar cables). */
export function baseNet(c: number, r: number): string {
  const row = ROWS[r];
  if (row.rail) return `riel${row.side}${row.rail}`;
  return r <= 6 ? `col${c}-sup` : `col${c}-inf`;
}

export function holeName(c: number, r: number): string {
  const row = ROWS[r];
  if (row.rail) return `${row.label}, col. ${c + 1}`;
  return `${row.label}${c + 1}`;
}

/* ------------------------------------------------------------------ piezas */
export type PartType = "bateria" | "resistencia" | "led" | "interruptor" | "pulsador" | "potenciometro" | "zumbador";
export type LedColor = "rojo" | "verde" | "azul";

export interface Part {
  id: string;
  type: PartType;
  c: number;
  r: number;
  rot: 0 | 1 | 2 | 3;
  /** V para la batería, Ω para resistencia/potenciómetro. */
  value: number;
  color?: LedColor;
  /** Interruptor cerrado / pulsador presionado. */
  on?: boolean;
  /** Posición del cursor del potenciómetro (0–1). */
  pos?: number;
  burned?: boolean;
  burnNote?: string;
}

export interface Wire {
  id: string;
  a: HoleKey;
  b: HoleKey;
  color: string;
}

export interface Build {
  parts: Part[];
  wires: Wire[];
}

export const PART_INFO: Record<PartType, { name: string; prefix: string; pins: { dc: number; dr: number; name: string }[]; defaultValue: number }> = {
  bateria: { name: "Batería", prefix: "B", pins: [{ dc: 0, dr: 0, name: "+" }, { dc: 0, dr: 1, name: "−" }], defaultValue: 9 },
  resistencia: { name: "Resistencia", prefix: "R", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 4, dr: 0, name: "pata 2" }], defaultValue: 330 },
  led: { name: "LED", prefix: "D", pins: [{ dc: 0, dr: 0, name: "ánodo (+, pata larga)" }, { dc: 1, dr: 0, name: "cátodo (−, pata corta)" }], defaultValue: 0 },
  interruptor: { name: "Interruptor", prefix: "S", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 0 },
  pulsador: { name: "Pulsador", prefix: "P", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 0 },
  potenciometro: { name: "Potenciómetro", prefix: "RV", pins: [{ dc: 0, dr: 0, name: "extremo 1" }, { dc: 1, dr: 0, name: "cursor" }, { dc: 2, dr: 0, name: "extremo 2" }], defaultValue: 10000 },
  zumbador: { name: "Zumbador", prefix: "BZ", pins: [{ dc: 0, dr: 0, name: "+" }, { dc: 2, dr: 0, name: "−" }], defaultValue: 0 },
};

export const LED_SPEC: Record<LedColor, { vf: number; hex: string; glow: string; name: string }> = {
  rojo: { vf: 2.0, hex: "#e0383a", glow: "#ff5a4f", name: "rojo" },
  verde: { vf: 2.2, hex: "#2fa45a", glow: "#53e07f", name: "verde" },
  azul: { vf: 3.0, hex: "#2f6fd6", glow: "#5aa0ff", name: "azul" },
};

/** Gira un desplazamiento (dc, dr) en pasos de 90° en sentido horario. */
export function rotate(dc: number, dr: number, rot: number) {
  let a = dc,
    b = dr;
  for (let i = 0; i < rot; i++) [a, b] = [-b, a];
  return { dc: a, dr: b };
}

export function pinHoles(p: Pick<Part, "type" | "c" | "r" | "rot">): { c: number; r: number }[] {
  return PART_INFO[p.type].pins.map((pin) => {
    const d = rotate(pin.dc, pin.dr, p.rot);
    return { c: p.c + d.dc, r: p.r + d.dr };
  });
}

export const fitsBoard = (p: Pick<Part, "type" | "c" | "r" | "rot">) => pinHoles(p).every((h) => validHole(h.c, h.r));

/** Agujeros ocupados por otras piezas y cables. */
export function occupied(build: Build, exceptPart?: string, exceptWire?: string): Set<HoleKey> {
  const s = new Set<HoleKey>();
  for (const p of build.parts) if (p.id !== exceptPart) pinHoles(p).forEach((h) => s.add(hk(h.c, h.r)));
  for (const w of build.wires) if (w.id !== exceptWire) [w.a, w.b].forEach((x) => s.add(x));
  return s;
}

export function partLabels(build: Build): Record<string, string> {
  const count: Partial<Record<PartType, number>> = {};
  const out: Record<string, string> = {};
  for (const p of build.parts) {
    count[p.type] = (count[p.type] ?? 0) + 1;
    out[p.id] = `${PART_INFO[p.type].prefix}${count[p.type]}`;
  }
  return out;
}

export const uid = () => Math.random().toString(36).slice(2, 9);

/* --------------------------------------------------------------- plantillas */
const W = (a: [number, number], b: [number, number], color = "#2f6fd6"): Wire => ({ id: uid(), a: hk(...a), b: hk(...b), color });
const RED = "#d64545";
const BLACK = "#2b2b2b";

export const TEMPLATES: { id: string; name: string; build: () => Build }[] = [
  {
    id: "led-r",
    name: "LED con resistencia",
    build: () => ({
      parts: [
        { id: uid(), type: "bateria", c: 0, r: 0, rot: 0, value: 9 },
        { id: uid(), type: "resistencia", c: 4, r: 3, rot: 0, value: 390 },
        { id: uid(), type: "led", c: 8, r: 4, rot: 0, value: 0, color: "rojo" },
      ],
      wires: [W([3, 0], [4, 2], RED), W([9, 5], [9, 1], BLACK)],
    }),
  },
  {
    id: "led-sin-r",
    name: "LED sin resistencia (¡ojo!)",
    build: () => ({
      parts: [
        { id: uid(), type: "bateria", c: 0, r: 0, rot: 0, value: 9 },
        { id: uid(), type: "led", c: 8, r: 4, rot: 0, value: 0, color: "rojo" },
      ],
      wires: [W([3, 0], [8, 2], RED), W([9, 5], [9, 1], BLACK)],
    }),
  },
  {
    id: "dos-led",
    name: "Dos LED en paralelo",
    build: () => ({
      parts: [
        { id: uid(), type: "bateria", c: 0, r: 0, rot: 0, value: 9 },
        { id: uid(), type: "resistencia", c: 4, r: 3, rot: 0, value: 180 },
        { id: uid(), type: "led", c: 8, r: 4, rot: 0, value: 0, color: "rojo" },
        { id: uid(), type: "led", c: 8, r: 5, rot: 0, value: 0, color: "verde" },
      ],
      wires: [W([3, 0], [4, 2], RED), W([9, 6], [9, 1], BLACK)],
    }),
  },
];
