import { LETTERING, PAPER } from "./paper";

/**
 * Cajetín (rótulo) de la lámina, en la esquina inferior derecha.
 * Todas las medidas en las unidades del SVG que lo contiene; `u` ≈ 1 mm.
 */
export function TitleBlock({
  x,
  y,
  w,
  h,
  u = 1,
  title,
  name,
  sheetNo,
  scale = "1:1",
  date,
  european,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  u?: number;
  title: string;
  name?: string;
  sheetNo?: string | number;
  scale?: string;
  date?: string;
  european?: boolean;
}) {
  const fs = 2.1 * u; // texto de los campos
  const lab = 1.5 * u; // etiquetas pequeñas
  const r1 = y + h * 0.42; // separación fila superior / inferior
  const c1 = x + w * 0.5;
  const c2 = x + w * 0.74;
  const t = (tx: number, ty: number, s: string, size: number, opts: { bold?: boolean; anchor?: "start" | "middle" | "end"; color?: string } = {}) => (
    <text x={tx} y={ty} fontSize={size} fill={opts.color ?? PAPER.ink} textAnchor={opts.anchor ?? "start"} fontWeight={opts.bold ? 700 : 500} style={LETTERING}>
      {s}
    </text>
  );
  const fit = (s: string, max: number) => (s.length > max ? s.slice(0, max - 1) + "…" : s);
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={0.5 * u} />
      <line x1={x} y1={r1} x2={x + w} y2={r1} stroke={PAPER.ink} strokeWidth={0.25 * u} />
      <line x1={c1} y1={r1} x2={c1} y2={y + h} stroke={PAPER.ink} strokeWidth={0.25 * u} />
      <line x1={c2} y1={r1} x2={c2} y2={y + h} stroke={PAPER.ink} strokeWidth={0.25 * u} />
      {/* fila superior: título */}
      {t(x + 1.5 * u, y + lab + 1 * u, "TÍTULO", lab, { color: PAPER.inkSoft })}
      {t(x + 1.5 * u, r1 - 1.4 * u, fit(title.toUpperCase(), Math.floor(w / (1.75 * u))), fs * 1.15, { bold: true })}
      {/* fila inferior */}
      {t(x + 1.5 * u, r1 + lab + 0.9 * u, "DIBUJÓ", lab, { color: PAPER.inkSoft })}
      {t(x + 1.5 * u, y + h - 1.6 * u, fit(name || "Estudiante", Math.floor((c1 - x) / (1.45 * u))), fs)}
      {t(c1 + 1.2 * u, r1 + lab + 0.9 * u, "ESCALA", lab, { color: PAPER.inkSoft })}
      {t(c1 + 1.2 * u, y + h - 1.6 * u, scale, fs, { bold: true })}
      {t(c2 + 1.2 * u, r1 + lab + 0.9 * u, "LÁMINA", lab, { color: PAPER.inkSoft })}
      {t(c2 + 1.2 * u, y + h - 1.6 * u, `N° ${sheetNo ?? 1}`, fs, { bold: true })}
      {date && t(x + w - 1.5 * u, y + lab + 1 * u, date, lab, { anchor: "end", color: PAPER.inkSoft })}
      {european && <EuropeanSymbol x={x + w - 11 * u} y={y + 3.2 * u} u={u * 0.85} />}
    </g>
  );
}

/** Símbolo del sistema europeo (primer diedro): cono truncado de frente y de perfil. */
export function EuropeanSymbol({ x, y, u = 1 }: { x: number; y: number; u?: number }) {
  const sw = 0.22 * u;
  return (
    <g>
      <path d={`M${x} ${y + 0.8 * u} L${x + 4 * u} ${y} L${x + 4 * u} ${y + 4 * u} L${x} ${y + 3.2 * u} Z`} fill="none" stroke={PAPER.ink} strokeWidth={sw} />
      <circle cx={x + 7.6 * u} cy={y + 2 * u} r={2 * u} fill="none" stroke={PAPER.ink} strokeWidth={sw} />
      <circle cx={x + 7.6 * u} cy={y + 2 * u} r={0.8 * u} fill="none" stroke={PAPER.ink} strokeWidth={sw} />
    </g>
  );
}

export const todayLabel = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
};
