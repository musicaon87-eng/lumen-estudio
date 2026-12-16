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
export type PartType =
  | "bateria"
  | "portapilas"
  | "resistencia"
  | "potenciometro"
  | "ldr"
  | "termistor"
  | "led"
  | "ledrgb"
  | "diodo"
  | "zener"
  | "transistor"
  | "interruptor"
  | "pulsador"
  | "zumbador"
  | "motor"
  | "rele"
  | "fusible"
  | "capacitor"
  | "ceramico"
  | "ic555"
  | "ic7805"
  | "logica"
  | "lm358";
export type LedColor = "rojo" | "verde" | "azul";
export type GateKind = "AND" | "NAND" | "OR";

export interface Part {
  id: string;
  type: PartType;
  c: number;
  r: number;
  rot: 0 | 1 | 2 | 3;
  /**
   * Valor principal: V (batería), celdas (portapilas), Ω (resistencia, potenciómetro, termistor a 25 °C),
   * µF (electrolítico), nF (cerámico), A (fusible), V (zener).
   */
  value: number;
  color?: LedColor;
  /** Interruptor cerrado / pulsador presionado. */
  on?: boolean;
  /** 0–1: cursor del potenciómetro, luz sobre la LDR, temperatura del termistor (0–100 °C). */
  pos?: number;
  /** Voltaje máximo de un capacitor. */
  vmax?: number;
  /** Tipo de compuerta del integrado lógico. */
  gate?: GateKind;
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

type Pin = { dc: number; dr: number; name: string };
/** Patas de un integrado DIP: 1..n/2 en la fila de abajo (izq → der), n/2+1..n arriba (der → izq). */
function dip(names: string[]): Pin[] {
  const half = names.length / 2;
  return names.map((name, i) => (i < half ? { dc: i, dr: 0, name: `${i + 1} · ${name}` } : { dc: names.length - 1 - i, dr: -1, name: `${i + 1} · ${name}` }));
}
const row = (...names: string[]) => names.map((name, i) => ({ dc: i, dr: 0, name }));

export type PartGroup = "basicos" | "sensores" | "semis" | "salidas" | "integrados";
export interface PartMeta {
  name: string;
  prefix: string;
  pins: Pin[];
  defaultValue: number;
  group: PartGroup;
  /** Integrado DIP: va a caballo sobre la canaleta central (sin girar). */
  dip?: boolean;
  /** Necesita simulación en el tiempo (capacitores, 555). */
  dynamic?: boolean;
}

export const PART_INFO: Record<PartType, PartMeta> = {
  bateria: { name: "Batería", prefix: "B", pins: [{ dc: 0, dr: 0, name: "+" }, { dc: 0, dr: 1, name: "−" }], defaultValue: 9, group: "basicos" },
  portapilas: { name: "Pilas AA", prefix: "B", pins: [{ dc: 0, dr: 0, name: "+" }, { dc: 0, dr: 1, name: "−" }], defaultValue: 4, group: "basicos" },
  resistencia: { name: "Resistencia", prefix: "R", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 4, dr: 0, name: "pata 2" }], defaultValue: 330, group: "basicos" },
  interruptor: { name: "Interruptor", prefix: "S", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 0, group: "basicos" },
  pulsador: { name: "Pulsador", prefix: "P", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 0, group: "basicos" },
  fusible: { name: "Fusible", prefix: "F", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 3, dr: 0, name: "pata 2" }], defaultValue: 0.25, group: "basicos" },
  capacitor: { name: "Capacitor electrolítico", prefix: "C", pins: [{ dc: 0, dr: 0, name: "+ (pata larga)" }, { dc: 1, dr: 0, name: "− (franja)" }], defaultValue: 100, group: "basicos", dynamic: true },
  ceramico: { name: "Capacitor cerámico", prefix: "C", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 1, dr: 0, name: "pata 2" }], defaultValue: 100, group: "basicos", dynamic: true },
  potenciometro: { name: "Potenciómetro", prefix: "RV", pins: [{ dc: 0, dr: 0, name: "extremo 1" }, { dc: 1, dr: 0, name: "cursor" }, { dc: 2, dr: 0, name: "extremo 2" }], defaultValue: 10000, group: "sensores" },
  ldr: { name: "LDR (luz)", prefix: "LDR", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 0, group: "sensores" },
  termistor: { name: "Termistor NTC", prefix: "TH", pins: [{ dc: 0, dr: 0, name: "pata 1" }, { dc: 2, dr: 0, name: "pata 2" }], defaultValue: 10000, group: "sensores" },
  led: { name: "LED", prefix: "D", pins: [{ dc: 0, dr: 0, name: "ánodo (+, pata larga)" }, { dc: 1, dr: 0, name: "cátodo (−, pata corta)" }], defaultValue: 0, group: "salidas" },
  ledrgb: { name: "LED RGB", prefix: "D", pins: row("R (rojo)", "cátodo común (−, la más larga)", "G (verde)", "B (azul)"), defaultValue: 0, group: "salidas" },
  zumbador: { name: "Zumbador", prefix: "BZ", pins: [{ dc: 0, dr: 0, name: "+" }, { dc: 2, dr: 0, name: "−" }], defaultValue: 0, group: "salidas" },
  motor: { name: "Motor DC", prefix: "M", pins: [{ dc: 0, dr: 0, name: "terminal 1" }, { dc: 3, dr: 0, name: "terminal 2" }], defaultValue: 0, group: "salidas" },
  rele: { name: "Relé", prefix: "K", pins: [{ dc: 0, dr: 0, name: "bobina 1" }, { dc: 1, dr: 0, name: "bobina 2" }, { dc: 3, dr: 0, name: "COM (común)" }, { dc: 4, dr: 0, name: "NO (abierto en reposo)" }, { dc: 5, dr: 0, name: "NC (cerrado en reposo)" }], defaultValue: 0, group: "salidas" },
  diodo: { name: "Diodo 1N4007", prefix: "D", pins: [{ dc: 0, dr: 0, name: "ánodo" }, { dc: 3, dr: 0, name: "cátodo (banda)" }], defaultValue: 0, group: "semis" },
  zener: { name: "Diodo zener", prefix: "DZ", pins: [{ dc: 0, dr: 0, name: "ánodo" }, { dc: 3, dr: 0, name: "cátodo (banda)" }], defaultValue: 5.1, group: "semis" },
  transistor: { name: "Transistor NPN", prefix: "Q", pins: row("C (colector)", "B (base)", "E (emisor)"), defaultValue: 0, group: "semis" },
  ic555: { name: "NE555", prefix: "U", pins: dip(["GND", "TRIG (disparo)", "OUT (salida)", "RESET", "CTRL (control)", "THR (umbral)", "DIS (descarga)", "VCC"]), defaultValue: 0, group: "integrados", dip: true, dynamic: true },
  ic7805: { name: "Regulador 7805", prefix: "U", pins: row("IN (entrada)", "GND", "OUT (5 V)"), defaultValue: 0, group: "integrados" },
  logica: { name: "74HC08 (compuertas)", prefix: "U", pins: dip(["1A", "1B", "1Y", "2A", "2B", "2Y", "GND", "3Y", "3A", "3B", "4Y", "4A", "4B", "VCC"]), defaultValue: 0, group: "integrados", dip: true },
  lm358: { name: "LM358 (amp. op.)", prefix: "U", pins: dip(["OUT A", "IN− A", "IN+ A", "GND", "IN+ B", "IN− B", "OUT B", "VCC"]), defaultValue: 0, group: "integrados", dip: true },
};

