"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Clock, Hand, ListChecks, Pause, Play, RotateCcw, Settings2, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { sceneIntro, speakNatural, useSpanishVoice, voiceLabel, type SpeechControl } from "@/lib/speech";
import type { LessonScene, SceneColor, SceneEl } from "@/lib/types";

const COLOR: Record<SceneColor, string> = {
  accent: "rgb(var(--accent-deep))",
  sky: "rgb(var(--sky-deep))",
  terra: "rgb(var(--terra-deep))",
  lavender: "rgb(var(--lavender-deep))",
  text: "rgb(var(--text))",
  dim: "rgb(var(--text-dim))",
  gold: "#C99A2E",
};
const FILL: Record<SceneColor, string> = {
  accent: "rgb(var(--accent) / 0.22)",
  sky: "rgb(var(--sky) / 0.22)",
  terra: "rgb(var(--terra) / 0.25)",
  lavender: "rgb(var(--lavender) / 0.28)",
  text: "rgb(var(--text) / 0.08)",
  dim: "rgb(var(--text) / 0.06)",
  gold: "rgba(217,180,90,0.28)",
};
const SOFT_BG: Record<SceneColor, string> = {
  accent: "rgb(var(--accent) / 0.14)",
  sky: "rgb(var(--sky) / 0.14)",
  terra: "rgb(var(--terra) / 0.16)",
  lavender: "rgb(var(--lavender) / 0.18)",
  text: "rgb(var(--text) / 0.06)",
  dim: "rgb(var(--text) / 0.06)",
  gold: "rgba(217,180,90,0.18)",
};
/** Colores de fondo que rotan entre diapositivas (como un tema de Canva). */
const SLIDE_TINTS: SceneColor[] = ["accent", "sky", "lavender", "terra", "gold"];

type FormulaEl = Extract<SceneEl, { t: "formula" }>;

/** Color con el que se dibuja un elemento (los mismos valores por defecto que usa <El>). */
function elColor(el: SceneEl): SceneColor {
  switch (el.t) {
    case "rect":
    case "circle":
      return el.c ?? "accent";
    case "line":
      return el.c ?? "dim";
    case "path":
      return el.c ?? "sky";
    case "text":
      return el.c ?? "text";
    default:
      return "text";
  }
}

/** Nombre corto de un elemento del dibujo para la explicación («la curva», «el punto x»…). */
function describe(el: SceneEl): string | null {
  const lab = "label" in el && el.label ? ` «${el.label}»` : "";
  switch (el.t) {
    case "path":
      return el.fill ? "el área sombreada" : el.dash ? "la curva punteada" : "la curva";
    case "line":
      return (el.arrow ? "la flecha" : el.dash ? "la línea punteada" : "la línea") + lab;
    case "circle":
      return "el punto" + lab;
    case "rect":
      return (el.fill ? "el bloque" : "el recuadro") + lab;
    case "text":
      return el.s.length <= 18 ? `el texto «${el.s}»` : "el texto";
    default:
      return null;
  }
}

/* --------------------------------------------------------- elementos SVG */
/** Etiqueta dentro de una caja: se reparte en 2 líneas y reduce la letra para no salirse. */
function BoxLabel({ x, y, w, h, text, color }: { x: number; y: number; w: number; h: number; text: string; color: string }) {
  const words = text.split(" ");
  let lines = [text];
  if (text.length * 6.2 > w - 8 && words.length > 1 && h >= 30) {
    let best = 1;
    for (let i = 1; i < words.length; i++) if (Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length) < Math.abs(words.slice(0, best).join(" ").length - words.slice(best).join(" ").length)) best = i;
    lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.max(7.5, Math.min(11, (w - 8) / (longest * 0.58), (h - 6) / (lines.length * 1.25)));
  return (
    <text x={x} textAnchor="middle" fontSize={size} fill={color} fontWeight={600}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} y={y + size * 0.35 + (i - (lines.length - 1) / 2) * size * 1.2}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** Texto que aparece palabra por palabra. */
function KineticText({ s, delay, animate }: { s: string; delay: number; animate: boolean }) {
  const words = s.split(" ");
  if (!animate || words.length === 1) return <>{s}</>;
  return (
    <>
      {words.map((w, i) => (
        <motion.tspan key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + i * 0.07, duration: 0.25 }}>
          {(i ? " " : "") + w}
        </motion.tspan>
      ))}
    </>
  );
}

/** Centro aproximado de un elemento (para girar o latir sobre sí mismo). */
function center(el: SceneEl): [number, number] {
  switch (el.t) {
    case "rect":
      return [el.x + el.w / 2, el.y + el.h / 2];
    case "circle":
      return [el.cx, el.cy];
    case "line":
      return [(el.x1 + el.x2) / 2, (el.y1 + el.y2) / 2];
    case "text":
      return [el.x, el.y];
    default:
      return [160, 90];
  }
}
function leftEdge(el: SceneEl): number {
  if (el.t === "rect") return el.x;
  if (el.t === "line") return Math.min(el.x1, el.x2);
  if (el.t === "circle") return el.cx - el.r;
  return 0;
}

