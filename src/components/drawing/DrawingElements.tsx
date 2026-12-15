"use client";

import { motion } from "framer-motion";
import type { DrawEl, LineStyle } from "@/lib/data/drawings";
import { LETTERING, PAPER } from "@/components/mesa/paper";

/** Trazos de lámina real: grafito (ISO 128, relación gruesa:fina = 2:1), lápiz rojo para ejes y azul para construcción. */
export const STROKES: Record<LineStyle, { stroke: string; width: number; dash?: string; opacity?: number }> = {
  visible: { stroke: PAPER.ink, width: 2.2 },
  hidden: { stroke: PAPER.ink, width: 1.1, dash: "7 3.5", opacity: 0.85 },
  axis: { stroke: PAPER.axis, width: 1, dash: "16 3 2 3" },
  construction: { stroke: PAPER.construct, width: 0.8, opacity: 0.75 },
  dim: { stroke: PAPER.dim, width: 0.9 },
  accent: { stroke: PAPER.guide, width: 1.4, opacity: 0.9 },
};

const TEXT_COLORS = { accent: PAPER.axis, dim: PAPER.inkSoft, lavender: PAPER.dim };

export function ArrowDefs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 12 10" refX="11" refY="5" markerWidth="9" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 2.2 L 12 5 L 0 7.8 z" fill={PAPER.dim} />
      </marker>
      <pattern id="paper-grid" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M 10 0 L 0 0 0 10" fill="none" stroke={PAPER.grid} strokeOpacity="0.16" strokeWidth="0.4" />
      </pattern>
    </defs>
  );
}

/** Dibuja un elemento. animate=true lo traza con pathLength (efecto «lápiz»). */
export function Element({ el, animate, delay = 0, faded }: { el: DrawEl; animate?: boolean; delay?: number; faded?: boolean }) {
  if (el.kind === "text") {
    return (
      <motion.text
        x={el.x}
        y={el.y}
        textAnchor={el.anchor ?? "start"}
        fontSize={el.size ?? 13}
        fill={TEXT_COLORS[el.color ?? "dim"]}
        style={LETTERING}
        fontWeight={500}
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: faded ? 0.45 : 1 }}
        transition={{ delay: delay + 0.4, duration: 0.5 }}
      >
        {el.text}
      </motion.text>
    );
  }
  const s = STROKES[el.style];
  const fill = el.style === "accent" && el.d.endsWith("Z") ? "rgba(63,122,102,0.12)" : "none";
  const common = {
    d: el.d,
    stroke: s.stroke,
    strokeWidth: s.width,
    fill,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    markerStart: el.arrows ? "url(#arrow)" : undefined,
    markerEnd: el.arrows ? "url(#arrow)" : undefined,
  };
  const targetOpacity = (s.opacity ?? 1) * (faded ? 0.5 : 1);

  // Las líneas punteadas no pueden animarse con pathLength (usa el mismo dasharray), así que aparecen con fundido.
  if (s.dash) {
    return (
      <motion.path
        {...common}
        strokeDasharray={s.dash}
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: targetOpacity }}
        transition={{ delay, duration: 0.9 }}
      />
    );
  }
  return (
    <motion.path
      {...common}
      initial={animate ? { pathLength: 0, opacity: targetOpacity } : false}
      animate={{ pathLength: 1, opacity: targetOpacity }}
      transition={{ delay, duration: 1.1, ease: "easeInOut" }}
    />
  );
}
