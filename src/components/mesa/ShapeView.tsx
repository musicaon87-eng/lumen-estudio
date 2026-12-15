"use client";

import { motion } from "framer-motion";
import { dimGeometry, shapePath } from "@/lib/mesa/geometry";
import { STYLE_INFO, type Shape } from "@/lib/mesa/types";

/**
 * Dibuja una figura de la mesa. `animate` la traza como un lápiz (pathLength),
 * `color` permite resaltar (guía, vista previa, selección).
 */
export function ShapeView({ s, color = "rgb(var(--text))", animate, delay = 0, opacity = 1, guide, widthScale = 1 }: { s: Shape; color?: string; animate?: boolean; delay?: number; opacity?: number; guide?: boolean; widthScale?: number }) {
  const st = STYLE_INFO[s.style];
  const dash = guide ? "1.2 1.6" : st.dash;
  const width = (guide ? 0.55 : st.width) * widthScale;
  const anim = animate
    ? dash
      ? { initial: { opacity: 0 }, animate: { opacity }, transition: { delay, duration: 0.8 } }
      : { initial: { pathLength: 0, opacity }, animate: { pathLength: 1, opacity }, transition: { delay, duration: 0.9, ease: "easeInOut" as const } }
    : { initial: false as const, animate: { opacity } };

  if (s.kind === "dim") {
    const g = dimGeometry(s);
    const head = (tip: { x: number; y: number }, dir: number) =>
      `M ${tip.x} ${tip.y} L ${tip.x + g.u.x * 2.6 * dir + g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir + g.n.y * 0.8} L ${tip.x + g.u.x * 2.6 * dir - g.n.x * 0.8} ${tip.y + g.u.y * 2.6 * dir - g.n.y * 0.8} Z`;
    const textAnim = animate ? { initial: { opacity: 0 }, animate: { opacity }, transition: { delay: delay + 0.6 } } : { initial: false as const, animate: { opacity } };
    return (
      <g>
        <motion.path d={shapePath(s)} fill="none" stroke={color} strokeWidth={0.25 * widthScale} strokeDasharray={guide ? dash : undefined} {...anim} />
        <motion.path d={head(g.a2, 1)} fill={color} {...textAnim} />
        <motion.path d={head(g.b2, -1)} fill={color} {...textAnim} />
        <motion.text
          x={g.textPos.x}
          y={g.textPos.y}
          fontSize={3.6}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          transform={`rotate(${g.ang} ${g.textPos.x} ${g.textPos.y})`}
          style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
          {...textAnim}
        >
          {g.value}
        </motion.text>
      </g>
    );
  }
  return <motion.path d={shapePath(s)} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" {...anim} />;
}
