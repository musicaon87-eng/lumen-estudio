"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName } from "@/lib/types";
import { useOnce } from "./EntryAnims";

const useScene = () => (useApp((s) => s.scene) ?? "mediodia") as SceneName;

/* ================================================================== Cuaderno */

const N = 9; // tiras con las que se curva la hoja
const EASE: [number, number, number, number] = [0.45, 0.05, 0.25, 1];

const RULED = {
  backgroundColor: "#FBF7EC",
  backgroundImage:
    "linear-gradient(90deg, transparent 0 46px, rgba(214,120,108,.55) 46px 47.5px, transparent 47.5px), repeating-linear-gradient(transparent 0 33px, rgba(120,150,190,.35) 33px 34px)",
  backgroundPositionY: "58px",
} as const;

/** Una tira de la hoja; las tiras se anidan para que la hoja se curve como papel al pasar. */
function Strip({ i, w, delay }: { i: number; w: number; delay: number }) {
  // la tira de la orilla (la última) se levanta primero: curva más al principio y se aplana al final
  const bend = i === 0 ? [0, -22, -96, -168, -180] : [0, -(3 + i * 1.6), -(5 + i * 1.2), -2, 0];
  return (
    <motion.div
      className="absolute inset-y-0"
      style={{ left: i === 0 ? 0 : "100%", width: w, transformOrigin: "0% 50%", transformStyle: "preserve-3d" }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: bend }}
      transition={{ delay, duration: 1.25, times: [0, 0.18, 0.5, 0.82, 1], ease: EASE }}
    >
      {/* cara de adelante */}
      <div className="absolute inset-0" style={{ ...RULED, backgroundPositionX: `${-i * w}px`, backfaceVisibility: "hidden" }}>
        <motion.div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(0,0,0,.18), rgba(255,255,255,.12) 55%, rgba(0,0,0,.08))" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4 + i * 0.05, 0.9, 0.3, 0] }}
          transition={{ delay, duration: 1.25, times: [0, 0.18, 0.5, 0.82, 1] }}
        />
      </div>
      {/* cara de atrás: papel un poco más oscuro, las líneas se transparentan */}
      <div
        className="absolute inset-0"
        style={{
          background: "#EFE8D8",
          backgroundImage: "repeating-linear-gradient(transparent 0 33px, rgba(120,150,190,.14) 33px 34px)",
          backgroundPositionY: "58px",
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
        }}
      />
      {i < N - 1 && <Strip i={i + 1} w={w} delay={delay} />}
    </motion.div>
  );
}

/**
 * La libreta aparece cerrada al centro, se abre la tapa (con su grosor y sombra), pasa una hoja que se
 * curva como papel de verdad y la libreta se acerca hasta fundirse con la página. Unos 2,8 s.
 */
