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
