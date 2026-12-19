"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSubject } from "@/lib/data/subjects";
import { addDays, daysBetween, fromKey, toKey } from "@/lib/dates";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { Exam, SceneName } from "@/lib/types";

/*
 * Exámenes: el mismo árbol del mirador, solo y al centro, con un fondo sencillo de la escena elegida.
 * Se mueve con el viento igual que en el inicio. Los exámenes cuelgan de sus ramas como cuadritos de
 * calendario. Arriba a la izquierda, un taco de calendario: al entrar se arrancan los días hasta hoy y
 * luego se pueden seguir arrancando hojas (o tocar un cuadrito) para ver otras fechas.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const W = 624;
const H = 432;
const PIVOT = { x: 312, y: 250 };

const PAL: Record<SceneName, { sky: [string, string, string]; far: string; far2: string; ground: [string, string]; grassMid: string; flowers: string[]; leaf: string; leaf2: string; light: { x: number; y: number; c: string; r: number }; moon?: boolean }> = {
  amanecer: { sky: ["#8E90C8", "#F0B4A6", "#FBE0C6"], far: "#B7A3C6", far2: "#9C8FB8", ground: ["#93B27A", "#5E8A5A"], leaf: "#7E9E5E", leaf2: "#9CBE74", grassMid: "#7AA068", flowers: ["#F2A6A0", "#FFE08A", "#E7C3F0", "#FFFFFF"], light: { x: 92, y: 176, c: "#FFD7A6", r: 150 } },
  mediodia: { sky: ["#4C84C6", "#9DC3E8", "#E8F0F2"], far: "#B9C7DB", far2: "#97AECB", ground: ["#93BE72", "#5C8A4C"], leaf: "#6E9E54", leaf2: "#8CBE6A", grassMid: "#76A85C", flowers: ["#F28B8B", "#FFE07A", "#FFFFFF", "#C9A6F0"], light: { x: 506, y: 68, c: "#FFF7DA", r: 140 } },
  atardecer: { sky: ["#5C5898", "#E58C78", "#F9C88E"], far: "#B67C88", far2: "#8C5E78", ground: ["#9E9C60", "#6A6844"], leaf: "#86884E", leaf2: "#A6A060", grassMid: "#868454", flowers: ["#F28B6A", "#FFD27A", "#F0B6C6", "#FFF0D0"], light: { x: 112, y: 196, c: "#FFB46E", r: 170 } },
  noche: { sky: ["#0C1234", "#222C66", "#3A3F7C"], far: "#232A5A", far2: "#1A2048", ground: ["#24384A", "#16222E"], leaf: "#3A5A62", leaf2: "#4E7078", grassMid: "#1E3040", flowers: ["#9AA6E6", "#E8D98A", "#C6B6F0", "#DDE2FF"], light: { x: 500, y: 72, c: "#E6EAFF", r: 120 }, moon: true },
};

/** Dónde cuelga cada examen: punto de la rama (x, y) y largo del hilo. */
/** Dónde cuelga cada examen: punto (x, y) entre las hojas de la parte baja de la copa. */
const HOOKS: [number, number][] = [
  [150, 214],
  [466, 204],
  [246, 248],
  [380, 242],
  [524, 168],
  [310, 200],
  [418, 150],
  [232, 176],
];

/** Hojas que se desprenden de la copa: posición, retraso y duración de la caída. */
const LEAVES = [
  { x: 180, y: 150, d: 0.4, t: 8.6 },
  { x: 420, y: 120, d: 2.1, t: 9.8 },
  { x: 300, y: 92, d: 3.6, t: 8.2 },
  { x: 500, y: 180, d: 5.0, t: 10.4 },
  { x: 120, y: 200, d: 6.3, t: 9.1 },
  { x: 360, y: 150, d: 7.4, t: 8.9 },
  { x: 240, y: 120, d: 1.2, t: 11.2 },
];

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const WEEK = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/** Hojas que se arrancan solas al entrar, hasta llegar a hoy. */
const TORN = 7;
const TEAR_GAP = 0.24;
const CAL_DONE = 0.4 + TORN * TEAR_GAP + 0.4;

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/** Borde de papel arrancado: zigzag irregular en la parte de arriba. */
const TORN_EDGE = (() => {
  const pts: string[] = [];
  const r = seeded(77);
  for (let i = 0; i <= 18; i++) pts.push(`${(i / 18) * 100}% ${(r() * 5 + (i % 2) * 3).toFixed(1)}px`);
  return `polygon(${pts.join(",")},100% 100%,0 100%)`;
})();

