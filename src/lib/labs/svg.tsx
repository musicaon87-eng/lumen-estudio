import type { SceneColor } from "@/lib/types";

/** Colores del tema (se adaptan a claro/oscuro y a la paleta). */
export const C: Record<SceneColor | "line" | "faint" | "surface", string> = {
  accent: "rgb(var(--accent-deep))",
  sky: "rgb(var(--sky-deep))",
  terra: "rgb(var(--terra-deep))",
  lavender: "rgb(var(--lavender-deep))",
  text: "rgb(var(--text))",
  dim: "rgb(var(--text-dim))",
  gold: "#C99A2E",
  line: "rgb(var(--text) / 0.18)",
  faint: "rgb(var(--text) / 0.06)",
  surface: "rgb(var(--surface))",
};
export const SOFT: Record<SceneColor, string> = {
  accent: "rgb(var(--accent) / 0.25)",
  sky: "rgb(var(--sky) / 0.25)",
  terra: "rgb(var(--terra) / 0.28)",
  lavender: "rgb(var(--lavender) / 0.3)",
  text: "rgb(var(--text) / 0.08)",
  dim: "rgb(var(--text) / 0.06)",
  gold: "rgba(217,180,90,0.3)",
};

export const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toLocaleString("es", { maximumFractionDigits: d }) : "—");
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export interface Sc {
  ox: number;
  oy: number;
  sx: number;
  sy: number;
}
export const px = (s: Sc, x: number, y: number): [number, number] => [s.ox + x * s.sx, s.oy - y * s.sy];
export const path = (f: (x: number) => number, x0: number, x1: number, s: Sc, n = 80) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    const [a, b] = px(s, x, f(x));
    return `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`;
  }).join(" ");

export function Axes({ s, w = 260, h = 150, xl = "x", yl = "y" }: { s: Sc; w?: number; h?: number; xl?: string; yl?: string }) {
  return (
    <g>
      <line x1={s.ox - 6} y1={s.oy} x2={s.ox + w} y2={s.oy} stroke={C.dim} strokeWidth={1.2} markerEnd="url(#lab-ar-dim)" />
      <line x1={s.ox} y1={s.oy + 6} x2={s.ox} y2={s.oy - h} stroke={C.dim} strokeWidth={1.2} markerEnd="url(#lab-ar-dim)" />
      <text x={s.ox + w} y={s.oy + 13} fontSize={10} fill={C.dim} textAnchor="end">{xl}</text>
      <text x={s.ox - 5} y={s.oy - h + 4} fontSize={10} fill={C.dim} textAnchor="end">{yl}</text>
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, c = "dim", w = 1.6, label, dash }: { x1: number; y1: number; x2: number; y2: number; c?: SceneColor; w?: number; label?: string; dash?: boolean }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C[c]} strokeWidth={w} markerEnd={`url(#lab-ar-${c})`} strokeDasharray={dash ? "4 3" : undefined} />
      {label && (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} fontSize={10} fontWeight={600} fill={C[c]} textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

export function Label({ x, y, s, c = "text", size = 10, anchor = "middle", bold }: { x: number; y: number; s: string; c?: SceneColor; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 500} fill={C[c]} textAnchor={anchor}>
      {s}
    </text>
  );
}

export function Box({ x, y, w, h, c = "accent", label, size = 10 }: { x: number; y: number; w: number; h: number; c?: SceneColor; label?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={SOFT[c]} stroke={C[c]} strokeWidth={1.5} filter="url(#soft-shadow-lab)" />
      <rect x={x + 2} y={y + 2} width={w - 4} height={Math.min(8, h / 3)} rx={5} fill="#FFFFFF" opacity={0.25} />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + size * 0.35} fontSize={size} fontWeight={600} fill={C[c]} textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}
