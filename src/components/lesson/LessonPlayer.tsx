"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Hand, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

/* ------------------------------------------------------------------ voz */
function useVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  useEffect(() => {
    if (!supported) return;
    const pick = () => {
      const vs = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("es"));
      setVoice(vs.find((v) => /es-(mx|us|419)/i.test(v.lang)) ?? vs.find((v) => /es-es/i.test(v.lang)) ?? vs[0] ?? null);
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pick);
      window.speechSynthesis.cancel();
    };
  }, [supported]);
  return { supported, voice };
}

/* --------------------------------------------------------- elementos SVG */
/** Etiqueta dentro de una caja: se reparte en 2 líneas y reduce la letra para no salirse. */
function BoxLabel({ x, y, w, h, text, color }: { x: number; y: number; w: number; h: number; text: string; color: string }) {
  const words = text.split(" ");
  let lines = [text];
  if (text.length * 6.2 > w - 8 && words.length > 1 && h >= 30) {
    // partir en dos líneas lo más parejas posible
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

function El({ el, fresh, i }: { el: SceneEl; fresh: boolean; i: number }) {
  const delay = fresh ? 0.15 + i * 0.12 : 0;
  const op = fresh ? 1 : 0.55;
  const appear = { initial: fresh ? { opacity: 0, scale: 0.85 } : false, animate: { opacity: op, scale: 1 }, transition: { delay, duration: 0.45 } } as const;
  switch (el.t) {
    case "rect": {
      const c = el.c ?? "accent";
      return (
        <motion.g {...appear} style={{ transformOrigin: `${el.x + el.w / 2}px ${el.y + el.h / 2}px` }}>
          <rect x={el.x} y={el.y} width={el.w} height={el.h} rx={el.r ?? 6} fill={el.fill ? FILL[c] : "none"} stroke={COLOR[c]} strokeWidth={1.6} filter={el.fill ? "url(#soft-shadow)" : undefined} />
          {el.fill && <rect x={el.x + 2} y={el.y + 2} width={el.w - 4} height={Math.min(8, el.h / 3)} rx={Math.max(2, (el.r ?? 6) - 2)} fill="#FFFFFF" opacity={0.28} />}
          {el.label && <BoxLabel x={el.x + el.w / 2} y={el.y + el.h / 2} w={el.w} h={el.h} text={el.label} color={COLOR[c]} />}
        </motion.g>
      );
    }
    case "circle": {
      const c = el.c ?? "accent";
      return (
        <motion.g {...appear} style={{ transformOrigin: `${el.cx}px ${el.cy}px` }}>
          <circle cx={el.cx} cy={el.cy} r={el.r} fill={el.hollow ? "rgb(var(--surface))" : el.fill ? FILL[c] : COLOR[c]} stroke={COLOR[c]} strokeWidth={el.hollow || el.fill ? 1.8 : 0} filter={el.r > 6 ? "url(#soft-shadow)" : undefined} />
          {el.fill && el.r > 8 && <ellipse cx={el.cx - el.r * 0.3} cy={el.cy - el.r * 0.35} rx={el.r * 0.35} ry={el.r * 0.22} fill="#FFFFFF" opacity={0.35} />}
          {el.label && (
            <text x={el.cx} y={el.cy - el.r - 5} textAnchor="middle" fontSize={10.5} fill={COLOR[c]} fontWeight={600}>
              {el.label}
            </text>
          )}
        </motion.g>
      );
    }
    case "line": {
      const c = el.c ?? "dim";
      const mx = (el.x1 + el.x2) / 2;
      const my = (el.y1 + el.y2) / 2;
      return (
        <g opacity={op}>
          <motion.line
            x1={el.x1}
            y1={el.y1}
            x2={el.x2}
            y2={el.y2}
            stroke={COLOR[c]}
            strokeWidth={el.w ?? 1.6}
            strokeDasharray={el.dash ? "4 4" : undefined}
            markerEnd={el.arrow ? `url(#ar-${c})` : undefined}
            initial={fresh && !el.dash ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ delay, duration: 0.6 }}
          />
          {el.label && (
            <motion.text initial={fresh ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: delay + 0.4 }} x={mx} y={my - 6} textAnchor="middle" fontSize={10.5} fill={COLOR[c]} fontWeight={600}>
              {el.label}
            </motion.text>
          )}
        </g>
      );
    }
    case "path": {
      const c = el.c ?? "sky";
      return (
        <motion.path
          d={el.d}
          fill={el.fill ? FILL[c] : "none"}
          stroke={COLOR[c]}
          strokeWidth={el.w ?? 2}
          strokeDasharray={el.dash ? "4 4" : undefined}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={fresh ? (el.fill || el.dash ? { opacity: 0 } : { pathLength: 0, opacity: 1 }) : false}
          animate={{ pathLength: 1, opacity: op }}
          transition={{ delay, duration: 0.9, ease: "easeInOut" }}
        />
      );
    }
    case "text":
      return (
        <motion.text
          {...appear}
          x={el.x}
          y={el.y}
          textAnchor={el.anchor ?? "middle"}
          fontSize={el.size ?? 12}
          fontWeight={el.bold ? 700 : 500}
          fill={COLOR[el.c ?? "text"]}
          style={{ transformOrigin: `${el.x}px ${el.y}px` }}
        >
          {el.s}
        </motion.text>
      );
    default:
      return null;
  }
}

