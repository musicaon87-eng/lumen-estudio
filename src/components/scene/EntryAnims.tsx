"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName } from "@/lib/types";

/* Animaciones de entrada de cada página. Ninguna dura más de 5 s y todas se saltan con movimiento reducido. */

export function useOnce(ms: number) {
  const anim = useApp((s) => s.animations) ?? true;
  const [on, setOn] = useState(anim);
  useEffect(() => {
    if (!anim) {
      setOn(false);
      return;
    }
    const t = window.setTimeout(() => setOn(false), ms);
    return () => window.clearTimeout(t);
  }, [ms, anim]);
  return on;
}

const useScene = () => (useApp((s) => s.scene) ?? "mediodia") as SceneName;

/* ------------------------------------------------------------------ Estudiar: semilla */

/** Una semilla cae en la maceta del temporizador (mismo sistema de coordenadas que <Plant>: 100×110). */
export function SeedDrop({ size = 84 }: { size?: number }) {
  const on = useOnce(2600);
  return (
    <AnimatePresence>
      {on && (
        <motion.svg
          key="seed"
          viewBox="0 0 100 110"
          width={size}
          height={size * 1.1}
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 overflow-visible"
          exit={{ opacity: 0 }}
          aria-hidden
        >
          <motion.g
            initial={{ y: -170, x: 14, rotate: -40, opacity: 0 }}
            animate={{ y: [-170, -70, 0, -6, 0], x: [14, -6, 0, 0, 0], rotate: [-40, 60, 160, 170, 180], opacity: [0, 1, 1, 1, 1] }}
            transition={{ duration: 1.1, times: [0, 0.45, 0.82, 0.9, 1], ease: "easeIn" }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <ellipse cx={50} cy={72} rx={4.2} ry={6.5} fill="#8A5A3A" />
            <ellipse cx={49} cy={71.5} rx={1} ry={2} fill="#C9926A" />
          </motion.g>
          {/* tierra que salta al aterrizar */}
          {[-1, 1, -0.5, 0.6].map((d, i) => (
            <motion.circle
              key={i}
              cx={50}
              cy={74}
              r={1.6}
              fill="#7A5236"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0], x: [0, d * 12], y: [0, -8 - i * 2, 2] }}
              transition={{ delay: 0.92, duration: 0.6, ease: "easeOut" }}
            />
          ))}
          {/* estela de brillos mientras cae */}
          {[0, 1, 2, 3].map((k) => (
            <motion.circle
              key={`t${k}`}
              cx={50 + (k % 2 ? 3 : -3)}
              r={1.6}
              fill="#FFE9A0"
              initial={{ cy: -80, opacity: 0 }}
              animate={{ cy: [-80 + k * 30, -40 + k * 30], opacity: [0, 0.9, 0] }}
              transition={{ delay: 0.15 + k * 0.17, duration: 0.5 }}
            />
          ))}
          {/* brote que asoma de la maceta */}
          <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.15, 1], opacity: [0, 1, 1] }} transition={{ delay: 1.15, duration: 0.6 }} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
            <path d="M50 74 V60" stroke="#5E8A4E" strokeWidth={2.2} strokeLinecap="round" />
            <ellipse cx={44} cy={59} rx={6} ry={3} fill="#7FB86A" transform="rotate(-25 44 59)" />
            <ellipse cx={56} cy={57} rx={6} ry={3} fill="#8FC872" transform="rotate(25 56 57)" />
          </motion.g>
          {/* brillo: el árbol va a crecer */}
          <motion.circle
            cx={50}
            cy={72}
            r={6}
            fill="none"
            stroke="rgb(var(--accent))"
            strokeWidth={1.5}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.4, 2.6, 3.4] }}
            transition={{ delay: 1.05, duration: 0.9 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <motion.text
            x={50}
            y={52}
            textAnchor="middle"
            fontSize={9}
            fill="rgb(var(--parchment-dim))"
            initial={{ opacity: 0, y: 56 }}
            animate={{ opacity: [0, 1, 1, 0], y: [56, 50, 48, 46] }}
            transition={{ delay: 1.1, duration: 1.1 }}
          >
            ¡A crecer!
          </motion.text>
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ Cuaderno: hoja que pasa */

/** La libreta se abre: pasa la tapa y luego una hoja rayada, como papel real. */
export function PageTurn() {
  const on = useOnce(2300);
  const lines = Array.from({ length: 22 }, (_, i) => i);
  const leaf = (delay: number, cover: boolean) => (
    <motion.div
      className="absolute inset-0 rounded-r-2xl"
      style={{ transformOrigin: "left center", transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: -178 }}
      transition={{ delay, duration: 1.05, ease: [0.45, 0.05, 0.3, 1] }}
    >
      {cover ? (
        <div className="absolute inset-0 rounded-r-2xl bg-[linear-gradient(135deg,rgb(var(--accent-deep)),rgb(var(--terra)))] shadow-2xl">
          <div className="absolute inset-y-0 left-0 w-5 bg-black/20" />
          <div className="absolute left-1/2 top-[28%] -translate-x-1/2 rounded-md border border-white/40 px-6 py-3 font-serif text-2xl text-white/90">Cuaderno</div>
        </div>
      ) : (
        <div className="absolute inset-0 overflow-hidden rounded-r-2xl bg-[#FBF6EA] shadow-2xl">
          <div className="absolute inset-y-0 left-10 w-px bg-[#E39A8E]" />
          {lines.map((i) => (
            <div key={i} className="absolute inset-x-0 h-px bg-[#B9CBE0]" style={{ top: 48 + i * 30 }} />
          ))}
          {/* sombra que crece mientras se curva */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-l from-black/25 to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ delay, duration: 1.05 }}
          />
        </div>
      )}
    </motion.div>
  );
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="turn"
          className="pointer-events-none fixed inset-x-0 bottom-0 top-0 z-40 md:top-14"
          style={{ perspective: 1600 }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-hidden
        >
          {leaf(0.75, false)}
          {leaf(0.1, true)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ Biblioteca: puertas y estantes */

const WOOD: Record<SceneName, { a: string; b: string; light: string }> = {
  amanecer: { a: "#8A5A3C", b: "#6E4530", light: "#FFD9A8" },
  mediodia: { a: "#8C6040", b: "#6C4830", light: "#FFF1C9" },
  atardecer: { a: "#83502F", b: "#5E3822", light: "#FFC27A" },
  noche: { a: "#4A3628", b: "#33261C", light: "#F3D58A" },
};

/** Dos puertas de madera se abren hacia los lados y muestran la biblioteca. */
export function WoodDoors() {
  const on = useOnce(2400);
  const w = WOOD[useScene()];
  const door = (side: "l" | "r") => (
    <motion.div
      className="absolute inset-y-0 w-1/2"
      style={{
        [side === "l" ? "left" : "right"]: 0,
        transformOrigin: side === "l" ? "left center" : "right center",
        background: `repeating-linear-gradient(${side === "l" ? 92 : 88}deg, ${w.a} 0 14px, ${w.b} 14px 17px, ${w.a} 17px 40px)`,
        boxShadow: "inset 0 0 60px rgba(0,0,0,.35)",
      }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: side === "l" ? -100 : 100 }}
      transition={{ delay: 0.45, duration: 1.35, ease: [0.5, 0, 0.25, 1] }}
    >
      {/* paneles */}
      <div className="absolute inset-[8%] rounded-md border-4" style={{ borderColor: w.b }}>
        <div className="absolute inset-x-[10%] top-[6%] h-[38%] rounded border-2" style={{ borderColor: w.b }} />
        <div className="absolute inset-x-[10%] bottom-[6%] h-[38%] rounded border-2" style={{ borderColor: w.b }} />
      </div>
      {/* tirador */}
      <div className={`absolute top-1/2 h-10 w-3 -translate-y-1/2 rounded-full bg-[#D8B26A] shadow ${side === "l" ? "right-5" : "left-5"}`} />
    </motion.div>
  );
  return (
    <AnimatePresence>
      {on && (
        <motion.div key="doors" className="pointer-events-none fixed inset-0 z-40" style={{ perspective: 1400 }} exit={{ opacity: 0, transition: { duration: 0.35 } }} aria-hidden>
          {/* luz cálida que entra al abrir */}
          <motion.div
            className="absolute inset-0"
            style={{ background: `radial-gradient(ellipse at center, ${w.light}cc, transparent 60%)` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0] }}
            transition={{ delay: 0.4, duration: 1.8 }}
          />
          {door("l")}
          {door("r")}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const SHELF: Record<SceneName, { wood: string; woodDark: string; back: string; books: string[]; band: string; op: number; night?: boolean }> = {
  amanecer: { wood: "#A47654", woodDark: "#6E4A36", back: "#4E3A36", books: ["#C97F6A", "#D9A55E", "#7FA08A", "#8C7FB0", "#E0C38E", "#6F8FAF", "#B85F5F"], band: "#E8C77A", op: 0.5 },
  mediodia: { wood: "#A87C56", woodDark: "#6C4A32", back: "#4A3A30", books: ["#5F8FB8", "#C9A54E", "#7FA86F", "#C97F6A", "#E3D3A8", "#8C6FA0", "#3E6E6A"], band: "#F0D488", op: 0.48 },
  atardecer: { wood: "#94603C", woodDark: "#5E3822", back: "#40281E", books: ["#C9703E", "#E0A35E", "#8A4E5E", "#A6B86D", "#D9C08E", "#6F7FA0", "#B0503E"], band: "#F2C070", op: 0.52 },
  noche: { wood: "#4E3E50", woodDark: "#2C2234", back: "#1A1626", books: ["#4E5E8E", "#7A6AA6", "#3E6A70", "#9A8A5E", "#5E4E7A", "#6E86A6", "#8A5A6A"], band: "#D8C27A", op: 0.6, night: true },
};

type Item =
  | { k: "book"; x: number; y: number; w: number; h: number; c: string; tilt: number; bands: number; label: boolean }
  | { k: "stack"; x: number; y: number; books: { w: number; h: number; c: string; dx: number }[] }
  | { k: "plant" | "globe" | "candle" | "clock"; x: number; y: number };

const SW = 190; // ancho del mueble
const ROW = 150; // alto de cada repisa
const ROWS = 7;

function buildShelf(seed: number, books: string[]) {
  const rnd = seeded(seed);
  const items: Item[] = [];
  for (let r = 0; r < ROWS; r++) {
    const base = r * ROW + ROW - 14; // tope de la tabla
    let x = 16;
    let deco = rnd() < 0.55 ? 1 + Math.floor(rnd() * 4) : -1; // posición de un adorno en la repisa
    let n = 0;
    while (x < SW - 26) {
      n++;
      if (n === deco) {
        const kind = (["plant", "globe", "candle", "clock"] as const)[Math.floor(rnd() * 4)];
        items.push({ k: kind, x: x + 14, y: base });
        x += 32;
        deco = -1;
        continue;
      }
      if (rnd() < 0.1) {
        // pila de libros acostados
        const st = Array.from({ length: 2 + Math.floor(rnd() * 3) }, () => ({ w: 30 + rnd() * 14, h: 7 + rnd() * 4, c: books[Math.floor(rnd() * books.length)], dx: (rnd() - 0.5) * 6 }));
        items.push({ k: "stack", x, y: base, books: st });
        x += 48;
        continue;
      }
      const bw = 10 + rnd() * 13;
      const bh = 70 + rnd() * 52;
      const tilt = rnd() < 0.07 ? 9 + rnd() * 6 : 0;
      items.push({ k: "book", x, y: base, w: bw, h: bh, c: books[Math.floor(rnd() * books.length)], tilt, bands: rnd() < 0.6 ? 2 : rnd() < 0.5 ? 1 : 0, label: rnd() < 0.45 });
      x += bw + 1 + (tilt ? 9 : 0);
    }
  }
  return items;
}

function ShelfStrip({ side, scene }: { side: "l" | "r"; scene: SceneName }) {
  const c = SHELF[scene];
  const items = useMemo(() => buildShelf(side === "l" ? 11 : 29, c.books), [side, c.books]);
  const id = `sh-${side}`;
  return (
    <svg viewBox={`0 0 ${SW} ${ROWS * ROW}`} preserveAspectRatio="xMidYMin slice" className="h-full w-full" style={{ transform: side === "r" ? "scaleX(-1)" : undefined }}>
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={c.back} />
          <stop offset="1" stopColor={c.woodDark} />
        </linearGradient>
        <linearGradient id={`${id}-spine`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${id}-under`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#FFD27A" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFB24E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-sun`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF6DA" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#FFF6DA" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* fondo del mueble con tablones */}
      <rect width={SW} height={ROWS * ROW} fill={`url(#${id}-back)`} />
      {[40, 90, 140].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={ROWS * ROW} stroke="#000" strokeOpacity={0.18} />
      ))}
      {Array.from({ length: ROWS }, (_, r) => (
        <rect key={`u${r}`} x={0} y={r * ROW} width={SW} height={16} fill={`url(#${id}-under)`} />
      ))}
      {items.map((it, i) => {
        if (it.k === "book") {
          const top = it.y - it.h;
          return (
            <g key={i} transform={it.tilt ? `rotate(${it.tilt} ${it.x + it.w} ${it.y})` : undefined}>
              <rect x={it.x} y={top} width={it.w} height={it.h} rx={1.6} fill={it.c} />
              <rect x={it.x} y={top} width={it.w} height={it.h} rx={1.6} fill={`url(#${id}-spine)`} />
              {it.bands >= 1 && <rect x={it.x} y={top + 9} width={it.w} height={2.4} fill={c.band} opacity={0.8} />}
              {it.bands >= 2 && <rect x={it.x} y={it.y - 13} width={it.w} height={2.4} fill={c.band} opacity={0.8} />}
              {it.label && <rect x={it.x + it.w * 0.2} y={top + it.h * 0.34} width={it.w * 0.6} height={it.h * 0.2} rx={1} fill="#F6EEDC" opacity={0.75} />}
              {it.label && <rect x={it.x + it.w * 0.32} y={top + it.h * 0.4} width={it.w * 0.36} height={1.2} fill="#5E4E3E" opacity={0.6} />}
            </g>
          );
        }
        if (it.k === "stack") {
          let y = it.y;
          return (
            <g key={i}>
              {it.books.map((b, k) => {
                y -= b.h;
                return (
                  <g key={k}>
                    <rect x={it.x + b.dx} y={y} width={b.w} height={b.h} rx={1.5} fill={b.c} />
                    <rect x={it.x + b.dx} y={y} width={b.w} height={1.6} fill="#fff" opacity={0.25} />
                    <rect x={it.x + b.dx + b.w - 4} y={y} width={4} height={b.h} fill="#F3EAD6" opacity={0.6} />
                  </g>
                );
              })}
            </g>
          );
        }
        const { x, y } = it;
        if (it.k === "plant")
          return (
            <g key={i}>
              <path d={`M${x - 9} ${y - 18} H${x + 9} L${x + 7} ${y} H${x - 7} Z`} fill="#B86F52" />
              {[-28, -10, 10, 30].map((a, k) => (
                <ellipse key={k} cx={x + a * 0.35} cy={y - 30 - (k % 2) * 6} rx={4} ry={11} fill={c.night ? "#3E6A5A" : "#6FA06A"} transform={`rotate(${a} ${x} ${y - 18})`} />
              ))}
            </g>
          );
        if (it.k === "globe")
          return (
            <g key={i}>
              <rect x={x - 7} y={y - 4} width={14} height={4} fill={c.woodDark} />
              <path d={`M${x} ${y - 4} V${y - 12}`} stroke={c.woodDark} strokeWidth={2} />
              <circle cx={x} cy={y - 26} r={14} fill={c.night ? "#4E6A9A" : "#6FA0C8"} />
              <path d={`M${x - 8} ${y - 32} q6 -4 10 2 q-2 6 -8 6 z M${x + 2} ${y - 20} q6 -2 8 4 q-6 2 -8 -4z`} fill={c.night ? "#5E8A6A" : "#8CBE7A"} />
              <path d={`M${x - 16} ${y - 26} a16 16 0 0 1 32 0`} fill="none" stroke={c.band} strokeWidth={1.5} />
            </g>
          );
        if (it.k === "candle")
          return (
            <g key={i}>
              {c.night && <circle cx={x} cy={y - 26} r={30} fill={`url(#${id}-glow)`} className="sc-glow" />}
              <rect x={x - 4} y={y - 18} width={8} height={18} rx={1.5} fill="#F2E6CC" />
              <path d={`M${x} ${y - 28} q4 5 0 9 q-4 -4 0 -9z`} fill="#FFC85A" />
              <rect x={x - 9} y={y - 2} width={18} height={2.5} rx={1} fill={c.band} />
            </g>
          );
        return (
          <g key={i}>
            <rect x={x - 9} y={y - 24} width={18} height={24} rx={3} fill={c.woodDark} />
            <circle cx={x} cy={y - 14} r={6.5} fill="#F6EEDC" />
            <path d={`M${x} ${y - 14} V${y - 18.5} M${x} ${y - 14} H${x + 3.5}`} stroke="#3A3530" strokeWidth={1} />
          </g>
        );
      })}
      {/* tablas: canto claro arriba y cara frontal */}
      {Array.from({ length: ROWS }, (_, r) => (
        <g key={`b${r}`}>
          <rect x={0} y={r * ROW + ROW - 14} width={SW} height={14} fill={c.wood} />
          <rect x={0} y={r * ROW + ROW - 14} width={SW} height={2} fill="#fff" opacity={0.25} />
          <rect x={0} y={r * ROW + ROW - 2} width={SW} height={2} fill="#000" opacity={0.25} />
        </g>
      ))}
      {/* costado del mueble del lado del contenido */}
      <rect x={SW - 12} y={0} width={12} height={ROWS * ROW} fill={c.wood} />
      <rect x={SW - 12} y={0} width={2} height={ROWS * ROW} fill="#fff" opacity={0.2} />
      {/* luz: de día entra por una ventana; de noche manda la vela */}
      {!c.night && <rect width={SW} height={ROWS * ROW} fill={`url(#${id}-sun)`} />}
    </svg>
  );
}

/** Estantes con libros solo en los bordes de la pantalla, translúcidos y con los colores de la escena. */
export function ShelfEdges() {
  const scene = useScene();
  const op = SHELF[scene].op;
  const mask = (dir: string) => ({
    WebkitMaskImage: `linear-gradient(${dir}, #000 55%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 86%, transparent)`,
    WebkitMaskComposite: "source-in",
    maskImage: `linear-gradient(${dir}, #000 55%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 86%, transparent)`,
    maskComposite: "intersect",
  });
  const strip = (side: "l" | "r") => (
    <motion.div
      key={scene + side}
      className={`absolute inset-y-0 ${side === "l" ? "left-0" : "right-0"} w-[14vw] min-w-[48px] max-w-[220px]`}
      style={mask(side === "l" ? "to right" : "to left")}
      initial={{ opacity: 0, x: side === "l" ? -40 : 40 }}
      animate={{ opacity: op, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 1.1, duration: 1 }}
    >
      <ShelfStrip side={side} scene={scene} />
    </motion.div>
  );
  return (
    <div className="pointer-events-none fixed inset-0 -z-[1]" aria-hidden>
      <AnimatePresence>
        {strip("l")}
        {strip("r")}
      </AnimatePresence>
    </div>
  );
}


/* ------------------------------------------------------------------ Mesa de dibujo */

/** Clip metálico que sujeta la lámina. */
function Clip({ delay }: { delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 44 34"
      width={44}
      height={34}
      initial={{ y: -40, opacity: 0, scaleY: 1.3 }}
      animate={{ y: [-40, 2, 0], opacity: 1, scaleY: [1.3, 0.85, 1] }}
      transition={{ delay, duration: 0.5, times: [0, 0.75, 1], ease: "easeOut" }}
      aria-hidden
    >
      <rect x={4} y={2} width={36} height={16} rx={4} fill="#9AA3AD" />
      <rect x={4} y={2} width={36} height={6} rx={3} fill="#C3CAD1" />
      <path d="M10 18 L8 32 M34 18 L36 32" stroke="#6E7781" strokeWidth={3} strokeLinecap="round" />
      <rect x={14} y={14} width={16} height={8} rx={2} fill="#7E8791" />
    </motion.svg>
  );
}

/** Los instrumentos se deslizan desde los bordes y se acomodan; luego dos clips fijan la hoja. */
export function MesaArrival() {
  const on = useOnce(3300);
  const tools = [
    {
      key: "regla",
      from: { x: "-120%", y: 0, rotate: -12 },
      pos: "left-[6%] bottom-[14%] w-[62%]",
      delay: 0.15,
      svg: (
        <svg viewBox="0 0 300 36" className="w-full drop-shadow-md">
          <rect width={300} height={36} rx={4} fill="#F2E6C4" stroke="#B8A27A" />
          {Array.from({ length: 30 }, (_, i) => (
            <line key={i} x1={8 + i * 9.6} y1={0} x2={8 + i * 9.6} y2={i % 5 ? 9 : 16} stroke="#6E5E44" strokeWidth={1} />
          ))}
        </svg>
      ),
    },
    {
      key: "escuadra",
      from: { x: "130%", y: "-10%", rotate: 25 },
      pos: "right-[7%] top-[16%] w-[24%]",
      delay: 0.45,
      svg: (
        <svg viewBox="0 0 120 120" className="w-full drop-shadow-md">
          <path d="M4 116 L4 4 L116 116 Z" fill="rgba(120,180,200,.45)" stroke="#4E8EA6" strokeWidth={2} />
          <path d="M26 98 L26 54 L70 98 Z" fill="none" stroke="#4E8EA6" strokeWidth={1.5} />
        </svg>
      ),
    },
    {
      key: "compas",
      from: { x: 0, y: "-140%", rotate: -30 },
      pos: "left-[22%] top-[10%] w-[12%]",
      delay: 0.75,
      svg: (
        <svg viewBox="0 0 60 120" className="w-full drop-shadow-md">
          <circle cx={30} cy={10} r={7} fill="#8C949C" />
          <rect x={27} y={0} width={6} height={8} rx={2} fill="#5E666E" />
          <path d="M30 14 L10 112 M30 14 L50 108" stroke="#AEB6BE" strokeWidth={5} strokeLinecap="round" />
          <path d="M10 112 L8 119" stroke="#3A3530" strokeWidth={2} />
          <path d="M50 108 L52 116" stroke="#4E4A46" strokeWidth={3} />
        </svg>
      ),
    },
    {
      key: "lapiz",
      from: { x: "140%", y: "40%", rotate: 40 },
      pos: "right-[18%] bottom-[30%] w-[34%]",
      delay: 1.0,
      svg: (
        <svg viewBox="0 0 200 20" className="w-full drop-shadow-md">
          <rect x={20} y={3} width={160} height={14} fill="#E3B341" />
          <rect x={20} y={3} width={160} height={4} fill="#F0C95E" />
          <rect x={180} y={3} width={16} height={14} rx={2} fill="#D98A8A" />
          <rect x={174} y={3} width={8} height={14} fill="#B8BEC4" />
          <path d="M20 3 L2 10 L20 17 Z" fill="#E8D2A8" />
          <path d="M7 8 L2 10 L7 12 Z" fill="#3A3530" />
        </svg>
      ),
    },
  ];
  return (
    <>
      <AnimatePresence>
        {on && (
          <motion.div key="tools" className="pointer-events-none absolute inset-0 z-20 overflow-hidden" exit={{ opacity: 0, transition: { duration: 0.5 } }} aria-hidden>
            {tools.map((t) => (
              <motion.div
                key={t.key}
                className={`absolute ${t.pos}`}
                initial={{ ...t.from, opacity: 0 }}
                animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                transition={{ delay: t.delay, type: "spring", stiffness: 90, damping: 15 }}
              >
                {t.svg}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {/* los clips se quedan sujetando la hoja */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between px-[14%]" aria-hidden>
        <Clip delay={1.45} />
        <Clip delay={1.65} />
      </div>
    </>
  );
}