export const GROUPS: { id: PartGroup; name: string }[] = [
  { id: "basicos", name: "Básicos" },
  { id: "sensores", name: "Sensores" },
  { id: "semis", name: "Semiconductores" },
  { id: "salidas", name: "Salidas" },
  { id: "integrados", name: "Integrados" },
];

export const GATE_IC: Record<GateKind, string> = { AND: "74HC08", NAND: "74HC00", OR: "74HC32" };
export const isSource = (t: PartType) => t === "bateria" || t === "portapilas";
export const sourceVolts = (p: Pick<Part, "type" | "value">) => (p.type === "portapilas" ? p.value * 1.5 : p.value);
export const partName = (p: Pick<Part, "type" | "gate">) => (p.type === "logica" ? `${GATE_IC[p.gate ?? "AND"]} (${p.gate ?? "AND"})` : PART_INFO[p.type].name);

/** Resistencia de la LDR según la luz (0 = oscuridad, 1 = sol): de ~1 MΩ a ~200 Ω. */
export const ldrOhms = (light: number) => Math.pow(10, 6 - 3.7 * Math.max(0, Math.min(1, light)));
/** Temperatura del termistor en °C (pos 0–1 → 0–100 °C). */
export const thermoC = (pos: number) => Math.round(pos * 100);
/** NTC 10 kΩ, β = 3950. */
export const ntcOhms = (r25: number, tC: number) => r25 * Math.exp(3950 * (1 / (tC + 273.15) - 1 / 298.15));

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
  const count: Record<string, number> = {};
  const out: Record<string, string> = {};
  for (const p of build.parts) {
    const pre = PART_INFO[p.type].prefix;
    count[pre] = (count[pre] ?? 0) + 1;
    out[p.id] = `${pre}${count[pre]}`;
  }
  return out;
}

