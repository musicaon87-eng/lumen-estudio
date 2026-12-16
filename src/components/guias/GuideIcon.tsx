import { BrainCircuit, ChartSpline, Ruler, Sigma, Triangle, Variable } from "lucide-react";
import type { GuideIcon as Icon } from "@/lib/data/guias/types";

const MAP = { sigma: Sigma, variable: Variable, ruler: Ruler, triangle: Triangle, chart: ChartSpline, brain: BrainCircuit };

export function GuideIcon({ icon, color, size = 44 }: { icon: Icon; color: string; size?: number }) {
  const I = MAP[icon];
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-2xl"
      style={{ width: size, height: size, background: `color-mix(in srgb, ${color} 26%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 45%, transparent)` }}
    >
      <I size={size * 0.48} strokeWidth={1.8} className="text-parchment/80" />
    </span>
  );
}
