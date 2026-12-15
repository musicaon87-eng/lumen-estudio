/** Código de colores de resistencias y código de capacitores cerámicos. */

export interface BandColor {
  name: string;
  hex: string;
  digit?: number;
  mult?: number;
  tol?: number;
}

export const COLORS: BandColor[] = [
  { name: "Negro", hex: "#1f1f1f", digit: 0, mult: 1 },
  { name: "Marrón", hex: "#7a4a24", digit: 1, mult: 10, tol: 1 },
  { name: "Rojo", hex: "#d63a32", digit: 2, mult: 100, tol: 2 },
  { name: "Naranja", hex: "#f08a24", digit: 3, mult: 1e3 },
  { name: "Amarillo", hex: "#f2d03b", digit: 4, mult: 1e4 },
  { name: "Verde", hex: "#3c9a4c", digit: 5, mult: 1e5, tol: 0.5 },
  { name: "Azul", hex: "#2f6fc4", digit: 6, mult: 1e6, tol: 0.25 },
  { name: "Violeta", hex: "#8a4fc0", digit: 7, mult: 1e7, tol: 0.1 },
  { name: "Gris", hex: "#8c8c8c", digit: 8, mult: 1e8, tol: 0.05 },
  { name: "Blanco", hex: "#f5f5f5", digit: 9, mult: 1e9 },
  { name: "Dorado", hex: "#c9a43a", mult: 0.1, tol: 5 },
  { name: "Plateado", hex: "#c0c4c8", mult: 0.01, tol: 10 },
];

export const byName = (n: string) => COLORS.find((c) => c.name === n)!;
export const DIGITS = COLORS.filter((c) => c.digit !== undefined);
export const MULTS = COLORS.filter((c) => c.mult !== undefined);
export const TOLS = COLORS.filter((c) => c.tol !== undefined);

/** Bandas: [d1, d2, (d3), mult, tol] por nombre de color. */
export function resistorValue(bands: string[]): { ohms: number; tol: number } {
  const five = bands.length === 5;
  const digits = bands.slice(0, five ? 3 : 2).map((b) => byName(b).digit ?? 0);
  const base = digits.reduce((a, d) => a * 10 + d, 0);
  const mult = byName(bands[five ? 3 : 2]).mult ?? 1;
  const tol = byName(bands[five ? 4 : 3]).tol ?? 5;
  return { ohms: Math.round(base * mult * 1000) / 1000, tol };
}

export function formatOhms(o: number): string {
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(n < 10 ? 2 : 1).replace(/\.?0+$/, "")).replace(".", ",");
  if (o >= 1e6) return `${fmt(o / 1e6)} MΩ`;
  if (o >= 1e3) return `${fmt(o / 1e3)} kΩ`;
  return `${fmt(o)} Ω`;
}

/** Interpreta textos como «220», «4.7k», «4k7», «1M», «10 kΩ». Devuelve ohmios o null. */
export function parseOhms(input: string): number | null {
  const s = input.trim().toLowerCase().replace(/\s|ω|ohms?|Ω/g, "").replace(",", ".");
  if (!s) return null;
  const m = s.match(/^(\d*\.?\d*)([rkm]?)(\d*)$/);
  if (!m) return null;
  const [, a, unit, b] = m;
  const num = Number(b ? `${a || "0"}.${b}` : a);
  if (!Number.isFinite(num) || num <= 0) return null;
  const mult = unit === "k" ? 1e3 : unit === "m" ? 1e6 : 1;
  return num * mult;
}

/** Bandas (sin tolerancia) para un valor; null si no se puede representar exacto. */
export function bandsFor(ohms: number, fiveBand: boolean): string[] | null {
  const sig = fiveBand ? 3 : 2;
  for (let exp = -2; exp <= 9; exp++) {
    const base = ohms / Math.pow(10, exp);
    const r = Math.round(base);
    if (Math.abs(base - r) < 1e-6 && r >= Math.pow(10, sig - 1) && r < Math.pow(10, sig)) {
      const digits = String(r).split("").map((d) => DIGITS.find((c) => c.digit === Number(d))!.name);
      const multColor = MULTS.find((c) => Math.abs((c.mult ?? 0) - Math.pow(10, exp)) < 1e-9);
      if (!multColor) return null;
      return [...digits, multColor.name];
    }
  }
  return null;
}

export function capacitorCode(code: string): { pF: number; text: string } | null {
  const s = code.trim().toUpperCase();
  const m = s.match(/^(\d{2})(\d)?([JKMZ])?$/);
  if (!m) return null;
  const pF = Number(m[1]) * Math.pow(10, m[2] ? Number(m[2]) : 0);
  const tolMap: Record<string, string> = { J: "±5 %", K: "±10 %", M: "±20 %", Z: "+80/−20 %" };
  const n = (x: number) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 1000) / 1000)).replace(".", ",");
  const parts = [`${n(pF)} pF`];
  if (pF >= 1000) parts.push(`${n(pF / 1000)} nF`);
  if (pF >= 1e4) parts.push(`${n(pF / 1e6)} µF`);
  return { pF, text: parts.join(" = ") + (m[3] ? ` · tolerancia ${tolMap[m[3]]}` : "") };
}
