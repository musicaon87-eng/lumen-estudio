/**
 * Matemática del osciloscopio simulado: señales del generador, canal 2 (RC o desfasado),
 * acoplamiento, sonda, disparo (trigger) y mediciones automáticas.
 * Todo son funciones puras para poder probarlas y reutilizarlas.
 */

export type Wave = "sine" | "square" | "triangle" | "saw";
export type Coupling = "DC" | "AC" | "GND";
export type Edge = "rise" | "fall";
export type Ch2Mode = "off" | "rc" | "shift" | "half";

export interface GenSettings {
  wave: Wave;
  /** Frecuencia en Hz. */
  f: number;
  /** Amplitud pico a pico en V. */
  vpp: number;
  /** Nivel de continua (offset) en V. */
  offset: number;
  /** Ciclo útil de la cuadrada (0–1). */
  duty: number;
}

/** Forma normalizada entre −1 y 1 según la fase (0–1). */
export function shape(wave: Wave, ph: number, duty = 0.5): number {
  const p = ph - Math.floor(ph);
  switch (wave) {
    case "sine":
      return Math.sin(2 * Math.PI * p);
    case "square":
      return p < duty ? 1 : -1;
    case "triangle":
      return p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
    case "saw":
      return p < 0.5 ? 2 * p : 2 * p - 2;
  }
}

/** Valor del generador en el instante t (s). */
export function gen(g: GenSettings, t: number): number {
  return g.offset + (g.vpp / 2) * shape(g.wave, g.f * t, g.duty);
}

/** Frecuencia de corte del filtro RC del canal 2 (Hz). */
export const RC_FC = 1000;

const N_PERIOD = 720;

/**
 * Un periodo del canal 2 ya en régimen permanente (muestreado en N_PERIOD puntos).
 * - rc: la señal pasa por un filtro RC paso bajo (se atrasa y se redondea).
 * - shift: la misma señal desfasada 90°.
 * - half: la señal a la mitad (como un divisor de tensión).
 */
export function ch2Period(g: GenSettings, mode: Ch2Mode): Float64Array {
  const out = new Float64Array(N_PERIOD);
  if (mode === "off") return out;
  if (mode === "shift") {
    for (let i = 0; i < N_PERIOD; i++) out[i] = gen(g, (i / N_PERIOD + 0.75) / g.f);
    return out;
  }
  if (mode === "half") {
    for (let i = 0; i < N_PERIOD; i++) out[i] = gen(g, i / N_PERIOD / g.f) / 2;
    return out;
  }
  // RC: integrar varios periodos hasta el régimen permanente
  const T = 1 / g.f;
  const tau = 1 / (2 * Math.PI * RC_FC);
  const sub = 8;
  const dt = T / N_PERIOD / sub;
  const k = 1 - Math.exp(-dt / tau);
  let vc = g.offset;
  const periods = Math.min(60, Math.max(4, Math.ceil((8 * tau) / T)));
  for (let p = 0; p < periods; p++) {
    for (let i = 0; i < N_PERIOD; i++) {
      for (let s = 0; s < sub; s++) {
        const t = (i * sub + s) * dt;
        vc += (gen(g, t) - vc) * k;
      }
      if (p === periods - 1) out[i] = vc;
    }
  }
  return out;
}

/** Valor de una tabla periódica en el instante t. */
export function fromPeriod(tab: Float64Array, f: number, t: number): number {
  const x = (f * t - Math.floor(f * t)) * tab.length;
  const i = Math.floor(x) % tab.length;
  const j = (i + 1) % tab.length;
  const a = x - Math.floor(x);
  return tab[i] * (1 - a) + tab[j] * a;
}

export interface Channel {
  on: boolean;
  /** Voltios por división (en la pantalla). */
  vdiv: number;
  /** Posición vertical en divisiones. */
  pos: number;
  coupling: Coupling;
  /** Factor que el osciloscopio cree que tiene la sonda (1 o 10). */
  probeMenu: 1 | 10;
}

