"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { getSubject } from "@/lib/data/subjects";
import { addDays, daysBetween, fromKey } from "@/lib/dates";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { Exam, SceneName } from "@/lib/types";

/* Animaciones de entrada de cada página. Ninguna dura más de 5 s y todas se saltan con movimiento reducido. */

function useOnce(ms: number) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(false);
      return;
    }
    const t = window.setTimeout(() => setOn(false), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return on;
}

const useScene = () => (useApp((s) => s.scene) ?? "mediodia") as SceneName;

/* ------------------------------------------------------------------ Estudiar: semilla */

/** Una semilla cae en la maceta del temporizador (mismo sistema de coordenadas que <Plant>: 100×110). */
export function SeedDrop({ size = 84 }: { size?: number }) {
  const on = useOnce(2200);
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
            initial={{ y: -150, x: 14, rotate: -40, opacity: 0 }}
            animate={{ y: [-150, -60, 0, -5, 0], x: [14, -6, 0, 0, 0], rotate: [-40, 60, 160, 170, 180], opacity: [0, 1, 1, 1, 1] }}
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

const SHELF: Record<SceneName, { wood: string; books: string[]; op: number }> = {
  amanecer: { wood: "#9A6E4E", books: ["#C97F6A", "#D9A55E", "#7FA08A", "#8C7FB0", "#E0C38E", "#6F8FAF"], op: 0.32 },
  mediodia: { wood: "#9C7350", books: ["#5F8FB8", "#C9A54E", "#7FA86F", "#C97F6A", "#E3D3A8", "#8C6FA0"], op: 0.3 },
  atardecer: { wood: "#8A5A38", books: ["#C9703E", "#E0A35E", "#8A4E5E", "#A6B86D", "#D9C08E", "#6F7FA0"], op: 0.34 },
  noche: { wood: "#3E3442", books: ["#4E5E8E", "#7A6AA6", "#3E6A70", "#9A8A5E", "#5E4E7A", "#6E86A6"], op: 0.42 },
};

function ShelfStrip({ side, scene }: { side: "l" | "r"; scene: SceneName }) {
  const c = SHELF[scene];
  const rows = 7;
  const rowH = 120;
  const W = 150;
  const books = useMemo(() => {
    const rnd = seeded(side === "l" ? 11 : 29);
    const out: { x: number; y: number; w: number; h: number; c: string; tilt: number }[] = [];
    for (let r = 0; r < rows; r++) {
      let x = 8;
      while (x < W - 14) {
        const bw = 9 + rnd() * 12;
        const bh = 62 + rnd() * 38;
        const tilt = rnd() < 0.08 ? (rnd() < 0.5 ? -8 : 8) : 0;
        out.push({ x, y: r * rowH + (rowH - 12) - bh, w: bw, h: bh, c: c.books[Math.floor(rnd() * c.books.length)], tilt });
        x += bw + 1.5 + (rnd() < 0.12 ? 10 : 0);
      }
    }
    return out;
  }, [side, c.books]);
  return (
    <svg
      viewBox={`0 0 ${W} ${rows * rowH}`}
      preserveAspectRatio="xMidYMin slice"
      className="h-full w-full"
      style={{ transform: side === "r" ? "scaleX(-1)" : undefined }}
    >
      {books.map((b, i) => (
        <g key={i} transform={b.tilt ? `rotate(${b.tilt} ${b.x + b.w / 2} ${b.y + b.h})` : undefined}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={1.5} fill={b.c} />
          <rect x={b.x + 1.5} y={b.y + 8} width={b.w - 3} height={2} fill="#fff" opacity={0.35} />
          <rect x={b.x + 1.5} y={b.y + b.h - 12} width={b.w - 3} height={2} fill="#000" opacity={0.18} />
        </g>
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <rect key={r} x={0} y={r * rowH + rowH - 12} width={W} height={10} fill={c.wood} />
      ))}
      <rect x={W - 8} y={0} width={8} height={rows * rowH} fill={c.wood} />
    </svg>
  );
}

/** Estantes con libros solo en los bordes de la pantalla, translúcidos y con los colores de la escena. */
export function ShelfEdges() {
  const scene = useScene();
  const op = SHELF[scene].op;
  const mask = (dir: string) => ({
    opacity: op,
    WebkitMaskImage: `linear-gradient(${dir}, #000 35%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 80%, transparent)`,
    WebkitMaskComposite: "source-in",
    maskImage: `linear-gradient(${dir}, #000 35%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 80%, transparent)`,
    maskComposite: "intersect",
  });
  return (
    <div className="pointer-events-none fixed inset-0 -z-[1]" aria-hidden>
      <AnimatePresence>
        <motion.div
          key={scene + "l"}
          className="absolute inset-y-0 left-0 w-[11vw] min-w-[44px] max-w-[170px] transition-opacity duration-1000"
          style={mask("to right")}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: op, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <ShelfStrip side="l" scene={scene} />
        </motion.div>
        <motion.div
          key={scene + "r"}
          className="absolute inset-y-0 right-0 w-[11vw] min-w-[44px] max-w-[170px]"
          style={mask("to left")}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: op, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <ShelfStrip side="r" scene={scene} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ Exámenes: calendario y árbol */

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const WEEK = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const TORN = 7;
const TEAR_GAP = 0.26;
/** Cuándo termina de caer la última hoja (s). */
export const CAL_DONE = 0.35 + TORN * TEAR_GAP + 0.3;

function CalPage({ d, today }: { d: Date; today?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#FBF6EA] text-center shadow-md">
      <div className={`py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-white ${today ? "bg-terra" : "bg-[#B76A5A]"}`}>{MONTHS[d.getMonth()]}</div>
      <div className="font-serif text-5xl leading-[1.1] text-[#3A3530]">{d.getDate()}</div>
      <div className="text-[0.7rem] text-[#7A7065]">{today ? "hoy" : WEEK[d.getDay()]}</div>
    </div>
  );
}

/** Taco de calendario: las hojas de días pasados se arrancan y caen hasta llegar a hoy. */
function TearCalendar() {
  const on = useOnce(CAL_DONE * 1000 + 900);
  const today = new Date();
  const torn = Array.from({ length: TORN }, (_, i) => addDays(today, -(TORN - i)));
  return (
    <div className="relative h-[7.5rem] w-[6.5rem] shrink-0">
      {/* anillas */}
      <div className="absolute -top-1.5 left-0 right-0 z-30 flex justify-center gap-6">
        <span className="h-3 w-1.5 rounded-full bg-parchment-faint" />
        <span className="h-3 w-1.5 rounded-full bg-parchment-faint" />
      </div>
      <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-[#E9E1CF]" />
      <CalPage d={today} today />
      {on &&
        torn.map((d, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            style={{ zIndex: 20 - i, transformOrigin: "50% 0%" }}
            initial={{ y: 0, rotate: 0, opacity: 1 }}
            animate={{ y: [0, -4, 220], x: [0, 0, (i % 2 ? 1 : -1) * (40 + i * 6)], rotate: [0, -4, (i % 2 ? 1 : -1) * 38], opacity: [1, 1, 0] }}
            transition={{ delay: 0.35 + i * TEAR_GAP, duration: 0.85, times: [0, 0.15, 1], ease: "easeIn" }}
          >
            <CalPage d={d} />
          </motion.div>
        ))}
    </div>
  );
}

const LEAF_SPOTS = [
  [150, 60], [98, 82], [202, 84], [62, 118], [238, 116], [126, 122], [176, 124], [150, 96], [92, 150], [210, 150],
];
const DECO = Array.from({ length: 34 }, (_, i) => {
  const r = seeded(7 + i);
  const ang = r() * Math.PI * 2;
  const d = Math.sqrt(r());
  return [150 + Math.cos(ang) * d * 112, 104 + Math.sin(ang) * d * 68, r() * 180] as const;
});
const TREE_LEAF: Record<SceneName, [string, string]> = {
  amanecer: ["#8FB86C", "#E0A878"],
  mediodia: ["#7FA86F", "#C9A54E"],
  atardecer: ["#C98A4E", "#E0B46E"],
  noche: ["#5E8A8E", "#C9B07A"],
};

/** Árbol cuyas hojas son los días de examen (la más cercana, resaltada). */
function ExamTree({ exams }: { exams: Exam[] }) {
  const scene = useScene();
  const [leaf, near] = TREE_LEAF[scene];
  const list = [...exams].sort((a, b) => a.date.localeCompare(b.date)).slice(0, LEAF_SPOTS.length);
  return (
    <svg viewBox="0 0 300 220" className="h-auto w-full max-w-[22rem]" role="img" aria-label="Árbol con los días de examen">
      <ellipse cx={150} cy={206} rx={90} ry={8} fill="rgb(var(--parchment-faint))" opacity={0.25} />
      <path d="M144 208 C146 170 140 150 150 118 C156 150 154 172 158 208 Z" fill="#7A5236" />
      <path d="M150 150 C130 132 112 120 96 110 M152 140 C172 124 190 112 206 104 M150 124 C146 104 150 86 150 70" stroke="#7A5236" strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={150} cy={104} rx={116} ry={74} fill={leaf} opacity={0.22} />
      {DECO.map(([x, y, r], i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y}
          rx={7}
          ry={4}
          fill={leaf}
          opacity={0.55}
          transform={`rotate(${r} ${x} ${y})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ delay: 0.2 + i * 0.03, duration: 0.5 }}
        />
      ))}
      {list.length === 0 && (
        <text x={150} y={108} textAnchor="middle" fontSize={12} fill="rgb(var(--parchment-dim))">
          Sin exámenes: el árbol descansa
        </text>
      )}
      {list.map((e, i) => {
        const [x, y] = LEAF_SPOTS[i];
        const d = fromKey(e.date);
        const left = daysBetween(new Date(), d);
        const s = getSubject(e.subjectId);
        const first = i === 0;
        return (
          <motion.g
            key={e.id}
            initial={{ opacity: 0, scale: 0.2, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: CAL_DONE + 0.15 + i * 0.14, type: "spring", stiffness: 260, damping: 14 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            <title>{`${s?.name ?? e.title} · ${d.getDate()} ${MONTHS[d.getMonth()]} · ${left === 0 ? "hoy" : `faltan ${left} días`}`}</title>
            <path
              d={`M${x} ${y - 27} C${x + 30} ${y - 17} ${x + 28} ${y + 17} ${x} ${y + 25} C${x - 28} ${y + 17} ${x - 30} ${y - 17} ${x} ${y - 27} Z`}
              fill={first ? near : leaf}
              stroke="rgba(0,0,0,.18)"
            />
            <path d={`M${x} ${y - 25} L${x} ${y - 13} M${x} ${y + 14} L${x} ${y + 23}`} stroke="rgba(255,255,255,.35)" strokeWidth={1} />
            <text x={x} y={y + 1} textAnchor="middle" fontSize={15} fontWeight={700} fill="#2E2A26">
              {d.getDate()}
            </text>
            <text x={x} y={y + 12} textAnchor="middle" fontSize={8} fill="#2E2A26" opacity={0.8}>
              {MONTHS[d.getMonth()]}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

/** Tarjeta de entrada de Exámenes: calendario que llega a hoy y árbol con los días de examen. */
export function ExamCalendarTree({ exams }: { exams: Exam[] }) {
  const sorted = [...exams].sort((a, b) => a.date.localeCompare(b.date));
  const next = sorted[0];
  const left = next ? daysBetween(new Date(), fromKey(next.date)) : null;
  return (
    <div className="card flex flex-row items-center gap-3 p-4 sm:gap-4 sm:p-5">
      <div className="flex flex-col items-center gap-2">
        <TearCalendar />
        <motion.p
          className="text-center text-xs text-parchment-dim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: CAL_DONE }}
        >
          {next ? (left === 0 ? "¡Hoy hay examen!" : `Próximo en ${left} ${left === 1 ? "día" : "días"}`) : "Calendario libre"}
        </motion.p>
      </div>
      <div className="flex min-w-0 flex-1 justify-center">
        <ExamTree exams={exams} />
      </div>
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