/** Aplica el movimiento (fx) de un elemento después de que aparece. */
function Fx({ el, enter, children }: { el: SceneEl; enter: number; children: React.ReactNode }) {
  const clipId = `gx${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const fx = el.fx;
  if (!fx) return <>{children}</>;
  const [cx, cy] = center(el);
  const dur = fx.dur ?? 2;
  const ease = fx.ease === "in" ? ([0.55, 0, 1, 0.45] as const) : fx.ease === "linear" ? ("linear" as const) : ("easeInOut" as const);
  const rep = fx.loop ? { repeat: Infinity, repeatDelay: 0.7, repeatType: "loop" as const } : {};
  const delay = enter + 0.5 + (fx.delay ?? 0);
  let g = <>{children}</>;
  if (fx.growX) {
    // Se descubre de izquierda a derecha (como una cortina) en vez de estirarse: así el texto no se deforma.
    const lx = leftEdge(el) - 2;
    const w = 340 - lx;
    g = (
      <motion.g
        initial={fx.loop ? { opacity: 1 } : false}
        animate={fx.loop ? { opacity: [1, 1, 0] } : undefined}
        transition={fx.loop ? { delay, duration: dur + 0.6, times: [0, 0.82, 1], repeat: Infinity, repeatDelay: 0.25 } : undefined}
      >
        <defs>
          <clipPath id={clipId}>
            <motion.rect
              x={lx}
              y={-400}
              height={1200}
              initial={{ width: 0 }}
              animate={{ width: fx.loop ? [0, w, w] : w }}
              transition={fx.loop ? { delay, duration: dur + 0.6, times: [0, 0.75, 1], ease: "easeOut", repeat: Infinity, repeatDelay: 0.25 } : { delay, duration: dur, ease }}
            />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>{g}</g>
      </motion.g>
    );
  }
  if (fx.spin) {
    g = (
      <motion.g animate={{ rotate: fx.spin }} transition={{ delay, duration: dur, ease, ...rep }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {g}
      </motion.g>
    );
  }
  if (fx.pulse) {
    g = (
      <motion.g animate={{ scale: [1, 1.12, 1] }} transition={{ delay, duration: 1.1, repeat: Infinity, repeatDelay: 0.5 }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {g}
      </motion.g>
    );
  }
  if (fx.dx || fx.dy) {
    const dx = fx.dx ?? 0;
    const dy = fx.dy ?? 0;
    g = fx.loop ? (
      // En bucle: llega, se desvanece, vuelve escondido al inicio y reaparece (sin saltos bruscos).
      <motion.g
        initial={{ x: 0, y: 0, opacity: 1 }}
        animate={{ x: [0, dx, dx, 0, 0], y: [0, dy, dy, 0, 0], opacity: [1, 1, 0, 0, 1] }}
        transition={{ delay, duration: dur + 0.9, times: [0, dur / (dur + 0.9), (dur + 0.35) / (dur + 0.9), (dur + 0.45) / (dur + 0.9), 1], ease: fx.ease === "linear" ? "linear" : "easeInOut", repeat: Infinity, repeatDelay: 0.15 }}
      >
        {g}
      </motion.g>
    ) : (
      <motion.g initial={{ x: 0, y: 0 }} animate={{ x: dx, y: dy }} transition={{ delay, duration: dur, ease }}>
        {g}
      </motion.g>
    );
  }
  return g;
}

/** Dónde va el nombre de cada elemento (pegado a él, del lado pedido). */
function tagPos(el: SceneEl): { x: number; y: number; anchor: "start" | "middle" | "end" } | null {
  if (!el.tag) return null;
  if (el.tagX !== undefined && el.tagY !== undefined) return { x: el.tagX, y: el.tagY, anchor: "middle" };
  const at = el.tagAt ?? "r";
  let box: [number, number, number, number] | null = null; // x0, y0, x1, y1
  if (el.t === "rect") box = [el.x, el.y, el.x + el.w, el.y + el.h];
  else if (el.t === "circle") box = [el.cx - el.r, el.cy - el.r, el.cx + el.r, el.cy + el.r];
  else if (el.t === "line") {
    // en las líneas el nombre va junto a la punta
    const ex = el.x2, ey = el.y2;
    box = [ex - 2, ey - 2, ex + 2, ey + 2];
  }
  if (!box) return null;
  const [x0, y0, x1, y1] = box;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (at === "l") return { x: x0 - 5, y: cy + 3.5, anchor: "end" };
  if (at === "t") return { x: cx, y: y0 - 5, anchor: "middle" };
  if (at === "b") return { x: cx, y: y1 + 11, anchor: "middle" };
  return { x: x1 + 5, y: cy + 3.5, anchor: "start" };
}

function Tag({ el, color, delay, anim }: { el: SceneEl; color: string; delay: number; anim: boolean }) {
  const p = tagPos(el);
  if (!p) return null;
  return (
    <motion.text
      initial={anim ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ delay: delay + 0.35, duration: 0.35 }}
      x={p.x}
      y={p.y}
      textAnchor={p.anchor}
      fontSize={9.5}
      fontWeight={700}
      fill={color}
      stroke="rgb(var(--surface))"
      strokeWidth={3}
      strokeLinejoin="round"
      style={{ paintOrder: "stroke" }}
    >
      {el.tag}
    </motion.text>
  );
}

function El(props: { el: SceneEl; fresh: boolean; i: number; still?: boolean; hl: SceneColor | null }) {
  const anim = props.fresh && !props.still;
  // Lo que gira lleva su nombre afuera del giro: así las letras no quedan de cabeza.
  if (props.el.fx?.spin && props.el.tag) {
    const delay = anim ? 0.2 + props.i * 0.13 : 0;
    return (
      <>
        <Fx el={props.el} enter={delay}>
          <ElShape {...props} el={{ ...props.el, tag: undefined }} />
        </Fx>
        <Tag el={props.el} color={COLOR[elColor(props.el)]} delay={delay} anim={anim} />
      </>
    );
  }
  return (
    <Fx el={props.el} enter={anim ? 0.2 + props.i * 0.13 : 0}>
      <ElShape {...props} />
    </Fx>
  );
}

function ElShape({ el, fresh, i, still, hl }: { el: SceneEl; fresh: boolean; i: number; still?: boolean; hl: SceneColor | null }) {
  const anim = fresh && !still;
  const delay = anim ? 0.2 + i * 0.13 : 0;
  // Lo de pasos anteriores sigue visible casi igual: el dibujo no «se apaga».
  const base = still || fresh ? 1 : 0.88;
  const c = elColor(el);
  const match = hl !== null && c === hl;
  // Resaltado: lo que corresponde a la parte activa de la fórmula brilla; lo demás se atenúa.
  const op = hl === null ? base : match ? 1 : 0.5;
  const pop = {
    initial: anim ? { opacity: 0, scale: 0.6 } : false,
    animate: { opacity: op, scale: match ? 1.04 : 1 },
    transition: { opacity: { delay: hl === null ? delay : 0, duration: 0.35 }, scale: anim ? { delay, type: "spring" as const, stiffness: 260, damping: 16 } : { duration: 0.3 } },
  } as const;
  const glow = match ? "url(#hl-glow)" : undefined;

  switch (el.t) {
    case "rect":
      return (
        <motion.g {...pop} style={{ transformOrigin: `${el.x + el.w / 2}px ${el.y + el.h / 2}px` }} filter={glow}>
          <rect x={el.x} y={el.y} width={el.w} height={el.h} rx={el.r ?? 6} fill={el.fill ? FILL[c] : "none"} stroke={COLOR[c]} strokeWidth={match ? 2.4 : 1.6} filter={el.fill && !match ? "url(#soft-shadow)" : undefined} />
          {el.fill && <rect x={el.x + 2} y={el.y + 2} width={el.w - 4} height={Math.min(8, el.h / 3)} rx={Math.max(2, (el.r ?? 6) - 2)} fill="#FFFFFF" opacity={0.28} />}
          {el.label && <BoxLabel x={el.x + el.w / 2} y={el.y + el.h / 2} w={el.w} h={el.h} text={el.label} color={COLOR[c]} />}
          <Tag el={el} color={COLOR[c]} delay={delay} anim={anim} />
        </motion.g>
      );
    case "circle":
      return (
        <motion.g {...pop} style={{ transformOrigin: `${el.cx}px ${el.cy}px` }} filter={glow}>
          {match && (
            <motion.circle cx={el.cx} cy={el.cy} r={el.r + 4} fill="none" stroke={COLOR[c]} strokeWidth={1.2} initial={{ opacity: 0.8, scale: 1 }} animate={{ opacity: 0, scale: 1.9 }} transition={{ duration: 1.2, repeat: Infinity }} style={{ transformOrigin: `${el.cx}px ${el.cy}px` }} />
          )}
          <circle cx={el.cx} cy={el.cy} r={el.r} fill={el.hollow ? "rgb(var(--surface))" : el.fill ? FILL[c] : COLOR[c]} stroke={COLOR[c]} strokeWidth={el.hollow || el.fill ? 1.8 : 0} filter={el.r > 6 && !match ? "url(#soft-shadow)" : undefined} />
          {el.fill && el.r > 8 && <ellipse cx={el.cx - el.r * 0.3} cy={el.cy - el.r * 0.35} rx={el.r * 0.35} ry={el.r * 0.22} fill="#FFFFFF" opacity={0.35} />}
          {el.label && (
            <text x={el.cx} y={el.cy - el.r - 5} textAnchor="middle" fontSize={10.5} fill={COLOR[c]} fontWeight={600}>
              {el.label}
            </text>
          )}
          <Tag el={el} color={COLOR[c]} delay={delay} anim={anim} />
        </motion.g>
      );
    case "line": {
      const mx = (el.x1 + el.x2) / 2;
      const my = (el.y1 + el.y2) / 2;
      return (
        <motion.g initial={false} animate={{ opacity: op }} transition={{ duration: 0.35 }} filter={glow}>
          <motion.line
            x1={el.x1}
            y1={el.y1}
            x2={el.x2}
            y2={el.y2}
            stroke={COLOR[c]}
            strokeWidth={(el.w ?? 1.6) + (match ? 1 : 0)}
            strokeDasharray={el.dash ? "4 4" : undefined}
            markerEnd={el.arrow ? `url(#ar-${c})` : undefined}
            strokeLinecap="round"
            initial={anim && !el.dash ? { pathLength: 0 } : anim ? { opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay, duration: 0.6, ease: "easeOut" }}
          />
          {el.label && (
            <motion.text initial={anim ? { opacity: 0, y: 4 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: delay + 0.45 }} x={mx} y={my - 6} textAnchor="middle" fontSize={10.5} fill={COLOR[c]} fontWeight={600}>
              {el.label}
            </motion.text>
          )}
          <Tag el={el} color={COLOR[c]} delay={delay} anim={anim} />
        </motion.g>
      );
    }
    case "path":
      return (
        <motion.g initial={false} animate={{ opacity: op }} transition={{ duration: 0.35 }} filter={glow}>
          <motion.path
            d={el.d}
            fill={el.fill ? FILL[c] : "none"}
            stroke={COLOR[c]}
            strokeWidth={(el.w ?? 2) + (match ? 1 : 0)}
            strokeDasharray={el.dash ? "4 4" : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={anim ? (el.fill || el.dash ? { opacity: 0 } : { pathLength: 0, opacity: 1 }) : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay, duration: 1.1, ease: "easeInOut" }}
          />
          <Tag el={el} color={COLOR[c]} delay={delay} anim={anim} />
        </motion.g>
      );
    case "text":
      return (
        <motion.text
          initial={anim ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: op, y: 0 }}
          transition={{ delay: hl === null ? delay : 0, duration: 0.4 }}
          x={el.x}
          y={el.y}
          textAnchor={el.anchor ?? "middle"}
          fontSize={el.size ?? 12}
          fontWeight={el.bold || match ? 700 : 500}
          fill={COLOR[c]}
          filter={glow}
        >
          <KineticText s={el.s} delay={delay} animate={anim} />
        </motion.text>
      );
    default:
      return null;
  }
}