export function PageTurn() {
  const on = useOnce(2900);
  const W = 420;
  const H = 560;
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="nb"
          className="pointer-events-none fixed inset-0 z-40 grid place-items-center md:top-14"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          aria-hidden
        >
          {/* velo con el color de la página */}
          <motion.div className="absolute inset-0 bg-ink/85 backdrop-blur-[2px]" initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 2.8, times: [0, 0.75, 1] }} />
          <motion.div
            className="relative"
            style={{ width: W, height: H, maxWidth: "86vw", maxHeight: "72vh", perspective: 1800 }}
            initial={{ y: 30, scale: 0.92, opacity: 0, rotateX: 8 }}
            animate={{ y: [30, 0, 0, -10], scale: [0.92, 1, 1, 1.35], opacity: [0, 1, 1, 0], rotateX: [8, 0, 0, 0] }}
            transition={{ duration: 2.8, times: [0, 0.14, 0.78, 1], ease: "easeInOut" }}
          >
            {/* sombra en la mesa */}
            <div className="absolute -bottom-5 left-4 right-0 h-8 rounded-[50%] bg-black/35 blur-xl" />
            {/* canto de las hojas (grosor del cuaderno) */}
            {[6, 4, 2].map((o) => (
              <div key={o} className="absolute inset-0 rounded-r-xl border border-black/10 bg-[#EDE6D4]" style={{ transform: `translate(${o}px, ${o}px)` }} />
            ))}
            {/* hoja de abajo: la que queda */}
            <div className="absolute inset-0 overflow-hidden rounded-r-xl" style={RULED}>
              <motion.div
                className="absolute inset-0"
                style={{ background: "linear-gradient(90deg, rgba(0,0,0,.28), transparent 60%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.7, 0] }}
                transition={{ delay: 0.95, duration: 1.25 }}
              />
              <p className="absolute left-14 top-[66px] font-serif text-lg italic text-[#5E6E8E]/70">Hoy aprendí…</p>
            </div>
            {/* la hoja que pasa, hecha de tiras */}
            <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
              <Strip i={0} w={W / N} delay={0.95} />
            </div>
            {/* tapa */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "0% 50%", transformStyle: "preserve-3d" }}
              initial={{ rotateY: 0, z: 0 }}
              animate={{ rotateY: [0, -8, -120, -176], z: [0, 6, 14, 0] }}
              transition={{ delay: 0.3, duration: 1.0, times: [0, 0.15, 0.6, 1], ease: EASE }}
            >
              <div
                className="absolute inset-0 overflow-hidden rounded-r-xl shadow-[0_10px_30px_rgba(0,0,0,.35)]"
                style={{
                  backfaceVisibility: "hidden",
                  background: "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.18), transparent 55%), linear-gradient(135deg, rgb(var(--accent-deep)), rgb(var(--terra)))",
                }}
              >
                {/* textura de cartón */}
                <svg className="absolute inset-0 h-full w-full opacity-40 mix-blend-overlay" preserveAspectRatio="none">
                  <filter id="nb-grain">
                    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
                  </filter>
                  <rect width="100%" height="100%" filter="url(#nb-grain)" />
                </svg>
                <div className="absolute inset-y-0 left-0 w-7 bg-black/25" />
                <div className="absolute inset-y-0 left-7 w-px bg-white/25" />
                {/* elástico */}
                <div className="absolute inset-y-0 right-10 w-2.5 bg-black/45 shadow-[1px_0_0_rgba(255,255,255,.2)]" />
                <div className="absolute left-1/2 top-[30%] -translate-x-1/2 rounded-md border border-white/50 bg-white/10 px-7 py-3 text-center shadow-inner">
                  <p className="font-serif text-2xl text-white/95">Cuaderno</p>
                  <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.25em] text-white/70">notas y diario</p>
                </div>
              </div>
              {/* revés de la tapa */}
              <div className="absolute inset-0 rounded-l-xl bg-[#D9CDB4]" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
                <div className="absolute inset-3 rounded border border-[#B9A988]/60" />
              </div>
            </motion.div>
            {/* espiral */}
            <div className="absolute -left-2.5 inset-y-4 flex flex-col justify-between">
              {Array.from({ length: 14 }, (_, k) => (
                <span key={k} className="block h-2.5 w-6 rounded-full border-2 border-[#8C9096] bg-gradient-to-b from-[#E4E6EA] to-[#9CA0A6] shadow-sm" />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================== Biblioteca: puertas */

const WOOD: Record<SceneName, { base: string; dark: string; light: string; glow: string; frame: string }> = {
  amanecer: { base: "#7A4E34", dark: "#4A2C1C", light: "#A6745A", glow: "#FFD9A8", frame: "#5A3A2A" },
  mediodia: { base: "#7E5434", dark: "#4C301E", light: "#A87C58", glow: "#FFF1C9", frame: "#5C3E2A" },
  atardecer: { base: "#73452A", dark: "#43261A", light: "#9E6A48", glow: "#FFC27A", frame: "#52321F" },
  noche: { base: "#4A3426", dark: "#2A1C14", light: "#6E5240", glow: "#F3D58A", frame: "#33241A" },
};

/** Madera con veta: ruido estirado a lo largo, tablones y nudos. */
function Grain({ id, c, seed, planks = 3 }: { id: string; c: (typeof WOOD)[SceneName]; seed: number; planks?: number }) {
  const knots = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: 4 }, () => ({ x: 20 + r() * 160, y: 60 + r() * 480, s: 3 + r() * 5 }));
  }, [seed]);
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 600" preserveAspectRatio="none">
      <defs>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045 0.0028" numOctaves="4" seed={seed} />
          <feColorMatrix values={`0 0 0 0 0.12  0 0 0 0 0.06  0 0 0 0 0.03  1.7 0 0 0 -0.62`} />
        </filter>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.25" />
          <stop offset="0.08" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.94" stopColor="#000" stopOpacity="0.1" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="200" height="600" fill={c.base} />
      <rect width="200" height="600" filter={`url(#${id})`} />
      {Array.from({ length: planks }, (_, k) => (
        <rect key={k} x={(k * 200) / planks} width={200 / planks} height="600" fill={`url(#${id}-p)`} />
      ))}
      {knots.map((k, i) => (
        <g key={i}>
          <ellipse cx={k.x} cy={k.y} rx={k.s} ry={k.s * 2.4} fill={c.dark} opacity={0.55} />
          <ellipse cx={k.x} cy={k.y} rx={k.s * 2} ry={k.s * 5} fill="none" stroke={c.dark} strokeOpacity={0.25} />
        </g>
      ))}
    </svg>
  );
}