/** Tabla de un periodo de la señal que realmente llega a la pantalla (sonda + acoplamiento). */
export function displayedPeriod(raw: Float64Array, ch: Channel, probeSwitch: 1 | 10): Float64Array {
  const out = new Float64Array(raw.length);
  // La sonda divide entre su factor; el osciloscopio multiplica por el factor de su menú.
  const k = ch.probeMenu / probeSwitch;
  let mean = 0;
  for (let i = 0; i < raw.length; i++) mean += raw[i];
  mean /= raw.length;
  for (let i = 0; i < raw.length; i++) {
    if (ch.coupling === "GND") out[i] = 0;
    else if (ch.coupling === "AC") out[i] = (raw[i] - mean) * k;
    else out[i] = raw[i] * k;
  }
  return out;
}

export function ch1Period(g: GenSettings): Float64Array {
  const out = new Float64Array(N_PERIOD);
  for (let i = 0; i < N_PERIOD; i++) out[i] = gen(g, i / N_PERIOD / g.f);
  return out;
}

export interface Measures {
  vmax: number;
  vmin: number;
  vpp: number;
  vrms: number;
  vavg: number;
  f: number;
  period: number;
  /** Ciclo útil (fracción del periodo por encima del promedio). */
  duty: number;
}

export function measure(tab: Float64Array, f: number): Measures {
  let vmax = -Infinity;
  let vmin = Infinity;
  let sum = 0;
  let sq = 0;
  for (let i = 0; i < tab.length; i++) {
    const v = tab[i];
    if (v > vmax) vmax = v;
    if (v < vmin) vmin = v;
    sum += v;
    sq += v * v;
  }
  const vavg = sum / tab.length;
  let above = 0;
  const mid = (vmax + vmin) / 2;
  for (let i = 0; i < tab.length; i++) if (tab[i] > mid + 1e-9) above++;
  const flat = vmax - vmin < 1e-9;
  return {
    vmax,
    vmin,
    vpp: vmax - vmin,
    vrms: Math.sqrt(sq / tab.length),
    vavg,
    f: flat ? 0 : f,
    period: flat ? 0 : 1 / f,
    duty: flat ? 0 : above / tab.length,
  };
}

/**
 * Fase (0–1) del primer cruce del nivel de disparo con el flanco pedido, o null si el nivel
 * queda fuera de la señal (entonces no hay disparo y la imagen «corre»).
 */
export function triggerPhase(tab: Float64Array, level: number, edge: Edge): number | null {
  const n = tab.length;
  for (let i = 0; i < n; i++) {
    const a = tab[i];
    const b = tab[(i + 1) % n];
    const cross = edge === "rise" ? a < level && b >= level : a > level && b <= level;
    if (cross) {
      const fr = b === a ? 0 : (level - a) / (b - a);
      return (i + fr) / n;
    }
  }
  return null;
}

/** Escalas 1-2-5 de voltios y tiempo. */
export const VDIVS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10];
export const TDIVS = [1e-6, 2e-6, 5e-6, 1e-5, 2e-5, 5e-5, 1e-4, 2e-4, 5e-4, 1e-3, 2e-3, 5e-3, 1e-2, 2e-2, 5e-2, 0.1, 0.2, 0.5];

/** Escala más cercana (para AUTOSET). */
export function nearestAtLeast(list: number[], x: number): number {
  for (const v of list) if (v >= x - 1e-12) return v;
  return list[list.length - 1];
}

/** Formatos legibles con unidades (V, mV, s, ms, µs, Hz, kHz). */
export function fmtV(v: number): string {
  const a = Math.abs(v);
  if (a >= 1 || a === 0) return `${round(v, a >= 10 ? 1 : 2)} V`;
  return `${round(v * 1000, a * 1000 >= 10 ? 0 : 1)} mV`;
}
export function fmtT(t: number): string {
  const a = Math.abs(t);
  if (a >= 1) return `${round(t, 2)} s`;
  if (a >= 1e-3) return `${round(t * 1e3, a * 1e3 >= 10 ? 1 : 2)} ms`;
  return `${round(t * 1e6, a * 1e6 >= 10 ? 1 : 2)} µs`;
}
export function fmtF(f: number): string {
  if (f >= 1000) return `${round(f / 1000, f >= 10000 ? 1 : 2)} kHz`;
  return `${round(f, f >= 10 ? 0 : 1)} Hz`;
}
export function fmtDiv(v: number, unit: "V" | "s"): string {
  return unit === "V" ? `${fmtV(v)}/div` : `${fmtT(v)}/div`;
}
function round(x: number, d: number): string {
  return x.toLocaleString("es", { minimumFractionDigits: 0, maximumFractionDigits: d });
}