function Formula({ el, fresh }: { el: Extract<SceneEl, { t: "formula" }>; fresh: boolean }) {
  return (
    <div className="pointer-events-none flex justify-center border-t border-line bg-surface px-3 py-3">
      <div className="flex flex-wrap items-start justify-center gap-x-1.5 gap-y-2">
        {el.parts.map((p, i) => (
          <motion.span
            key={i}
            initial={fresh ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: fresh ? 0.1 + i * 0.18 : 0 }}
            className="flex flex-col items-center"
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
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- player */
export function LessonPlayer({ scenes, title }: { scenes: LessonScene[]; title: string }) {
  const [idx, setIdx] = useState(0);
  const [audioOn, setAudioOn] = useState(true);
  const [auto, setAuto] = useState(false);
  const [word, setWord] = useState<[number, number] | null>(null);
  const [done, setDone] = useState(false);
  const [slow, setSlow] = useState(false);
  const slowRef = useRef(slow);
  slowRef.current = slow;
  const { supported, voice } = useVoice();
  const autoRef = useRef(auto);
  autoRef.current = auto;
  const scene = scenes[idx];

  // Elementos acumulados desde el último «clear»
  const layers = useMemo(() => {
    let start = 0;
    for (let i = idx; i >= 0; i--)
      if (scenes[i].clear) {
        start = i;
        break;
      }
    return scenes.slice(start, idx + 1).map((s, k, arr) => ({ els: s.els, fresh: k === arr.length - 1, key: start + k }));
  }, [scenes, idx]);
  const formula = [...layers].reverse().flatMap((l) => l.els.filter((e) => e.t === "formula").map((e) => ({ e: e as Extract<SceneEl, { t: "formula" }>, fresh: l.fresh })))[0];

  // Leyenda de colores: qué significa cada color en la escena (primero la fórmula, luego el dibujo).
  const legend = useMemo(() => {
    const items: { c: SceneColor; label: string }[] = [];
    const add = (c: SceneColor | undefined, label: string | undefined) => {
      if (!c || !label || c === "text" || c === "dim" || items.some((x) => x.c === c)) return;
      items.push({ c, label: label.length > 30 ? label.slice(0, 29) + "…" : label });
    };
    formula?.e.parts.forEach((p) => add(p.c, p.label));
    [...layers].reverse().forEach((l) => l.els.forEach((e) => e.t !== "formula" && "label" in e && add((e as { c?: SceneColor }).c, (e as { label?: string }).label)));
    return items.length >= 2 ? items.slice(0, 5) : [];
  }, [layers, formula]);

  const next = useCallback(() => {
    if (idx < scenes.length - 1) setIdx((i) => i + 1);
    else {
      setDone(true);
      setAuto(false);
    }
  }, [idx, scenes.length]);
  const prev = () => {
    setDone(false);
    setIdx((i) => Math.max(0, i - 1));
  };

  // Narración
  useEffect(() => {
    setWord(null);
    if (!supported) return;
    window.speechSynthesis.cancel();
    if (!audioOn || done) {
      if (auto && !done) {
        const t = setTimeout(next, slow ? 7000 : 4500);
        return () => clearTimeout(t);
      }
      return;
    }
    const u = new SpeechSynthesisUtterance(scene.say);
    u.lang = voice?.lang ?? "es-MX";
    if (voice) u.voice = voice;
    u.rate = slow ? 0.85 : 0.98;
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      const len = e.charLength || scene.say.slice(e.charIndex).search(/[\s,.;:]|$/);
      setWord([e.charIndex, e.charIndex + Math.max(1, len)]);
    };
    u.onend = () => {
      setWord(null);
      if (autoRef.current) setTimeout(next, slowRef.current ? 1600 : 700);
    };
    const t = setTimeout(() => window.speechSynthesis.speak(u), 250);
    return () => {
      clearTimeout(t);
      u.onend = null;
      window.speechSynthesis.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, audioOn, voice, done, auto, slow]);

  useEffect(() => () => (supported ? window.speechSynthesis.cancel() : undefined), [supported]);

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

      {/* Escenario: tocar avanza */}
      <button
        type="button"
        onClick={() => (done ? (setDone(false), setIdx(0)) : next())}
        className="group relative block w-full bg-ink text-left"
        aria-label={done ? "Repetir la lección" : "Siguiente escena"}
      >
        <div className="relative aspect-[16/10] w-full">
          <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
            <defs>
              {(Object.keys(COLOR) as SceneColor[]).map((c) => (
                <marker key={c} id={`ar-${c}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M0 1 L10 5 L0 9 z" fill={COLOR[c]} />
                </marker>
              ))}
              <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="rgb(0,0,0)" floodOpacity="0.16" />
              </filter>
              <pattern id="lesson-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M16 0H0V16" fill="none" stroke="rgb(var(--text) / 0.05)" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="320" height="180" fill="url(#lesson-grid)" />
            {layers.map((l) => (
              <g key={l.key}>
                {l.els.map((el, i) => (el.t === "formula" ? null : <El key={`${l.key}-${i}`} el={el} fresh={l.fresh} i={i} />))}
              </g>
            ))}
          </svg>

          <AnimatePresence>
            {done && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center bg-ink/80 backdrop-blur-sm">
                <div className="text-center">
                  <p className="font-serif text-2xl">¡Lección completada!</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-parchment-dim">
                    <RotateCcw size={14} /> Toca para verla de nuevo
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {!done && idx === 0 && !formula && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-[0.7rem] text-parchment-dim shadow-soft">
              <Hand size={12} /> Toca para avanzar
            </span>
          )}
        </div>
        <AnimatePresence initial={false}>{formula && <Formula key={formula.e.parts.map((p) => p.s).join("")} el={formula.e} fresh={formula.fresh} />}</AnimatePresence>
      </button>

      {legend.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-surface px-5 py-2 text-[0.72rem]" aria-label="Qué significa cada color">
          <span className="font-semibold text-parchment-dim">Colores:</span>
          {legend.map((x) => (
            <span key={x.c} className="inline-flex items-center gap-1 font-medium" style={{ color: COLOR[x.c] }}>
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLOR[x.c] }} aria-hidden />
              {x.label}
            </span>
          ))}
        </div>
      )}

      {/* Barra de progreso por escenas */}
      <div className="flex gap-1 px-5 pt-3">
        {scenes.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDone(false);
              setIdx(i);
            }}
            aria-label={`Escena ${i + 1}`}
            className="h-1.5 flex-1 rounded-full transition"
            style={{ background: i <= idx ? "rgb(var(--accent))" : "rgb(var(--text) / 0.12)" }}
          />
        ))}
      </div>

      <div className="px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <p className="font-serif text-xl">{scene.title}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {scene.keywords.map((k, i) => (
                <motion.span
                  key={k}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 300, damping: 18 }}
                  className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-deep"
                >
                  {k}
                </motion.span>
              ))}
            </div>
            <p className="mt-3 rounded-xl bg-ink px-4 py-3 leading-relaxed text-parchment/90" aria-live="polite">
              {subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-3">
        <button onClick={prev} disabled={idx === 0} className="grid h-10 w-10 place-items-center rounded-full border border-line disabled:opacity-30" aria-label="Escena anterior">
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => {
            if (done) {
              setDone(false);
              setIdx(0);
            }
            setAuto((a) => !a);
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent"
        >
          {auto ? <Pause size={16} /> : <Play size={16} />} {auto ? "Pausar" : "Reproducir todo"}
        </button>
        <button onClick={next} className="grid h-10 w-10 place-items-center rounded-full border border-line" aria-label="Siguiente escena">
          <ChevronRight size={18} />
        </button>
        <button
          onClick={() => setSlow((x) => !x)}
          className={clsx("ml-auto inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm", slow ? "border-lavender-deep bg-lavender-soft text-lavender-deep" : "border-line text-parchment-dim")}
          aria-pressed={slow}
        >
          🐢 Más despacio
        </button>
        <button
          onClick={() => setAudioOn((a) => !a)}
          className={clsx(" inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm", audioOn ? "border-accent text-accent-deep" : "border-line text-parchment-dim")}
          aria-pressed={audioOn}
        >
          {audioOn ? <Volume2 size={16} /> : <VolumeX size={16} />} {audioOn ? "Con voz" : "Sin voz"}
        </button>
      </div>
      {!supported && <p className="px-5 pb-3 text-xs text-parchment-faint">Tu navegador no tiene voz sintética: puedes leer los subtítulos.</p>}
    </div>
  );
}