/** Caída de una hoja de papel: se despega por una esquina, se arranca y baja meciéndose, frenada por el aire. */
function flutter(dir: number, seed: number) {
  const r = seeded(seed);
  const n = 14;
  const fall = 250 + r() * 70; // hasta el pasto
  const sway = 26 + r() * 18; // vaivén lateral
  const turns = 1.6 + r() * 0.6; // vaivenes durante la caída
  const drift = dir * (30 + r() * 40); // el viento la corre a un lado
  const phase = r() * Math.PI;
  const t: number[] = [0, 0.1, 0.17];
  const y: number[] = [0, 3, -4];
  const x: number[] = [0, dir * 2, dir * 6];
  const rot: number[] = [0, dir * 7, dir * 14];
  const rx: number[] = [0, 22, 30];
  const ry: number[] = [0, dir * -8, dir * -14];
  const op: number[] = [1, 1, 1];
  for (let i = 1; i <= n; i++) {
    const k = i / n; // avance de la caída
    t.push(0.17 + k * 0.83);
    // primero acelera y luego cae casi a velocidad constante (resistencia del aire)
    y.push(-4 + fall * (k < 0.25 ? 1.6 * k * k * 2 : 0.2 + (k - 0.25) * 1.067));
    const w = Math.sin(phase + k * turns * Math.PI * 2);
    x.push(dir * 6 + drift * k + sway * w * (0.6 + 0.4 * k));
    rot.push(dir * 14 * (1 - k) + 24 * w);
    rx.push(30 + 28 * Math.cos(phase + k * turns * Math.PI * 2));
    ry.push(dir * (-14 + 50 * w));
    op.push(k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1);
  }
  return { t, y, x, rot, rx, ry, op, dur: 2.1 + r() * 0.5 };
}

function Page({ d, exams, today, torn }: { d: Date; exams: Exam[]; today: boolean; torn?: boolean }) {
  const key = toKey(d);
  const here = exams.filter((e) => e.date === key);
  const label = here.length ? (getSubject(here[0].subjectId)?.name ?? here[0].title) : today ? "hoy" : WEEK[d.getDay()];
  return (
    <div className="absolute inset-0 overflow-hidden rounded-lg bg-[#FBF6EA] text-center shadow-[0_3px_8px_rgba(0,0,0,.25)]" style={torn ? { clipPath: TORN_EDGE, borderTopLeftRadius: 0, borderTopRightRadius: 0 } : undefined}>
      <div className={`py-0.5 text-[0.62rem] font-semibold uppercase tracking-wider text-white ${here.length ? "bg-[#C8553D]" : today ? "bg-terra" : "bg-[#8E7A6A]"}`}>
        {MONTHS[d.getMonth()]} {d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() : ""}
      </div>
      <div className="font-serif text-[2.4rem] leading-[1.15] text-[#3A3530]">{d.getDate()}</div>
      <div className={`truncate px-1 text-[0.6rem] leading-tight ${here.length ? "font-semibold text-[#C8553D]" : "text-[#7A7065]"}`}>{label}</div>
    </div>
  );
}