export const uid = () => Math.random().toString(36).slice(2, 9);

/** Pieza nueva con sus valores por defecto. Los integrados DIP se ajustan a la canaleta (fila f). */
export function newPart(type: PartType, c: number, r: number, id = uid()): Part {
  const meta = PART_INFO[type];
  return {
    id,
    type,
    c,
    r: meta.dip ? 7 : r,
    rot: 0,
    value: meta.defaultValue,
    color: type === "led" ? "rojo" : undefined,
    on: type === "interruptor" ? true : undefined,
    pos: type === "potenciometro" ? 0.5 : type === "ldr" ? 0.7 : type === "termistor" ? 0.25 : undefined,
    vmax: type === "capacitor" ? 25 : type === "ceramico" ? 50 : undefined,
    gate: type === "logica" ? "AND" : undefined,
  };
}

/* --------------------------------------------------------------- plantillas */
const W = (a: [number, number], b: [number, number], color = "#2f6fd6"): Wire => ({ id: uid(), a: hk(...a), b: hk(...b), color });
const RED = "#d64545";
const BLACK = "#2b2b2b";
const P = (type: PartType, c: number, r: number, rot: Part["rot"] = 0, extra: Partial<Part> = {}): Part => ({ ...newPart(type, c, r), r, rot, ...extra });
/** Une los rieles de arriba con los de abajo (+ con + y − con −). */
const RAILS = () => [W([3, 0], [3, 12], RED), W([2, 1], [2, 13], BLACK)];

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
  {
    id: "555",
    name: "555 intermitente",
    build: () => ({
      parts: [
        P("bateria", 0, 0),
        P("ic555", 10, 7),
        P("resistencia", 7, 3, 0, { value: 1000 }),
        P("resistencia", 11, 4, 0, { value: 10000 }),
        P("capacitor", 5, 9, 0, { value: 47 }),
        P("resistencia", 12, 9, 0, { value: 470 }),
        P("led", 16, 10, 0, { color: "rojo" }),
      ],
      wires: [
        ...RAILS(),
        W([10, 2], [10, 0], RED),
        W([13, 11], [13, 12], RED),
        W([10, 11], [10, 13], BLACK),
        W([7, 2], [7, 0], RED),
        W([15, 2], [12, 2]),
        W([12, 5], [11, 8], "#2fa45a"),
        W([11, 10], [5, 10], "#2fa45a"),
        W([6, 11], [6, 13], BLACK),
        W([17, 11], [17, 13], BLACK),
      ],
    }),
  },
  {
    id: "7805-and",
    name: "7805 + compuerta AND",
    build: () => ({
      parts: [
        P("bateria", 0, 0),
        P("ic7805", 5, 4),
        P("logica", 14, 7),
        P("pulsador", 12, 10),
        P("pulsador", 15, 11, 2),
        P("resistencia", 14, 13, 3, { value: 10000 }),
        P("resistencia", 15, 13, 3, { value: 10000 }),
        P("resistencia", 8, 9, 2, { value: 330 }),
        P("led", 4, 10, 2, { color: "verde" }),
      ],
      wires: [
        W([2, 1], [2, 13], BLACK),
        W([5, 2], [5, 0], RED),
        W([6, 2], [6, 1], BLACK),
        W([7, 3], [7, 12], "#e8b13a"),
        W([14, 3], [7, 2], "#e8b13a"),
        W([12, 11], [12, 12], "#e8b13a"),
        W([13, 8], [13, 12], "#e8b13a"),
        W([20, 11], [20, 13], BLACK),
        W([16, 11], [8, 11], "#2fa45a"),
        W([3, 11], [3, 13], BLACK),
      ],
    }),
  },
  {
    id: "ldr",
    name: "Luz nocturna (LDR + transistor)",
    build: () => ({
      parts: [
        P("bateria", 0, 0),
        P("transistor", 12, 8),
        P("resistencia", 9, 0, 1, { value: 10000 }),
        P("ldr", 13, 13, 3, { pos: 0.15 }),
        P("resistencia", 5, 0, 1, { value: 470 }),
        P("led", 5, 5, 0, { color: "azul" }),
      ],
      wires: [...RAILS(), W([14, 11], [14, 13], BLACK), W([9, 5], [13, 9], "#2fa45a"), W([6, 6], [12, 7])],
    }),
  },
  {
    id: "rele",
    name: "Relé que enciende un motor",
    build: () => ({
      parts: [P("bateria", 0, 0), P("rele", 8, 9), P("pulsador", 8, 12, 3), P("diodo", 9, 8, 2), P("motor", 12, 10)],
      wires: [...RAILS(), W([9, 11], [9, 13], BLACK), W([6, 7], [8, 7]), W([11, 11], [11, 12], RED), W([15, 11], [15, 13], BLACK)],
    }),
  },
  {
    id: "lm358",
    name: "Alarma de calor (LM358)",
    build: () => ({
      parts: [
        P("bateria", 0, 0),
        P("lm358", 12, 7),
        P("termistor", 14, 12, 3, { pos: 0.25 }),
        P("resistencia", 14, 13, 3, { value: 10000 }),
        P("potenciometro", 4, 9, 0, { pos: 0.42 }),
        P("resistencia", 12, 9, 2, { value: 470 }),
        P("led", 8, 10, 0, { color: "rojo" }),
      ],
      wires: [...RAILS(), W([12, 2], [12, 0], RED), W([15, 11], [15, 13], BLACK), W([4, 11], [4, 12], RED), W([6, 11], [6, 13], BLACK), W([5, 10], [13, 10], "#2fa45a"), W([9, 11], [9, 13], BLACK)],
    }),
  },
  {
    id: "fusible",
    name: "Fusible que protege",
    build: () => ({
      parts: [P("bateria", 0, 0), P("fusible", 4, 3, 0, { value: 0.25 }), P("motor", 7, 4)],
      wires: [W([4, 2], [4, 0], RED), W([10, 2], [10, 1], BLACK)],
    }),
  },
  {
    id: "capacitor",
    name: "LED que se apaga lento (capacitor)",
    build: () => ({
      parts: [
        P("bateria", 0, 0),
        P("pulsador", 4, 3),
        P("resistencia", 6, 4, 0, { value: 470 }),
        P("capacitor", 10, 5, 0, { value: 1000 }),
        P("resistencia", 10, 6, 0, { value: 470 }),
        P("led", 14, 5, 0, { color: "verde" }),
      ],
      wires: [W([4, 2], [4, 0], RED), W([11, 2], [11, 1], BLACK), W([15, 2], [15, 1], BLACK)],
    }),
  },
];
