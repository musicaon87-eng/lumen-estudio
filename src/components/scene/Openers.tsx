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

const OAK: Record<SceneName, { glow: string; stone: string; stoneDark: string }> = {
  amanecer: { glow: "#FFD9A8", stone: "#B9AA9E", stoneDark: "#8C7E74" },
  mediodia: { glow: "#FFF1C9", stone: "#BDB4A8", stoneDark: "#8E867C" },
  atardecer: { glow: "#FFC27A", stone: "#B49A88", stoneDark: "#86705E" },
  noche: { glow: "#F3D58A", stone: "#5E5A6E", stoneDark: "#3E3A4C" },
};
const OAK_BASE = "#3A2216";
const OAK_DARK = "#20120A";
const OAK_LIGHT = "#5A3A26";
const BRASS = "linear-gradient(135deg, #F3DC97 0%, #C9A044 35%, #8A6420 60%, #E8C873 85%, #9C7428 100%)";

/** Roble oscuro barnizado: textura real de veta (cada pieza la toma desde otro punto, como tablas distintas). */
function OakGrain({ seed }: { id?: string; seed: number }) {
  return (
    <div
      className="absolute inset-0"
      aria-hidden
      style={{
        backgroundColor: OAK_BASE,
        backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.18), transparent 18%, transparent 82%, rgba(0,0,0,.22)), url(${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/texturas/roble.webp)`,
        backgroundSize: "100% 100%, 260px auto",
        backgroundPosition: `0 0, ${(seed * 37) % 260}px ${(seed * 91) % 700}px`,
      }}
    />
  );
}

/** Panel en relieve con moldura y filete dorado. `arch` redondea la esquina exterior de arriba. */
function Panel({ style, arch, side, seed }: { style: React.CSSProperties; arch?: boolean; side: "l" | "r"; seed: number }) {
  const r = arch ? (side === "l" ? { borderTopLeftRadius: "100% 70%" } : { borderTopRightRadius: "100% 70%" }) : {};
  return (
    <div className="absolute" style={{ ...style, ...r }}>
      {/* moldura: hundida alrededor del panel */}
      <div className="absolute inset-0 overflow-hidden" style={{ ...r, boxShadow: "inset 3px 3px 5px rgba(0,0,0,.75), inset -2px -2px 3px rgba(255,220,170,.10)", background: OAK_DARK }}>
        {/* filete dorado */}
        <div className="absolute inset-[5px]" style={{ ...r, border: "1px solid rgba(214,176,96,.45)" }} />
        {/* campo del panel, en relieve (biselado) */}
        <div className="absolute inset-[10px] overflow-hidden" style={{ ...r, boxShadow: "inset 2px 2px 0 rgba(255,214,160,.16), inset -3px -3px 0 rgba(0,0,0,.45), 0 4px 8px rgba(0,0,0,.45)" }}>
          <OakGrain id={`pn-${side}-${seed}`} seed={seed} />
          <div className="absolute inset-[14%]" style={{ ...r, boxShadow: "0 0 0 1px rgba(0,0,0,.35), 0 0 0 2px rgba(255,214,160,.07)", background: "radial-gradient(ellipse at 40% 30%, rgba(255,220,170,.10), transparent 70%)" }} />
        </div>
      </div>
    </div>
  );
}

function OakDoor({ side, glow }: { side: "l" | "r"; glow: string }) {
  const L = side === "l";
  const outer = L ? "left" : "right";
  return (
    <motion.div
      className="absolute inset-y-0 w-1/2"
      style={{ [outer]: 0, transformOrigin: L ? "0% 50%" : "100% 50%", transformStyle: "preserve-3d" }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: L ? [0, 0, 1.2, 0, 84, 80] : [0, 0, -1.2, 0, -84, -80] }}
      transition={{ duration: 2.1, times: [0, 0.18, 0.25, 0.32, 0.86, 1], ease: [0.55, 0, 0.3, 1] }}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ backfaceVisibility: "hidden", [L ? "borderTopLeftRadius" : "borderTopRightRadius"]: "var(--r)", boxShadow: "inset 0 0 90px rgba(0,0,0,.55)" }}
      >
        <OakGrain id={`leaf-${side}`} seed={L ? 5 : 13} />
        {/* paneles: alto en arco, central y bajo */}
        <Panel side={side} arch seed={L ? 21 : 22} style={{ [outer]: "11%", [L ? "right" : "left"]: "11%", top: "6%", height: "30%" }} />
        <Panel side={side} seed={L ? 31 : 32} style={{ [outer]: "11%", [L ? "right" : "left"]: "11%", top: "40%", height: "26%" }} />
        <Panel side={side} seed={L ? 41 : 42} style={{ [outer]: "11%", [L ? "right" : "left"]: "11%", top: "70%", height: "24%" }} />
        {/* rosetas talladas en los cruces */}
        {["38%", "68%"].map((t) => (
          <span key={t} className="absolute h-3.5 w-3.5 -translate-y-1/2 rounded-full" style={{ top: t, [outer]: "calc(50% - 7px)", background: "radial-gradient(circle at 35% 35%, #6A4630, #1E100A)", boxShadow: "0 0 0 2px rgba(214,176,96,.35)" }} />
        ))}
        {/* tirador de bronce y bocallave, del lado del centro */}
        <div className="absolute top-[44%] flex flex-col items-center" style={{ [L ? "right" : "left"]: "4.5%" }}>
          <div className="h-3 w-5 rounded-sm" style={{ background: BRASS, boxShadow: "0 2px 3px rgba(0,0,0,.6)" }} />
          <div className="h-24 w-2 rounded-full" style={{ background: BRASS, boxShadow: "2px 3px 5px rgba(0,0,0,.6)" }} />
          <div className="h-3 w-5 rounded-sm" style={{ background: BRASS, boxShadow: "0 2px 3px rgba(0,0,0,.6)" }} />
          <div className="mt-3 grid h-9 w-6 place-items-center rounded-full" style={{ background: BRASS, boxShadow: "0 2px 4px rgba(0,0,0,.6)" }}>
            <span className="block h-3.5 w-1.5 rounded-t-full bg-[#1A0E06]" />
          </div>
        </div>
        {/* rendija con luz del interior, en el canto del centro */}
        <div className="absolute inset-y-0 w-10" style={{ [L ? "right" : "left"]: 0, background: `linear-gradient(${L ? "270deg" : "90deg"}, ${glow}30, transparent)` }} />
        {/* barniz: brillo suave de arriba */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(170deg, rgba(255,230,190,.08), transparent 35%, rgba(0,0,0,.25))" }} />
      </div>
      {/* canto de la hoja: grosor visible al girar */}
      <div className="absolute inset-y-0 w-8" style={{ [L ? "right" : "left"]: 0, transformOrigin: L ? "100% 50%" : "0% 50%", transform: `rotateY(${L ? 90 : -90}deg)`, background: `linear-gradient(90deg, ${OAK_DARK}, ${OAK_LIGHT}, ${OAK_DARK})` }} />
    </motion.div>
  );
}

/**
 * Puerta doble de roble oscuro bajo un arco de piedra: paneles en relieve con filete dorado, tiradores y
 * bocallaves de bronce. Cede el pestillo, se abren y entra la luz cálida de la biblioteca.
 */
export function WoodDoors() {
  const on = useOnce(2700);
  const c = OAK[useScene()];
  const motes = useMemo(() => {
    const r = seeded(77);
    return Array.from({ length: 18 }, () => ({ x: 35 + r() * 30, y: 30 + r() * 60, d: 0.9 + r() * 0.8, s: 1.5 + r() * 2.5 }));
  }, []);
  const stone = `radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.12), transparent 60%), ${c.stone}`;
  return (
    <AnimatePresence>
      {on && (
        <motion.div key="doors" className="pointer-events-none fixed inset-0 z-40 overflow-hidden" exit={{ opacity: 0, transition: { duration: 0.5 } }} aria-hidden>
          {/* muro de piedra con sillares */}
          <div className="absolute inset-0" style={{ background: stone }}>
            <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
              <defs>
                <pattern id="ashlar" width="120" height="56" patternUnits="userSpaceOnUse">
                  <rect width="120" height="56" fill="none" stroke={c.stoneDark} strokeWidth="2" />
                  <line x1="60" y1="28" x2="60" y2="56" stroke={c.stoneDark} strokeWidth="2" />
                  <line x1="0" y1="28" x2="120" y2="28" stroke={c.stoneDark} strokeWidth="2" />
                </pattern>
                <filter id="stone-n">
                  <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="8" />
                  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
                </filter>
              </defs>
              <rect width="100%" height="100%" fill="url(#ashlar)" />
              <rect width="100%" height="100%" filter="url(#stone-n)" />
            </svg>
          </div>
          {/* vano en arco: lo que hay detrás es la luz de la sala */}
          <div className="absolute bottom-0 left-1/2 h-[90vh] w-[min(88vw,72vh)] -translate-x-1/2" style={{ ["--r" as string]: "calc(min(88vw, 72vh) / 2)" } as React.CSSProperties}>
            <motion.div className="absolute inset-0 overflow-hidden bg-[#1E130C]" style={{ borderRadius: "var(--r) var(--r) 0 0" }} initial={{ filter: "brightness(0.4)" }} animate={{ filter: ["brightness(0.4)", "brightness(0.4)", "brightness(1.05)"] }} transition={{ duration: 1.9, times: [0, 0.3, 1] }}>
              <LibraryInside glow={c.glow} />
              <div className="absolute inset-0" style={{ borderRadius: "var(--r) var(--r) 0 0", boxShadow: "inset 0 0 0 14px rgba(30,18,10,.85), inset 0 0 50px 22px rgba(0,0,0,.55)" }} />
            </motion.div>
            {/* arco de piedra: dovelas y clave */}
            <div className="absolute -left-[22px] -right-[22px] -top-[22px] bottom-0 border-[22px] border-b-0" style={{ borderRadius: "calc(var(--r) + 22px) calc(var(--r) + 22px) 0 0", borderColor: c.stoneDark, boxShadow: "inset 0 0 0 2px rgba(255,255,255,.12), 0 0 30px rgba(0,0,0,.4)" }} />
            <div className="absolute -top-9 left-1/2 h-14 w-11 -translate-x-1/2" style={{ clipPath: "polygon(0 0, 100% 0, 82% 100%, 18% 100%)", background: `linear-gradient(${c.stone}, ${c.stoneDark})` }} />
            {/* las dos hojas */}
            <div className="absolute inset-0" style={{ perspective: 1800 }}>
              <OakDoor side="l" glow={c.glow} />
              <OakDoor side="r" glow={c.glow} />
              <motion.div className="absolute inset-y-[4%] left-1/2 w-[2px] -translate-x-1/2" style={{ background: c.glow, boxShadow: `0 0 16px 5px ${c.glow}` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ delay: 0.2, duration: 0.9 }} />
            </div>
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
          </div>
          {/* luz que cae al piso */}
          <motion.div className="absolute bottom-0 left-1/2 h-[16vh] w-[70vw] -translate-x-1/2" style={{ background: `radial-gradient(ellipse at 50% 100%, ${c.glow}aa, transparent 70%)` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0.4] }} transition={{ delay: 0.9, duration: 1.5 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Interior de la biblioteca que se ve al abrir las puertas: sala en perspectiva con estantes llenos. */
const SPINES = ["#7A2E2A", "#2F4A3A", "#8C6A2E", "#3A3F66", "#6B3A52", "#A0522D", "#2E5560", "#5A4632", "#9B7B3C", "#43302A", "#7D5A3C", "#355C4A"];

function LibraryInside({ glow }: { glow: string }) {
  const art = useMemo(() => {
    const r = seeded(314);
    const W = 400, H = 500, vx = 200, vy = 230; // punto de fuga
    const backL = 128, backR = 272, backT = 120, backB = 340;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const books: { pts: string; fill: string; o: number }[] = [];
    const shelves: string[] = [];
    // estantes de las paredes laterales (se alejan hacia el fondo)
    const sideLevels = [0.0, 0.19, 0.38, 0.57, 0.76];
    for (const side of [-1, 1]) {
      const xNear = side < 0 ? 0 : W;
      const xFar = side < 0 ? backL : backR;
      const yAt = (lvl: number, t: number) => lerp(lerp(-40, H + 10, lvl), lerp(backT, backB, lvl), t);
      for (let s = 0; s < sideLevels.length; s++) {
        const top = sideLevels[s], bot = s + 1 < sideLevels.length ? sideLevels[s + 1] : 0.95;
        // tabla
        shelves.push(`${xNear},${yAt(bot, 0)} ${xFar},${yAt(bot, 1)} ${xFar},${yAt(bot, 1) - 3} ${xNear},${yAt(bot, 0) - 9}`);
        // libros: cada vez más finos hacia el fondo
        let t = 0;
        while (t < 0.98) {
          const w = (0.035 + r() * 0.03) * (1 - t * 0.55);
          const t2 = Math.min(0.99, t + w);
          const hgt = 0.62 + r() * 0.3;
          const x1 = lerp(xNear, xFar, t * (2 - t) * 0.5 + t * 0.5), x2 = lerp(xNear, xFar, t2 * (2 - t2) * 0.5 + t2 * 0.5);
          const yb1 = yAt(bot, t) - (side ? 4 : 4), yb2 = yAt(bot, t2) - 4;
          const yt1 = lerp(yb1, yAt(top, t), hgt), yt2 = lerp(yb2, yAt(top, t2), hgt);
          if (r() > 0.06) books.push({ pts: `${x1},${yb1} ${x2},${yb2} ${x2},${yt2} ${x1},${yt1}`, fill: SPINES[Math.floor(r() * SPINES.length)], o: 0.75 + t * 0.25 });
          t = t2 + (r() < 0.1 ? 0.04 : 0.004);
        }
      }
    }
    // estantes del fondo, a los lados de la ventana
    const back: { x: number; y: number; w: number; h: number; fill: string }[] = [];
    for (const [x0, x1] of [[backL + 4, vx - 34], [vx + 34, backR - 4]]) {
      for (let row = 0; row < 5; row++) {
        const yb = backT + 26 + row * 42;
        let x = x0;
        while (x < x1 - 3) {
          const w = 3 + r() * 3.5, h = 22 + r() * 13;
          back.push({ x, y: yb - h, w: Math.min(w, x1 - x), h, fill: SPINES[Math.floor(r() * SPINES.length)] });
          x += w + (r() < 0.08 ? 4 : 0.6);
        }
      }
    }
    return { W, H, vx, vy, backL, backR, backT, backB, books, shelves, back };
  }, []);
  const { W, H, vx, backL, backR, backT, backB } = art;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="li-wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2A1A10" />
          <stop offset="1" stopColor="#4A2E1C" />
        </linearGradient>
        <linearGradient id="li-floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5A3A24" />
          <stop offset="1" stopColor="#2E1D12" />
        </linearGradient>
        <radialGradient id="li-win" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.6" stopColor={glow} />
          <stop offset="1" stopColor="#8A6A44" />
        </radialGradient>
        <radialGradient id="li-light" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={glow} stopOpacity="0.28" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="li-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* techo, paredes y piso */}
      <rect width={W} height={H} fill="url(#li-wall)" />
      <polygon points={`0,0 ${W},0 ${backR},${backT} ${backL},${backT}`} fill="#1A100A" />
      {[0.25, 0.5, 0.75].map((k) => (
        <line key={k} x1={W * k} y1={0} x2={backL + (backR - backL) * k} y2={backT} stroke="#3A2416" strokeWidth={6} />
      ))}
      <polygon points={`0,${H} ${W},${H} ${backR},${backB} ${backL},${backB}`} fill="url(#li-floor)" />
      {Array.from({ length: 11 }, (_, i) => {
        const k = i / 10;
        return <line key={i} x1={W * k} y1={H} x2={backL + (backR - backL) * k} y2={backB} stroke="#24160D" strokeWidth={1.2} opacity={0.6} />;
      })}
      {/* alfombra */}
      <polygon points={`${vx - 70},${H} ${vx + 70},${H} ${vx + 28},${backB} ${vx - 28},${backB}`} fill="#7A2E2A" />
      <polygon points={`${vx - 58},${H} ${vx + 58},${H} ${vx + 23},${backB + 2} ${vx - 23},${backB + 2}`} fill="none" stroke="#C9A25A" strokeWidth={2} opacity={0.8} />
      {/* pared del fondo con ventana y estantes */}
      <rect x={backL} y={backT} width={backR - backL} height={backB - backT} fill="#3B2416" />
      <path d={`M${vx - 26},${backB - 40} V${backT + 52} a26,26 0 0 1 52,0 V${backB - 40} Z`} fill="url(#li-win)" />
      <path d={`M${vx},${backT + 26} V${backB - 40} M${vx - 26},${backT + 100} H${vx + 26}`} stroke="#3B2416" strokeWidth={3} />
      <rect x={vx - 34} y={backB - 42} width={68} height={6} fill="#2A1A10" />
      {art.back.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.fill} opacity={0.85} />
      ))}
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row}>
          <rect x={backL + 2} y={backT + 26 + row * 42} width={vx - 34 - backL} height={3} fill="#2A1A10" />
          <rect x={vx + 32} y={backT + 26 + row * 42} width={backR - vx - 34} height={3} fill="#2A1A10" />
        </g>
      ))}
      {/* paredes laterales: armazón, libros y tablas */}
      <polygon points={`0,-40 ${backL},${backT} ${backL},${backB} 0,${H + 10}`} fill="#3A2416" />
      <polygon points={`${W},-40 ${backR},${backT} ${backR},${backB} ${W},${H + 10}`} fill="#3A2416" />
      {art.books.map((b, i) => (
        <polygon key={i} points={b.pts} fill={b.fill} opacity={b.o} stroke="rgba(0,0,0,.25)" strokeWidth={0.4} />
      ))}
      {art.shelves.map((pts, i) => (
        <polygon key={i} points={pts} fill="#24160D" />
      ))}
      {/* escalera apoyada en el estante derecho */}
      <g stroke="#6E4A2C" strokeWidth={4} strokeLinecap="round">
        <line x1={318} y1={470} x2={292} y2={150} />
        <line x1={348} y1={482} x2={318} y2={140} />
        {Array.from({ length: 8 }, (_, i) => {
          const k = (i + 1) / 9;
          return <line key={i} x1={318 - 26 * k} y1={470 - 320 * k} x2={348 - 30 * k} y2={482 - 342 * k} strokeWidth={3} />;
        })}
      </g>
      {/* lámparas colgantes */}
      {[
        [150, 70, 1],
        [250, 70, 1],
        [vx, 150, 0.6],
      ].map(([x, y, s], i) => (
        <g key={i}>
          <line x1={x} y1={0} x2={x} y2={y} stroke="#1A100A" strokeWidth={1.5 * s} />
          <circle cx={x} cy={y + 10 * s} r={60 * s} fill="url(#li-lamp)" />
          <path d={`M${x - 12 * s},${y + 12 * s} L${x - 6 * s},${y} H${x + 6 * s} L${x + 12 * s},${y + 12 * s} Z`} fill="#C9A25A" />
          <circle cx={x} cy={y + 13 * s} r={4 * s} fill="#FFF1C2" />
        </g>
      ))}
      {/* luz cálida de la sala */}
      <rect width={W} height={H} fill="url(#li-light)" />
    </svg>
  );
}