export function ExamTree({ exams }: { exams: Exam[] }) {
  const scene = (useApp((s) => s.scene) ?? "mediodia") as SceneName;
  const anim = useApp((s) => s.animations) ?? true;
  const p = PAL[scene];
  const today = useMemo(() => startOfDay(new Date()), []);
  const sorted = useMemo(() => [...exams].sort((a, b) => a.date.localeCompare(b.date)), [exams]);
  const hung = sorted.slice(0, HOOKS.length);

  // ---------------------------------------------------------- calendario
  const [view, setView] = useState<Date>(() => (anim ? addDays(today, -TORN) : today));
  const [falling, setFalling] = useState<{ id: number; d: Date; dir: number }[]>([]);
  const ids = useRef(0);
  const queue = useRef<number[]>([]);
  const viewRef = useRef(view);
  viewRef.current = view;

  const tear = useCallback(() => {
    const d = viewRef.current;
    const id = ++ids.current;
    setFalling((f) => [...f.slice(-10), { id, d, dir: seeded(id * 13)() > 0.5 ? 1 : -1 }]);
    const next = addDays(d, 1);
    viewRef.current = next;
    setView(next);
  }, []);

  const clearQueue = () => {
    queue.current.forEach((t) => window.clearTimeout(t));
    queue.current = [];
  };

  /** Arranca hojas una tras otra hasta llegar a `target`. */
  const tearTo = useCallback(
    (target: Date, delay = 0) => {
      clearQueue();
      let n = daysBetween(viewRef.current, target);
      if (n <= 0) {
        viewRef.current = target;
        setView(target);
        return;
      }
      if (n > 14) {
        const jump = addDays(target, -14);
        viewRef.current = jump;
        setView(jump);
        n = 14;
      }
      const gap = Math.min(TEAR_GAP * 1000, 1800 / n);
      for (let i = 0; i < n; i++) queue.current.push(window.setTimeout(tear, delay + i * gap));
    },
    [tear],
  );

  useEffect(() => {
    if (anim) tearTo(today, 400);
    return clearQueue;
    // solo al entrar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const viewKey = toKey(view);
  const isToday = viewKey === toKey(today);
  const onView = sorted.filter((e) => e.date === viewKey);
  const nextAfter = sorted.find((e) => e.date >= viewKey);
  const left = nextAfter ? daysBetween(view, fromKey(nextAfter.date)) : null;

  // ---------------------------------------------------------- cielo sencillo
  const deco = useMemo(() => {
    const r = seeded(scene.length * 17);
    const stars = p.moon ? Array.from({ length: 46 }, () => ({ x: r() * W, y: r() * 230, s: 0.6 + r() * 1.2, d: -r() * 4 })) : [];
    const ff = p.moon ? Array.from({ length: 8 }, () => ({ x: 120 + r() * 380, y: 300 + r() * 110, d: -r() * 6 })) : [];
    // pasto: tres capas (atrás más corto y claro, adelante más alto y oscuro)
    const layer = (n: number, y0: number, y1: number, hMin: number, hMax: number) =>
      Array.from({ length: n }, () => {
        const x = r() * W;
        return { x, y: y0 + r() * (y1 - y0), h: hMin + r() * (hMax - hMin), lean: -4 + r() * 8, tone: r() };
      }).sort((a, b) => a.y - b.y);
    const back = layer(220, 384, 404, 3, 7);
    const mid = layer(280, 398, 420, 6, 12);
    const front = layer(200, 418, 436, 12, 26);
    const flowers = Array.from({ length: 34 }, () => ({ x: r() * W, y: 392 + r() * 38, s: 0.7 + r() * 0.8, c: Math.floor(r() * 4) }));
    const pines = Array.from({ length: 46 }, (_, i) => ({ x: (i / 46) * W + r() * 10, h: 10 + r() * 14 }));
    const patches = Array.from({ length: 10 }, () => ({ x: r() * W, y: 392 + r() * 30, rx: 30 + r() * 60, ry: 4 + r() * 5, light: r() < 0.5 }));
    return { stars, ff, back, mid, front, flowers, pines, patches };
  }, [scene, p.moon]);

  const grass = useMemo(() => {
    const byTone = <T,>(arr: T[], n: number, tone: (t: T) => number, draw: (t: T) => string) => {
      const out = Array.from({ length: n }, () => "");
      arr.forEach((b) => (out[Math.min(n - 1, Math.floor(tone(b) * n))] += draw(b)));
      return out;
    };
    const circ = (x: number, y: number, r: number) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
    const flowers = Array.from({ length: 4 }, () => "");
    deco.flowers.forEach((f) => (flowers[f.c] += circ(f.x, f.y - 7 * f.s, 2.1 * f.s)));
    return {
      back: byTone(deco.back, 2, (b) => b.tone, (b) => `M${b.x.toFixed(1)} ${b.y.toFixed(1)}q${(b.lean * 0.3).toFixed(1)} ${(-b.h / 2).toFixed(1)} ${(b.lean * 0.6).toFixed(1)} ${(-b.h).toFixed(1)}`),
      mid: byTone(deco.mid, 3, (b) => b.tone, (b) => `M${b.x.toFixed(1)} ${b.y.toFixed(1)}q${(b.lean * 0.5).toFixed(1)} ${(-b.h / 2).toFixed(1)} ${b.lean.toFixed(1)} ${(-b.h).toFixed(1)}`),
      front: byTone(deco.front, 3, (b) => b.tone, (b) => `M${(b.x - 1.4).toFixed(1)} ${b.y.toFixed(1)}Q${(b.x + b.lean * 0.4).toFixed(1)} ${(b.y - b.h * 0.6).toFixed(1)} ${(b.x + b.lean * 1.4).toFixed(1)} ${(b.y - b.h).toFixed(1)}Q${(b.x + b.lean * 0.5).toFixed(1)} ${(b.y - b.h * 0.5).toFixed(1)} ${(b.x + 1.4).toFixed(1)} ${b.y.toFixed(1)}Z`),
      stems: deco.flowers.map((f) => `M${f.x.toFixed(1)} ${f.y.toFixed(1)}v${(-7 * f.s).toFixed(1)}`).join(""),
      flowers,
      centers: deco.flowers.map((f) => circ(f.x, f.y - 7 * f.s, 0.8 * f.s)).join(""),
    };
  }, [deco]);

  return (
    <div className="card relative overflow-hidden !p-0">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="block h-[23rem] w-full sm:h-[27rem]" role="img" aria-label="Árbol con tus fechas de examen">
        <defs>
          <linearGradient id="et-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.sky[0]} />
            <stop offset="0.6" stopColor={p.sky[1]} />
            <stop offset="1" stopColor={p.sky[2]} />
          </linearGradient>
          <radialGradient id="et-light">
            <stop offset="0" stopColor={p.light.c} stopOpacity="0.9" />
            <stop offset="0.3" stopColor={p.light.c} stopOpacity="0.35" />
            <stop offset="1" stopColor={p.light.c} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="et-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.ground[0]} />
            <stop offset="1" stopColor={p.ground[1]} />
          </linearGradient>
          <linearGradient id="et-haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.sky[2]} stopOpacity="0" />
            <stop offset="1" stopColor={p.sky[2]} stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="et-cloud">
            <stop offset="0.35" stopColor={p.moon ? "#6E74AE" : "#FFFFFF"} stopOpacity="1" />
            <stop offset="1" stopColor={p.moon ? "#6E74AE" : "#FFFFFF"} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="et-lamp">
            <stop offset="0" stopColor="#FFD27A" stopOpacity={p.moon ? 0.7 : 0.35} />
            <stop offset="0.45" stopColor="#FFB24E" stopOpacity={p.moon ? 0.22 : 0.1} />
            <stop offset="1" stopColor="#FFB24E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="et-blob">
            <stop offset="0" stopColor={p.light.c} stopOpacity="0.6" />
            <stop offset="1" stopColor={p.light.c} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="et-lite">
            <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="et-dark">
            <stop offset="0" stopColor="#000" stopOpacity="0.12" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="et-topgrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.28" stopColor="#fff" />
            <stop offset="0.5" stopColor="#000" />
          </linearGradient>
          <mask id="et-top" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="url(#et-topgrad)" />
          </mask>
          <filter id="et-soft" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#et-sky)" />
        <circle cx={p.light.x} cy={p.light.y} r={p.light.r} fill="url(#et-light)" />
        {p.moon ? (
          <g>
            <circle cx={p.light.x} cy={p.light.y} r={17} fill="#F4F2E6" />
            <circle cx={p.light.x - 5} cy={p.light.y - 3} r={3} fill="#DAD6C6" opacity={0.7} />
            <circle cx={p.light.x + 6} cy={p.light.y + 5} r={2.2} fill="#DAD6C6" opacity={0.6} />
          </g>
        ) : (
          <circle cx={p.light.x} cy={p.light.y} r={20} fill={p.light.c} opacity={0.95} />
        )}
        {deco.stars.map((s, i) => (
          <circle key={i} className="sc-tw" cx={s.x} cy={s.y} r={s.s} fill="#fff" style={{ animationDelay: `${s.d}s` }} />
        ))}
        {/* nubes sencillas que derivan */}
        <g className="sc-clouds" opacity={p.moon ? 0.35 : 0.85}>
          {[
            [110, 70, 70],
            [430, 118, 54],
            [560, 40, 40],
          ].map(([x, y, s], i) => (
            <g key={i} fill="url(#et-cloud)">
              <ellipse cx={x} cy={y} rx={s} ry={s * 0.32} />
              <ellipse cx={x - s * 0.3} cy={y - s * 0.16} rx={s * 0.42} ry={s * 0.3} />
              <ellipse cx={x + s * 0.22} cy={y - s * 0.22} rx={s * 0.36} ry={s * 0.32} />
            </g>
          ))}
        </g>
        {/* cordillera lejana con nieve y bruma */}
        <path d="M0 292 L38 262 L64 274 L104 230 L132 246 L168 214 L206 252 L246 236 L292 262 L338 226 L372 244 L420 200 L462 240 L500 226 L548 252 L590 224 L624 246 V340 H0 Z" fill={p.far} opacity={0.7} />
        <path d="M104 230 L118 238 L126 233 L132 246 L120 244 Z M168 214 L184 226 L176 228 L190 236 L170 232 Z M420 200 L436 214 L428 216 L444 226 L424 222 Z M338 226 L350 236 L344 236 L356 244 L340 240 Z M590 224 L602 232 L596 234 L606 240 L592 238 Z" fill={p.moon ? "#8C94C8" : "#FFFFFF"} opacity={0.75} />
        <rect x={0} y={250} width={W} height={60} fill="url(#et-haze)" />
        <path d="M0 326 Q60 300 130 312 Q200 290 280 310 Q350 296 420 306 Q500 288 560 304 Q600 298 624 306 V360 H0 Z" fill={p.far2} opacity={0.8} />
        {/* bosque en la loma de atrás */}
        <g fill={p.ground[1]} opacity={0.55}>
          {deco.pines.map((t, i) => (
            <path key={i} d={`M${t.x} ${336 - t.h} L${t.x + t.h * 0.32} 340 L${t.x - t.h * 0.32} 340 Z`} />
          ))}
        </g>
        <path d="M0 352 Q120 336 250 344 Q380 332 500 342 Q570 338 624 346 V380 H0 Z" fill={p.ground[1]} opacity={0.75} />
        <rect x={0} y={330} width={W} height={30} fill="url(#et-haze)" opacity={0.6} />
        {/* colina donde está el árbol, con luz del sol y manchas de pasto */}
        <path d="M0 400 Q160 370 312 382 Q470 370 624 396 V432 H0 Z" fill="url(#et-ground)" />
        <ellipse cx={p.light.x < 312 ? 180 : 440} cy={392} rx={180} ry={16} fill="url(#et-blob)" opacity={p.moon ? 0.25 : 0.6} />
        {deco.patches.map((m, i) => (
          <ellipse key={i} cx={m.x} cy={m.y} rx={m.rx} ry={m.ry} fill={m.light ? "url(#et-lite)" : "url(#et-dark)"} />
        ))}
        <g className="sc-grass" style={{ transformOrigin: `312px 404px`, animationDelay: "-1.4s" }}>
          {grass.back.map((d, i) => (
            <path key={i} d={d} stroke={[p.ground[0], p.ground[1]][i]} strokeWidth={1} fill="none" strokeLinecap="round" opacity={0.8} />
          ))}
        </g>

        {/* el árbol del mirador: tronco quieto, copa con viento (ráfaga al entrar y vaivén) */}
        {/* el árbol queda quieto; solo se le van cayendo hojas */}
        <image href={`${BASE}/escena/arbol-${scene}-tronco.webp`} x={0} y={0} width={W} height={H} />
        <g>
          <g>
            <image href={`${BASE}/escena/arbol-${scene}-copa.webp`} x={0} y={0} width={W} height={H} />
            {hung.map((e, i) => {
              const [x, y] = HOOKS[i];
              const len = 0;
              const d = fromKey(e.date);
              const near = i === 0;
              const active = e.date === viewKey;
              const s = getSubject(e.subjectId);
              const days = daysBetween(today, d);
              return (
                <motion.g
                  key={e.id}
                  initial={anim ? { y: -90, opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: CAL_DONE + i * 0.16, type: "spring", stiffness: 140, damping: 9 }}
                >
                  {/* mientras más cerca la fecha, más se inclina y tambalea, como si fuera a caerse */}
                  {/* el día del examen la fecha se desprende y cae al pasto */}
                  <g
                    className={days === 0 && anim ? "ex-fall" : undefined}
                    style={{ transformOrigin: `${x}px ${y + 28}px`, "--fx": `${(i % 2 ? -1 : 1) * 26}px`, "--fy": `${388 - y - 40}px`, animationDelay: `${CAL_DONE + 1.1}s` } as React.CSSProperties}
                  >
                  <g
                    className={days === 0 ? undefined : "ex-hang"}
                    style={
                      {
                        transformOrigin: `${x + (i % 2 ? 18 : -18) * 1.4 * Math.min(1, Math.max(0, (14 - days) / 14))}px ${y}px`,
                        animationDelay: `${-i * 0.9}s`,
                        "--tilt": `${(i % 2 ? -1 : 1) * 24 * Math.pow(Math.min(1, Math.max(0, (21 - days) / 21)), 1.4)}deg`,
                        "--amp": `${1 + 5 * Math.min(1, Math.max(0, (14 - days) / 14))}deg`,
                        "--drop": `${days <= 2 ? 6 : days <= 5 ? 2 : 0}px`,
                        animationDuration: `${days <= 3 ? 0.9 : days <= 7 ? 1.6 : 3}s`,
                      } as React.CSSProperties
                    }
                  >
                    <g
                      role="button"
                      tabIndex={0}
                      className="cursor-pointer outline-none"
                      onClick={() => tearTo(d)}
                      onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && tearTo(d)}
                      style={{ transformOrigin: `${x}px ${y + len + 20}px`, transform: active ? "scale(1.25)" : undefined, transition: "transform .3s" }}
                    >
                      <title>{`${s?.name ?? e.title} · ${d.getDate()} ${MONTHS[d.getMonth()]} · ${days === 0 ? "hoy" : `faltan ${days} días`}`}</title>
                      <g transform={`translate(${x} ${y + len}) scale(1.4) translate(${-x} ${-(y + len)})`}>
                      {active && <rect x={x - 24} y={y + len - 4} width={48} height={50} rx={9} fill="url(#et-blob)" />}
                      <rect x={x - 18} y={y + len} width={36} height={40} rx={5} fill="#FBF6EA" stroke="rgba(0,0,0,.25)" />
                      <rect x={x - 18} y={y + len} width={36} height={11} rx={5} fill={near ? "#C8553D" : "#8E7A6A"} />
                      <rect x={x - 18} y={y + len + 6} width={36} height={5} fill={near ? "#C8553D" : "#8E7A6A"} />
                      <text x={x} y={y + len + 9} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#fff" letterSpacing={0.5}>
                        {MONTHS[d.getMonth()].toUpperCase()}
                      </text>
                      <text x={x} y={y + len + 28} textAnchor="middle" fontSize={15} fontWeight={700} fill="#3A3530" fontFamily="Georgia, serif">
                        {d.getDate()}
                      </text>
                      <text x={x} y={y + len + 36.5} textAnchor="middle" fontSize={5.6} fill="#7A7065">
                        {(s?.name ?? e.title).slice(0, 10)}
                      </text>
                      </g>
                    </g>
                  </g>
                  </g>
                </motion.g>
              );
            })}
            {/* faroles del árbol, encendidos (de noche brillan más) */}
            {[
              [172, 214, 18],
              [402, 214, 16],
              [360, 236, 22],
            ].map(([lx, ly, l]) => (
              <g key={lx}>
                <circle cx={lx} cy={ly + l + 8} r={p.moon ? 30 : 16} fill="url(#et-lamp)" />
                <line x1={lx} y1={ly} x2={lx} y2={ly + l} stroke="#5A4436" strokeWidth={1.2} />
                <rect x={lx - 6} y={ly + l} width={12} height={16} rx={4} fill={p.moon ? "#FFDF8E" : "#F8DFA0"} stroke="#7A5A3C" strokeWidth={1.4} />
                <rect x={lx - 3} y={ly + l + 4} width={6} height={8} rx={2} fill="#FFF6D6" opacity={p.moon ? 0.95 : 0.7} />
                <rect x={lx - 7} y={ly + l - 2} width={14} height={3} rx={1} fill="#7A5A3C" />
              </g>
            ))}
          </g>
        </g>

        {LEAVES.map((l, k) => (
          <g key={`fl${k}`} className="tree-leaf" style={{ animationDelay: `${l.d}s`, animationDuration: `${l.t}s`, transformOrigin: `${l.x}px ${l.y}px` }}>
            <path d={`M${l.x - 4} ${l.y} Q${l.x} ${l.y - 3} ${l.x + 4} ${l.y} Q${l.x} ${l.y + 3} ${l.x - 4} ${l.y} Z`} fill={k % 3 ? p.leaf : p.leaf2} />
          </g>
        ))}
        {/* pasto del frente con viento: dos capas que se mecen a destiempo, con flores */}
        <g className="sc-grass" style={{ transformOrigin: `312px 420px`, animationDelay: "-0.7s" }}>
          {grass.mid.map((d, i) => (
            <path key={i} d={d} stroke={[p.ground[0], p.grassMid, p.ground[1]][i]} strokeWidth={1.3} fill="none" strokeLinecap="round" />
          ))}
          <path d={grass.stems} stroke={p.ground[1]} strokeWidth={0.9} fill="none" />
          {grass.flowers.map((d, i) => (
            <path key={i} d={d} fill={p.flowers[i]} />
          ))}
          <path d={grass.centers} fill="#FFF3B0" />
        </g>
        <g className="sc-grass" style={{ transformOrigin: `312px ${H}px` }}>
          {grass.front.map((d, i) => (
            <path key={i} d={d} fill={[p.ground[1], p.grassMid, p.ground[0]][i]} />
          ))}
        </g>
        {deco.ff.map((f, i) => (
          <circle key={i} className="sc-ff" cx={f.x} cy={f.y} r={2} fill="#FFF3A8" style={{ animationDelay: `${f.d}s`, filter: "drop-shadow(0 0 3px #FFE98A)" }} />
        ))}
        {sorted.length === 0 && (
          <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={12} fill={p.moon ? "#C9CDEB" : "#3A4A3A"}>
            Sin exámenes: el árbol descansa
          </text>
        )}
      </svg>

      {/* taco de calendario: arriba a la izquierda */}
      <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
        <button
          type="button"
          onClick={() => {
            clearQueue();
            tear();
          }}
          className="group relative block h-[6.2rem] w-[5.4rem] text-left"
          aria-label="Arrancar la hoja del calendario y ver el día siguiente"
        >
          <span className="absolute -top-1.5 left-0 right-0 z-30 flex justify-center gap-6">
            <span className="h-3 w-1.5 rounded-full bg-[#6E5E52]" />
            <span className="h-3 w-1.5 rounded-full bg-[#6E5E52]" />
          </span>
          <span className="absolute inset-0 translate-x-[3px] translate-y-[3px] rounded-lg bg-[#E3DACA]" />
          <span className="absolute inset-0 translate-x-[1.5px] translate-y-[1.5px] rounded-lg bg-[#EFE8DA]" />
          {/* la hoja de abajo (día siguiente) y la de arriba (el día que se ve) */}
          <Page d={addDays(view, 1)} exams={sorted} today={false} />
          <motion.div
            key={toKey(view)}
            className="absolute inset-0 transition-transform group-hover:-rotate-2"
            style={{ transformOrigin: "50% 0%" }}
            initial={anim ? { y: 2.5, scaleY: 0.985 } : false}
            animate={{ y: 0, scaleY: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 14 }}
          >
            <Page d={view} exams={sorted} today={isToday} />
          </motion.div>
          {/* restos de papel arrancado bajo los anillos */}
          {falling.length + (anim ? TORN : 0) > 0 && (
            <span
              className="absolute left-0 right-0 top-0 z-20 h-[5px] bg-[#FBF6EA]"
              style={{ clipPath: "polygon(0 0,100% 0,100% 40%,94% 90%,88% 35%,80% 100%,71% 45%,63% 85%,55% 30%,47% 95%,38% 40%,30% 80%,22% 35%,13% 100%,6% 45%,0 75%)" }}
            />
          )}
        </button>
        <div className="mt-1.5 w-[5.4rem] text-center text-[0.62rem] leading-tight text-parchment">
          <span className="scene-ink rounded bg-surface/50 px-1 py-0.5 backdrop-blur-sm">
            {onView.length ? "¡Día de examen!" : left === null ? "Toca para pasar" : `${left} ${left === 1 ? "día" : "días"} para examen`}
          </span>
        </div>
        {!isToday && (
          <button
            type="button"
            onClick={() => tearTo(today)}
            className="mt-1.5 inline-flex w-[5.4rem] items-center justify-center gap-1 rounded-full bg-surface/80 py-1 text-[0.65rem] text-parchment shadow backdrop-blur"
          >
            <RotateCcw size={11} /> {view < today ? "Ir a hoy" : "Volver a hoy"}
          </button>
        )}
      </div>

      {/* las hojas arrancadas caen hasta el pasto */}
      <div className="pointer-events-none absolute left-3 top-3 h-[6.2rem] w-[5.4rem] sm:left-4 sm:top-4">
        <AnimatePresence>
          {falling.map((f) => (
            <FallingSheet key={f.id} f={f} onDone={() => setFalling((all) => all.filter((x) => x.id !== f.id))}>
              <Page d={f.d} exams={sorted} today={toKey(f.d) === toKey(today)} torn />
            </FallingSheet>
          ))}
        </AnimatePresence>
      </div>

      {sorted.length > HOOKS.length && (
        <p className="absolute bottom-2 right-3 rounded-full bg-surface/70 px-2 py-0.5 text-xs text-parchment-dim backdrop-blur">
          +{sorted.length - HOOKS.length} más <ChevronRight className="inline" size={12} />
        </p>
      )}
    </div>
  );
}

function FallingSheet({ f, onDone, children }: { f: { id: number; dir: number }; onDone: () => void; children: React.ReactNode }) {
  const k = useMemo(() => flutter(f.dir, f.id * 31 + 7), [f.dir, f.id]);
  return (
    <motion.div
      className="absolute inset-0"
      // se despega desde la esquina contraria a la que se tira
      style={{ transformOrigin: f.dir > 0 ? "0% 0%" : "100% 0%", transformPerspective: 500 }}
      initial={{ y: 0, x: 0, rotate: 0, rotateX: 0, rotateY: 0, opacity: 1 }}
      animate={{ y: k.y, x: k.x, rotate: k.rot, rotateX: k.rx, rotateY: k.ry, opacity: k.op }}
      transition={{ duration: k.dur, times: k.t, ease: "linear" }}
      onAnimationComplete={onDone}
    >
      {children}
      {/* sombra suave que cambia al girar */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-lg bg-[#3A3530]"
        animate={{ opacity: k.ry.map((v) => Math.min(0.28, Math.abs(v) / 220)) }}
        transition={{ duration: k.dur, times: k.t, ease: "linear" }}
      />
    </motion.div>
  );
}
