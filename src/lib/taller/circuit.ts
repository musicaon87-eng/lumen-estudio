/** Modelo simple (ley de Ohm) de los circuitos de ejemplo del taller. */
export type CircuitId = "led" | "dos-led" | "pot";

export interface CircuitState {
  V: number; // voltaje de la batería
  R: number; // resistencia fija (Ω)
  on: boolean; // interruptor
  parallel: boolean; // solo en «dos-led»
  pot: number; // 0–1, posición del potenciómetro (10 kΩ)
}

export const VF = 2.0; // voltaje directo de un LED rojo
export const I_MAX = 0.03; // 30 mA: el LED se quema por encima
export const POT_MAX = 10000;

export interface CircuitResult {
  /** Corriente total que entrega la batería (A). */
  I: number;
  /** Corriente por cada LED (A). */
  leds: number[];
  /** Resistencia total que «ve» la batería (Ω), sin contar LEDs. */
  Rtot: number;
  burnt: boolean;
  noResistor: boolean;
  tooLowV: boolean;
  P: number;
  vR: number; // voltaje en la resistencia
}

export function solve(id: CircuitId, s: CircuitState): CircuitResult {
  const nLeds = id === "dos-led" ? 2 : 1;
  const Rtot = id === "pot" ? s.R + s.pot * POT_MAX : s.R;
  const vfTotal = id === "dos-led" && !s.parallel ? 2 * VF : VF;
  const base: CircuitResult = { I: 0, leds: Array(nLeds).fill(0), Rtot, burnt: false, noResistor: Rtot < 1, tooLowV: s.V <= vfTotal, P: 0, vR: 0 };
  if (!s.on || base.tooLowV) return base;
  if (base.noResistor) return { ...base, burnt: true };
  const I = (s.V - vfTotal) / Rtot;
  const leds = id === "dos-led" && s.parallel ? [I / 2, I / 2] : Array(nLeds).fill(I);
  const burnt = leds.some((i) => i > I_MAX);
  return { ...base, I: burnt ? 0 : I, leds: burnt ? leds.map(() => 0) : leds, burnt, P: burnt ? 0 : s.V * I, vR: burnt ? 0 : I * Rtot };
}

export const mA = (a: number) => `${(a * 1000).toFixed(a * 1000 < 10 ? 1 : 0).replace(".", ",")} mA`;

/* ------------------------------------------------------------------ diagnóstico */
export type DiagLevel = "ok" | "info" | "warn" | "burn";
export interface Diag {
  level: DiagLevel;
  title: string;
  text: string;
  suggestion?: string;
}
const n2 = (x: number, d = 1) => x.toLocaleString("es", { maximumFractionDigits: d });
const ohm = (o: number) => (o >= 1000 ? `${n2(o / 1000)} kΩ` : `${n2(o, 0)} Ω`);

/** Explica si el circuito de ejemplo funciona, si algo se quema y por qué. */
export function diagnose(id: CircuitId, s: CircuitState, r: CircuitResult): Diag[] {
  const vfTotal = id === "dos-led" && !s.parallel ? 2 * VF : VF;
  const rMin = Math.max(0, (s.V - vfTotal) / 0.02) / (id === "dos-led" && s.parallel ? 2 : 1);
  const out: Diag[] = [];
  if (!s.on) return [{ level: "info", title: "Interruptor abierto", text: "El camino está cortado: no circula corriente y el LED queda apagado.", suggestion: "Toca el interruptor para cerrarlo." }];
  if (r.tooLowV)
    return [{ level: "info", title: "El voltaje no alcanza", text: `${id === "dos-led" && !s.parallel ? "Dos LED en serie necesitan" : "El LED necesita"} al menos ${n2(vfTotal)} V para conducir y la batería da ${n2(s.V)} V.`, suggestion: "Sube el voltaje de la batería." }];
  const Iraw = (s.V - vfTotal) / Math.max(r.Rtot, 0.5);
  if (r.noResistor)
    return [
      {
        level: "burn",
        title: "¡El LED se quema!",
        text: `Sin resistencia nada limita la corriente: solo la resistencia interna de la batería (≈0,5 Ω) → I ≈ (${n2(s.V)} − ${n2(vfTotal)}) / 0,5 ≈ ${n2(Iraw, 1)} A, cientos de veces más que los 30 mA que aguanta.`,
        suggestion: `Pon una resistencia de al menos ${ohm(rMin)} en serie.`,
      },
    ];
  const perLed = id === "dos-led" && s.parallel ? Iraw / 2 : Iraw;
  if (r.burnt)
    out.push({
      level: "burn",
      title: "¡El LED se quema!",
      text: `I = (V − V_LED) / R = (${n2(s.V)} − ${n2(vfTotal)}) / ${ohm(r.Rtot)} = ${n2(Iraw * 1000, 0)} mA${id === "dos-led" && s.parallel ? ` (≈${n2(perLed * 1000, 0)} mA por LED)` : ""}. Un LED aguanta como máximo 30 mA: se recalienta y se abre por dentro.`,
      suggestion: `Usa una resistencia de al menos ${ohm(rMin)} o baja el voltaje.`,
    });
  else if (perLed > 0.02)
    out.push({ level: "warn", title: "Funciona, pero al límite", text: `Pasan ${n2(perLed * 1000, 0)} mA por LED: más de los 20 mA recomendados. Brilla mucho, se calienta y dura menos.`, suggestion: `Sube la resistencia a unos ${ohm(rMin)}.` });
  else if (perLed < 0.002) out.push({ level: "info", title: "Enciende muy poco", text: `Solo pasan ${n2(perLed * 1000, 1)} mA: hay demasiada resistencia en el camino.`, suggestion: "Baja la resistencia o gira el potenciómetro hacia el mínimo." });
  else out.push({ level: "ok", title: "Funciona ✔", text: `Pasan ${n2(perLed * 1000, 0)} mA por ${id === "dos-led" ? "cada LED" : "el LED"} (lo ideal es 10–20 mA). El circuito está cerrado y todo trabaja dentro de lo seguro.` });
  const pR = Iraw * Iraw * r.Rtot;
  if (!r.burnt && pR > 0.25) out.push({ level: "warn", title: "La resistencia se calienta", text: `Disipa P = I²·R = ${n2(pR, 2)} W, más que su potencia nominal de 0,25 W.`, suggestion: "Usa una resistencia de ½ W o de mayor valor." });
  if (id === "dos-led" && s.parallel) out.push({ level: "info", title: "Ojo con el paralelo", text: "Con una sola resistencia para dos LED, si uno tiene un voltaje un poco menor se lleva casi toda la corriente y se puede quemar.", suggestion: "En un circuito real pon una resistencia por cada LED." });
  return out;
}
