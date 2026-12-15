"use client";

import { motion } from "framer-motion";
import type { DrawEl, LineStyle } from "@/lib/data/drawings";

export const STROKES: Record<LineStyle, { stroke: string; width: number; dash?: string; opacity?: number }> = {
  visible: { stroke: "rgb(var(--text))", width: 2.6 },
  hidden: { stroke: "rgb(var(--text-dim))", width: 1.4, dash: "7 4" },
  axis: { stroke: "rgb(var(--accent-deep))", width: 1, dash: "14 3 2 3" },
  construction: { stroke: "rgb(var(--sky-deep))", width: 0.9, opacity: 0.65 },
  dim: { stroke: "rgb(var(--lavender-deep))", width: 1 },
  accent: { stroke: "rgb(var(--accent-deep))", width: 1.6, opacity: 0.9 },
};

const TEXT_COLORS = { accent: "rgb(var(--accent-deep))", dim: "rgb(var(--text-dim))", lavender: "rgb(var(--lavender-deep))" };

export function ArrowDefs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="rgb(var(--lavender-deep))" />
      </marker>
      <pattern id="paper-grid" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgb(var(--text))" strokeOpacity="0.04" strokeWidth="0.5" />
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
        fontFamily="var(--font-serif)"
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: faded ? 0.45 : 1 }}
        transition={{ delay: delay + 0.4, duration: 0.5 }}
      >
        {el.text}
      </motion.text>
    );
  }
  const s = STROKES[el.style];
  const fill = el.style === "accent" && el.d.endsWith("Z") ? "rgb(var(--accent) / 0.14)" : "none";
  const common = {
    d: el.d,
    stroke: s.stroke,
    strokeWidth: s.width,
    fill,
    strokeLinecap: "round" as const,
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