function SvgDefs() {
  return (
    <defs>
      {(Object.keys(COLOR) as SceneColor[]).map((c) => (
        <marker key={c} id={`ar-${c}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={COLOR[c]} />
        </marker>
      ))}
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="rgb(0,0,0)" floodOpacity="0.16" />
      </filter>
      <filter id="hl-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {(Object.keys(COLOR) as SceneColor[]).map((c) => (
        <radialGradient key={c} id={`blob-${c}`}>
          <stop offset="0%" style={{ stopColor: COLOR[c], stopOpacity: 0.16 }} />
          <stop offset="100%" style={{ stopColor: COLOR[c], stopOpacity: 0 }} />
        </radialGradient>
      ))}
      <pattern id="lesson-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0V16" fill="none" stroke="rgb(var(--text) / 0.05)" strokeWidth="0.6" />
      </pattern>
    </defs>
  );
}

/* ------------------------------------------------------ fórmula interactiva */
function Formula({ el, fresh, active, onPick }: { el: FormulaEl; fresh: boolean; active: number | null; onPick: (i: number) => void }) {
  return (
    <div className="flex justify-center border-t border-line bg-surface px-3 py-3">
      <div className="flex flex-wrap items-start justify-center gap-x-1.5 gap-y-2">
        {el.parts.map((p, i) => {
          const colored = !!p.c && p.c !== "text" && p.c !== "dim";
          const on = active === i;
          const Tag = colored ? motion.button : motion.span;
          return (
            <Tag
              key={i}
              {...(colored ? { type: "button" as const, onClick: () => onPick(i), "aria-pressed": on, "aria-label": `Qué hace ${p.s}` } : {})}
              initial={fresh ? { opacity: 0, y: 10, scale: 0.9 } : false}
              animate={{ opacity: active !== null && !on && colored ? 0.45 : 1, y: 0, scale: on ? 1.12 : 1 }}
              transition={{ delay: fresh && active === null ? 0.1 + i * 0.16 : 0, type: "spring", stiffness: 320, damping: 20 }}
              className={clsx("flex flex-col items-center rounded-lg px-1 py-0.5", colored && "cursor-pointer")}
              style={on && p.c ? { background: SOFT_BG[p.c], boxShadow: `0 0 0 1.5px ${COLOR[p.c]}` } : undefined}
            >
              <span className="whitespace-pre font-serif text-[1.05rem] leading-tight sm:text-xl" style={{ color: p.c ? COLOR[p.c] : "rgb(var(--text))", fontWeight: p.c ? 600 : 400 }}>
                {p.s}
              </span>
              {p.label && (
                <>
                  <span className="h-2 w-px" style={{ background: p.c ? COLOR[p.c] : "rgb(var(--text-dim))" }} />
                  <span className="max-w-[7.5rem] text-center text-[0.62rem] font-medium leading-tight sm:text-[0.7rem]" style={{ color: p.c ? COLOR[p.c] : "rgb(var(--text-dim))" }}>
                    {p.label}
                  </span>
                </>
              )}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

/** Tarjeta centrada: qué hace la parte activa de la fórmula y qué dibuja en la gráfica. */
function PartExplainer({ formula, colored, active, graphFor, onPick }: { formula: FormulaEl; colored: number[]; active: number | null; graphFor: (i: number) => string | null; onPick: (i: number) => void }) {
  if (!colored.length) return null;
  // si la parte elegida era de la escena anterior (y esta fórmula no la tiene), se vuelve a la primera
  const cur = active !== null && colored.includes(active) && formula.parts[active] ? active : colored[0];
  const p = formula.parts[cur];
  if (!p) return null;
  const c = p.c ?? "accent";
  const graph = graphFor(cur);
  return (
    <div className="border-t border-line bg-ink/60 px-4 py-3">
      <p className="mb-2 flex items-center justify-center gap-1.5 text-center text-[0.7rem] font-bold uppercase tracking-wide text-parchment-dim">
        <Sparkles size={13} className="text-accent-deep" /> ¿Qué hace cada parte?
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={cur}
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="mx-auto max-w-md rounded-2xl border-2 bg-surface px-4 py-3 text-center shadow-soft"
          style={{ borderColor: COLOR[c] }}
          aria-live="polite"
        >
          <p className="font-serif text-2xl font-semibold leading-tight" style={{ color: COLOR[c] }}>
            {p.s.trim()}
          </p>
          {p.label && <p className="mt-1 text-[0.95rem] font-semibold text-parchment">{p.label.charAt(0).toUpperCase() + p.label.slice(1)}</p>}
          {graph && (
            <p className="mt-1.5 text-sm leading-snug text-parchment-dim">
              <span className="font-semibold" style={{ color: COLOR[c] }}>
                En la gráfica:
              </span>{" "}
              {graph}
            </p>
          )}
        </motion.div>
      </AnimatePresence>
      {colored.length > 1 && (
        <div className="mt-2.5 flex justify-center gap-1.5">
          {colored.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => onPick(i)}
              aria-label={`Parte ${formula.parts[i].s.trim()}`}
              className="h-2 rounded-full transition-all"
              style={{ width: i === cur ? 22 : 8, background: i === cur ? COLOR[formula.parts[i].c ?? "accent"] : "rgb(var(--text) / 0.18)" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- resumen */
type LessonSummary = { ideas: { title: string; text: string }[]; formula: string | null; keywords: string[] };

/** Resumen del video armado con las propias diapositivas: ideas clave, fórmula y palabras clave. */
function buildSummary(scenes: LessonScene[]): LessonSummary {
  // Primera oración completa (hasta . ! ?), sin cortar en «:» ni «;»
  const firstSentence = (say: string) => {
    const m = say.match(/^[^.!?]+[.!?]?/);
    let t = (m ? m[0] : say).trim().replace(/[:;,]\s*$/, ".");
    if (!/[.!?…]$/.test(t)) t += ".";
    return t.length > 170 ? t.slice(0, 167).replace(/\s+\S*$/, "") + "…" : t;
  };
  // Hasta 5 ideas repartidas por toda la lección (primera y última siempre)
  const n = scenes.length;
  const want = Math.min(5, n);
  const picks = Array.from(new Set(Array.from({ length: want }, (_, k) => (want === 1 ? 0 : Math.round((k * (n - 1)) / (want - 1))))));
  const ideas = picks.map((i) => ({ title: scenes[i].title, text: firstSentence(scenes[i].say) }));
  let formula: string | null = null;
  for (let i = n - 1; i >= 0 && !formula; i--) {
    const f = scenes[i].els.find((e) => e.t === "formula") as FormulaEl | undefined;
    if (f) formula = f.parts.map((p) => p.s).join("");
  }
  const keywords = Array.from(new Set(scenes.flatMap((s) => s.keywords))).slice(0, 8);
  return { ideas, formula, keywords };
}

function SummaryCard({ scenes, compact }: { scenes: LessonScene[]; compact?: boolean }) {
  const sum = useMemo(() => buildSummary(scenes), [scenes]);
  return (
    <div className={clsx("text-left", compact ? "" : "rounded-2xl border border-accent/30 bg-accent-soft/40 p-4 shadow-soft")}>
      <p className="flex items-center gap-2 font-serif text-lg">
        <ListChecks size={18} className="text-accent-deep" /> Resumen del video
      </p>
      <ol className="mt-2 space-y-2">
        {sum.ideas.map((x, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }} className="flex gap-2.5 text-sm leading-snug">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>
            <span>
              <span className="font-semibold">{x.title}.</span> <span className="text-parchment-dim">{x.text}</span>
            </span>
          </motion.li>
        ))}
      </ol>
      {sum.formula && (
        <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-center font-serif text-lg italic" aria-label="Fórmula clave">
          {sum.formula}
        </p>
      )}
      {sum.keywords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {sum.keywords.map((k) => (
            <span key={k} className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent-deep">
              {k}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- portada */
function estimateMinutes(scenes: LessonScene[]) {
  const words = scenes.reduce((n, s) => n + s.say.split(/\s+/).length, 0);
  return Math.max(1, Math.round((words / 2.5 + scenes.length * 1.5) / 60));
}

function LessonCover({ scenes, title, onPlay }: { scenes: LessonScene[]; title: string; onPlay: () => void }) {
  const first = scenes[0];
  const mins = estimateMinutes(scenes);
  const [showSum, setShowSum] = useState(false);
  return (
    <div className="card overflow-hidden">
      <button type="button" onClick={onPlay} className="group relative block w-full overflow-hidden bg-ink text-left" aria-label="Ver la lección animada">
        <div className="relative aspect-[16/10] w-full">
          <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full opacity-70 blur-[1.5px] transition duration-500 group-hover:scale-[1.03]" aria-hidden>
            <SvgDefs />
            <rect width="320" height="180" fill="url(#lesson-grid)" />
            {first.els.map((el, i) => (el.t === "formula" ? null : <El key={i} el={el} fresh={false} still i={i} hl={null} />))}
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
          <motion.span
            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-on-accent shadow-glow"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Play size={28} className="translate-x-0.5" fill="currentColor" />
          </motion.span>
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-white/80">Lección animada</p>
            <p className="font-serif text-xl leading-tight drop-shadow">{title}</p>
            <p className="mt-1 inline-flex items-center gap-2 text-xs text-white/85">
              <span className="inline-flex items-center gap-1">
                <Clock size={12} /> ~{mins} min
              </span>
              <span>·</span>
              <span>{scenes.length} diapositivas</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Volume2 size={12} /> con voz
              </span>
            </p>
          </div>
        </div>
      </button>
      <p className="px-5 pt-3 text-center text-sm text-parchment-dim">Presiona el video para empezar. Toca la imagen para pasar a la siguiente diapositiva.</p>
      <div className="px-5 pb-4 pt-2 text-center">
        <button
          type="button"
          onClick={() => setShowSum((x) => !x)}
          aria-expanded={showSum}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-accent-deep hover:border-accent/50"
        >
          <ListChecks size={15} /> {showSum ? "Ocultar resumen" : "Ver resumen"}
          <ChevronDown size={14} className={clsx("transition", showSum && "rotate-180")} />
        </button>
        <AnimatePresence initial={false}>
          {showSum && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-3">
                <SummaryCard scenes={scenes} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- player */
export function LessonPlayer({ scenes, title }: { scenes: LessonScene[]; title: string }) {
  const [started, setStarted] = useState(false);
  if (!started) return <LessonCover scenes={scenes} title={title} onPlay={() => setStarted(true)} />;
  return <Player scenes={scenes} title={title} />;
}

function Player({ scenes, title }: { scenes: LessonScene[]; title: string }) {
  const [idx, setIdx] = useState(0);
  const [audioOn, setAudioOn] = useState(true);
  const [auto, setAuto] = useState(true);
  const [word, setWord] = useState<[number, number] | null>(null);
  const [done, setDone] = useState(false);
  const [slow, setSlow] = useState(false);
  const [settings, setSettings] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const { supported, voices, voice, chosen, choose } = useSpanishVoice();
  const autoRef = useRef(auto);
  const speechRef = useRef<SpeechControl | null>(null);
  autoRef.current = auto;
  const slowRef = useRef(slow);
  slowRef.current = slow;
  const scene = scenes[idx];

  // Inicio de la diapositiva actual (último «clear»)
  const groupStart = useMemo(() => {
    for (let i = idx; i >= 0; i--) if (scenes[i].clear) return i;
    return 0;
  }, [scenes, idx]);
  const layers = useMemo(() => scenes.slice(groupStart, idx + 1).map((s, k, arr) => ({ els: s.els, fresh: k === arr.length - 1, key: groupStart + k })), [scenes, idx, groupStart]);
  const formula = useMemo(
    () => [...layers].reverse().flatMap((l) => l.els.filter((e) => e.t === "formula").map((e) => ({ e: e as FormulaEl, fresh: l.fresh, links: scenes[l.key].links })))[0],
    [layers, scenes],
  );
  const graphEls = useMemo(() => layers.flatMap((l) => l.els.filter((e) => e.t !== "formula")), [layers]);
  const colored = useMemo(() => (formula ? formula.e.parts.map((p, i) => (p.c && p.c !== "text" && p.c !== "dim" ? i : -1)).filter((i) => i >= 0) : []), [formula]);

  const graphFor = useCallback(
    (i: number) => {
      if (!formula) return null;
      const custom = formula.links?.find((l) => l.part === i)?.graph;
      if (custom) return custom;
      const c = formula.e.parts[i].c;
      const names = Array.from(new Set(graphEls.filter((e) => elColor(e) === c).map(describe).filter(Boolean))) as string[];
      if (!names.length) return null;
      const list = names.length > 2 ? `${names.slice(0, 2).join(", ")} y ${names.length - 2} más` : names.join(" y ");
      return `es ${list}, del mismo color.`;
    },
    [formula, graphEls],
  );

  // Paso automático por las partes de la fórmula, después de que entran los elementos
  useEffect(() => {
    setActive(null);
    setManual(false);
  }, [idx]);
  useEffect(() => {
    if (manual || colored.length === 0 || done) return;
    const startDelay = formula?.fresh ? 1400 + colored.length * 150 : 900;
    const step = slow ? 3800 : 2800;
    let k = 0;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      setActive(colored[0]);
      iv = setInterval(() => {
        k = (k + 1) % colored.length;
        setActive(colored[k]);
      }, step);
    }, startDelay);
    return () => {
      clearTimeout(t);
      if (iv) clearInterval(iv);
    };
  }, [colored, manual, done, slow, formula?.fresh, idx]);
  const pick = (i: number) => {
    setManual(true);
    setActive(i);
  };
  const hlRaw = active !== null && formula ? formula.e.parts[active]?.c ?? null : null;
  // Si ninguna parte del dibujo tiene ese color, no se atenúa nada (antes se apagaba todo el dibujo).
  const hl = hlRaw !== null && graphEls.some((e) => elColor(e) === hlRaw) ? hlRaw : null;

  // Leyenda de colores solo cuando no hay fórmula que explicar
  const legend = useMemo(() => {
    if (colored.length) return [];
    const items: { c: SceneColor; label: string }[] = [];
    layers
      .slice()
      .reverse()
      .forEach((l) =>
        l.els.forEach((e) => {
          const c = elColor(e);
          const label = "label" in e ? (e as { label?: string }).label : undefined;
          if (!label || c === "text" || c === "dim" || items.some((x) => x.c === c)) return;
          items.push({ c, label: label.length > 30 ? label.slice(0, 29) + "…" : label });
        }),
      );
    return items.length >= 2 ? items.slice(0, 5) : [];
  }, [layers, colored.length]);

  const next = useCallback(() => {
    setIdx((i) => {
      if (i < scenes.length - 1) return i + 1;
      setDone(true);
      setAuto(false);
      return i;
    });
  }, [scenes.length]);
  const nextRef = useRef(next);
  nextRef.current = next;
  const prev = useCallback(() => {
    setDone(false);
    setIdx((i) => Math.max(0, i - 1));
  }, []);
  const restart = () => {
    setDone(false);
    setIdx(0);
  };

  // Flechas del teclado y barra espaciadora
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.key === "ArrowRight") (done ? restart() : next(), e.preventDefault());
      else if (e.key === "ArrowLeft") (prev(), e.preventDefault());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, next, prev]);

  // Narración natural, frase por frase
  useEffect(() => {
    setWord(null);
    let after: ReturnType<typeof setTimeout> | undefined;
    const started = Date.now();
    // Tiempo mínimo en pantalla: el que toma leer el texto y ver la animación (si la voz falla o termina antes).
    const minDur = Math.min(11000, Math.max(4500, scene.say.length * 62)) * (slow ? 1.4 : 1);
    if (!supported || !audioOn || done) {
      if (autoRef.current && !done) {
        after = setTimeout(() => nextRef.current(), minDur);
        return () => clearTimeout(after);
      }
      return;
    }
    const stop = speakNatural(scene.say, {
      voice,
      slow,
      keywords: scene.keywords,
      intro: sceneIntro(idx, scene.title),
      onWord: setWord,
      onEnd: () => {
        if (autoRef.current) after = setTimeout(() => autoRef.current && nextRef.current(), Math.max(slowRef.current ? 1600 : 800, minDur - (Date.now() - started)));
      },
    });
    speechRef.current = stop;
    return () => {
      stop();
      if (speechRef.current === stop) speechRef.current = null;
      if (after) clearTimeout(after);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    // `auto` no va aquí: pausar no debe reiniciar la narración
  }, [idx, audioOn, voice?.voiceURI, done, slow, supported, !audioOn && auto]);

  const say = scene.say;
  const subtitle = word ? (
    <>
      {say.slice(0, word[0])}
      <mark className="rounded bg-accent/30 px-0.5 text-parchment">{say.slice(word[0], word[1])}</mark>
      {say.slice(word[1])}
    </>
  ) : (
    say
  );
  const tint = SLIDE_TINTS[scenes.slice(0, groupStart + 1).filter((s) => s.clear).length % SLIDE_TINTS.length];

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="min-w-0">
          <p className="eyebrow">Lección animada</p>
          <p className="truncate font-serif text-lg leading-tight">{title}</p>
        </div>
        <span className="shrink-0 rounded-full bg-parchment/10 px-3 py-1 font-mono text-xs">
          {idx + 1}/{scenes.length}
        </span>
      </div>

      {/* Escenario: tocar avanza a la siguiente diapositiva */}
      <button type="button" onClick={() => (done ? restart() : next())} className="group relative block w-full overflow-hidden bg-ink text-left" aria-label={done ? "Repetir la lección" : "Siguiente escena"}>
        <div className="relative aspect-[16/10] w-full">
          <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
            <SvgDefs />
            {/* Fondo vivo: manchas suaves que cambian de color en cada diapositiva */}
            <motion.circle key={`b1-${groupStart}`} r={110} fill={`url(#blob-${tint})`} initial={{ cx: 40, cy: 30, opacity: 0 }} animate={{ cx: [40, 70, 40], cy: [30, 50, 30], opacity: 1 }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", opacity: { duration: 0.8 } }} />
            <motion.circle key={`b2-${groupStart}`} r={90} fill={`url(#blob-${tint})`} initial={{ cx: 290, cy: 160, opacity: 0 }} animate={{ cx: [290, 260, 290], cy: [160, 140, 160], opacity: 0.8 }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", opacity: { duration: 0.8 } }} />
            <rect width="320" height="180" fill="url(#lesson-grid)" />
            <AnimatePresence mode="wait">
              <motion.g
                key={groupStart}
                initial={{ opacity: 0, x: 36, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -36, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "160px 90px" }}
              >
                {layers.map((l) => (
                  <g key={l.key}>
                    {l.els.map((el, i) => (el.t === "formula" ? null : <El key={`${l.key}-${i}`} el={el} fresh={l.fresh} i={i} hl={hl} />))}
                  </g>
                ))}
              </motion.g>
            </AnimatePresence>
          </svg>

          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.6 }}
                className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-surface/95 px-4 py-2.5 shadow-soft backdrop-blur"
              >
                <span>
                  <span className="block font-serif text-base leading-tight">¡Lección completada!</span>
                  <span className="block text-xs text-parchment-faint">Abajo tienes el resumen del video</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-on-accent">
                  <RotateCcw size={13} /> Ver de nuevo
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          {!done && idx === 0 && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-[0.7rem] text-parchment-dim shadow-soft"
            >
              <Hand size={12} /> Toca para avanzar
            </motion.span>
          )}
        </div>
      </button>

      {/* Fórmula (cada parte con color se puede tocar) y explicación parte ↔ gráfica */}
      <AnimatePresence initial={false}>
        {formula && (
          <motion.div key={formula.e.parts.map((p) => p.s).join("")} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <Formula el={formula.e} fresh={formula.fresh} active={active} onPick={pick} />
            <PartExplainer formula={formula.e} colored={colored} active={active} graphFor={graphFor} onPick={pick} />
          </motion.div>
        )}
      </AnimatePresence>

      {legend.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-line bg-surface px-5 py-2 text-[0.72rem]" aria-label="Qué significa cada color">
          <span className="font-semibold text-parchment-dim">Colores:</span>
          {legend.map((x) => (
            <span key={x.c} className="inline-flex items-center gap-1 font-medium" style={{ color: COLOR[x.c] }}>
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLOR[x.c] }} aria-hidden />
              {x.label}
            </span>
          ))}
        </div>
      )}

      {/* Progreso por diapositivas */}
      <div className="flex gap-1 border-t border-line px-5 pt-3">
        {scenes.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDone(false);
              setIdx(i);
            }}
            aria-label={`Escena ${i + 1}`}
            className="relative h-1.5 flex-1 overflow-hidden rounded-full"
            style={{ background: "rgb(var(--text) / 0.12)" }}
          >
            <motion.span className="absolute inset-y-0 left-0 rounded-full bg-accent" initial={false} animate={{ width: i <= idx ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
          </button>
        ))}
      </div>

      {/* Título, palabras clave y subtítulo: centrados */}
      <div className="px-5 py-4 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }}>
            <p className="font-serif text-2xl leading-tight">
              {scene.title.split(" ").map((w, i) => (
                <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 14, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: i * 0.06, duration: 0.35 }}>
                  {w}&nbsp;
                </motion.span>
              ))}
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {scene.keywords.map((k, i) => (
                <motion.span
                  key={k}
                  initial={{ opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.12, type: "spring", stiffness: 340, damping: 16 }}
                  className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-deep shadow-sm"
                >
                  {k}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mx-auto mt-3 max-w-xl rounded-2xl border border-accent/30 bg-ink px-4 py-3 text-[1.02rem] leading-relaxed text-parchment/90 shadow-soft"
              aria-live="polite"
            >
              {subtitle}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Resumen del video al terminar */}
      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="border-t border-line px-5 py-4">
            <SummaryCard scenes={scenes} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controles */}
      <div className="relative flex items-center gap-2 border-t border-line px-4 py-3">
        <button onClick={prev} disabled={idx === 0} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Escena anterior">
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => {
            if (done) {
              restart();
              setAuto(true);
              return;
            }
            const playing = !auto;
            setAuto(playing);
            if (!supported || !audioOn) return;
            // Pausar detiene la voz donde va; Reproducir la retoma desde esa frase (pausa propia, funciona con cualquier voz)
            const sp = speechRef.current;
            if (!playing) sp?.pause();
            else if (sp?.paused()) sp.resume();
            else if (!window.speechSynthesis.speaking) nextRef.current();
          }}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent"
        >
          {auto ? <Pause size={16} /> : <Play size={16} />} {auto ? "Pausar" : "Reproducir"}
        </button>
        <button onClick={next} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line" aria-label="Siguiente escena">
          <ChevronRight size={18} />
        </button>
        <button
          onClick={() => setAudioOn((a) => !a)}
          className={clsx("ml-auto inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm", audioOn ? "border-accent text-accent-deep" : "border-line text-parchment-dim")}
          aria-pressed={audioOn}
        >
          {audioOn ? <Volume2 size={16} /> : <VolumeX size={16} />} <span className="hidden min-[400px]:inline">{audioOn ? "Con voz" : "Sin voz"}</span>
          <span className="sr-only min-[400px]:hidden">{audioOn ? "Con voz" : "Sin voz"}</span>
        </button>
        <button
          onClick={() => setSettings((s) => !s)}
          className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-full border", settings || slow ? "border-lavender-deep bg-lavender-soft text-lavender-deep" : "border-line text-parchment-dim")}
          aria-label="Ajustes de la lección"
          aria-expanded={settings}
        >
          <Settings2 size={17} />
        </button>

        <AnimatePresence>
          {settings && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-[calc(100%+6px)] right-3 z-20 w-[min(20rem,calc(100%-1.5rem))] rounded-2xl border border-line bg-surface p-4 shadow-soft"
            >
              <button
                onClick={() => setSlow((x) => !x)}
                className={clsx("flex w-full items-center justify-between rounded-xl border px-3 py-2 text-sm", slow ? "border-lavender-deep bg-lavender-soft text-lavender-deep" : "border-line")}
                aria-pressed={slow}
              >
                <span>🐢 Más despacio</span>
                <span className="text-xs font-semibold">{slow ? "Activado" : "Desactivado"}</span>
              </button>
              <label className="mt-3 block text-xs font-semibold text-parchment-dim" htmlFor="lesson-voice">
                Voz
              </label>
              {supported && voices.length > 0 ? (
                <select
                  id="lesson-voice"
                  value={chosen && voices.some((v) => v.voiceURI === chosen) ? chosen : ""}
                  onChange={(e) => choose(e.target.value || null)}
                  className="input mt-1 !py-2 text-sm"
                >
                  <option value="">Automática (la más natural){voices[0] ? ` · ${voiceLabel(voices[0])}` : ""}</option>
                  {voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {voiceLabel(v)}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-xs text-parchment-faint">Este navegador no ofrece voces en español.</p>
              )}
              <p className="mt-2 text-[0.7rem] leading-snug text-parchment-faint">Las voces marcadas como «natural» suenan más humanas. En Chrome y Edge suele haber más.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!supported && <p className="px-5 pb-3 text-xs text-parchment-faint">Tu navegador no tiene voz sintética: puedes leer los subtítulos.</p>}
    </div>
  );
}