function Strap({ top, side }: { top: string; side: "l" | "r" }) {
  return (
    <div className={`absolute h-[3.2%] w-[62%] ${side === "l" ? "left-0" : "right-0"}`} style={{ top }}>
      <div className="absolute inset-0 rounded-sm bg-gradient-to-b from-[#3A3A3E] via-[#26262A] to-[#141416] shadow-[0_2px_3px_rgba(0,0,0,.5)]" />
      {[12, 34, 56, 78].map((x) => (
        <span key={x} className="absolute top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-gradient-to-br from-[#8A8A90] to-[#2A2A2E]" style={{ [side === "l" ? "left" : "right"]: `${x}%` }} />
      ))}
      {/* punta de la bisagra */}
      <div className={`absolute top-1/2 h-[160%] w-4 -translate-y-1/2 rounded-full bg-[#1E1E22] ${side === "l" ? "-left-1" : "-right-1"}`} />
    </div>
  );
}

function Door({ side, c }: { side: "l" | "r"; c: (typeof WOOD)[SceneName] }) {
  const L = side === "l";
  return (
    <motion.div
      className="absolute inset-y-0 w-1/2"
      style={{ [L ? "left" : "right"]: 0, transformOrigin: L ? "0% 50%" : "100% 50%", transformStyle: "preserve-3d" }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: L ? [0, 0, -1.5, 0, -97, -94] : [0, 0, 1.5, 0, 97, 94] }}
      transition={{ duration: 2.1, times: [0, 0.18, 0.25, 0.32, 0.85, 1], ease: [0.55, 0, 0.3, 1] }}
    >
      <div className="absolute inset-0 overflow-hidden" style={{ backfaceVisibility: "hidden", boxShadow: "inset 0 0 80px rgba(0,0,0,.45)" }}>
        <Grain id={`door-${side}`} c={c} seed={L ? 3 : 9} />
        {/* travesaño diagonal típico de puerta de tablones */}
        <div className="absolute left-[6%] right-[6%] top-[46%] h-[7%] -skew-y-[14deg] opacity-90" style={{ background: `linear-gradient(${c.light}, ${c.base} 40%, ${c.dark})`, boxShadow: "0 6px 10px rgba(0,0,0,.4)" }} />
        <Strap top="14%" side={L ? "l" : "r"} />
        <Strap top="80%" side={L ? "l" : "r"} />
        {/* aldaba de hierro */}
        <div className={`absolute top-[47%] ${L ? "right-[9%]" : "left-[9%]"}`}>
          <div className="mx-auto h-5 w-5 rounded-full bg-gradient-to-br from-[#6E6E74] to-[#1A1A1E] shadow" />
          <div className="-mt-1 h-12 w-12 rounded-full border-[5px] border-[#2A2A2E] shadow-[inset_1px_1px_0_rgba(255,255,255,.25),2px_4px_6px_rgba(0,0,0,.5)]" />
        </div>
        {/* luz que roza la madera desde el centro */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(${L ? "270deg" : "90deg"}, ${c.glow}22, transparent 30%)` }} />
      </div>
      {/* canto de la puerta (su grosor), visible al girar */}
      <div className="absolute inset-y-0 w-7" style={{ [L ? "right" : "left"]: 0, transformOrigin: L ? "100% 50%" : "0% 50%", transform: `rotateY(${L ? 90 : -90}deg)`, background: `linear-gradient(90deg, ${c.dark}, ${c.base}, ${c.dark})` }} />
    </motion.div>
  );
}

/** Dos puertas de madera maciza dentro de su marco: el pestillo cede, se abren y entra la luz de la biblioteca. */
export function WoodDoors() {
  const on = useOnce(2700);
  const c = WOOD[useScene()];
  const motes = useMemo(() => {
    const r = seeded(77);
    return Array.from({ length: 18 }, () => ({ x: 35 + r() * 30, y: 30 + r() * 60, d: 0.9 + r() * 0.8, s: 1.5 + r() * 2.5 }));
  }, []);
  return (
    <AnimatePresence>
      {on && (
        <motion.div key="doors" className="pointer-events-none fixed inset-0 z-40 overflow-hidden" exit={{ opacity: 0, transition: { duration: 0.5 } }} aria-hidden>
          {/* lo que hay detrás: luz cálida de la sala */}
          <motion.div className="absolute inset-0" style={{ background: `radial-gradient(ellipse 60% 70% at 50% 55%, ${c.glow}, ${c.glow}55 45%, transparent 75%)` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.5] }} transition={{ duration: 2.6, times: [0, 0.3, 0.7, 1] }} />
          {/* rayos de luz que se abren con las puertas */}
          <motion.div
            className="absolute inset-y-0 left-1/2 w-[70vw] -translate-x-1/2"
            style={{ background: `conic-gradient(from 180deg at 50% -10%, transparent 40%, ${c.glow}40 47%, transparent 50%, ${c.glow}30 53%, transparent 60%)` }}
            initial={{ opacity: 0, scaleX: 0.1 }}
            animate={{ opacity: [0, 0.9, 0], scaleX: [0.1, 1, 1.2] }}
            transition={{ delay: 0.75, duration: 1.8 }}
          />
          {/* polvo flotando en la luz */}
          {motes.map((m, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.s, height: m.s, background: c.glow, boxShadow: `0 0 6px ${c.glow}` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0], y: [0, -30], x: [0, i % 2 ? 10 : -10] }}
              transition={{ delay: m.d, duration: 1.5 }}
            />
          ))}
          {/* las puertas */}
          <div className="absolute inset-x-[3.5vw] bottom-0 top-[7vh]" style={{ perspective: 1700 }}>
            <Door side="l" c={c} />
            <Door side="r" c={c} />
            {/* rendija de luz antes de abrir */}
            <motion.div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2" style={{ background: c.glow, boxShadow: `0 0 18px 6px ${c.glow}` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 0.2, duration: 0.9 }} />
          </div>
          {/* marco de piedra y madera */}
          <div className="absolute inset-x-0 top-0 h-[7vh] overflow-hidden shadow-[0_8px_16px_rgba(0,0,0,.45)]">
            <Grain id="lintel" c={{ ...c, base: c.frame }} seed={21} planks={1} />
          </div>
          <div className="absolute bottom-0 left-0 top-0 w-[3.5vw] overflow-hidden shadow-[6px_0_14px_rgba(0,0,0,.4)]">
            <Grain id="jamb-l" c={{ ...c, base: c.frame }} seed={31} planks={1} />
          </div>
          <div className="absolute bottom-0 right-0 top-0 w-[3.5vw] overflow-hidden shadow-[-6px_0_14px_rgba(0,0,0,.4)]">
            <Grain id="jamb-r" c={{ ...c, base: c.frame }} seed={41} planks={1} />
          </div>
          {/* luz en el piso */}
          <motion.div className="absolute bottom-0 left-1/2 h-[18vh] w-[60vw] -translate-x-1/2" style={{ background: `radial-gradient(ellipse at 50% 100%, ${c.glow}aa, transparent 70%)` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0.3] }} transition={{ delay: 0.8, duration: 1.6 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
