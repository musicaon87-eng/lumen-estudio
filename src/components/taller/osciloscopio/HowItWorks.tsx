"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { STAGES } from "@/lib/data/taller/osciloscopio";
import { useAnimTime } from "./Screen";

const Y = "#F4D35E";

/** Mini dibujo de cómo va la señal en cada etapa (viewBox 100 × 40). */
function StageIcon({ i, on }: { i: number; on: boolean }) {
  const s = (amp: number, x0 = 6, w = 88) => {
    let d = "";
    for (let k = 0; k <= 40; k++) d += `${k ? "L" : "M"}${(x0 + (k / 40) * w).toFixed(1)} ${(20 - Math.sin((k / 40) * 4 * Math.PI) * amp).toFixed(1)}`;
    return d;
  };
  const stroke = on ? Y : "#9AA6A2";
  switch (i) {
    case 0:
      return (
        <g>
          <path d="M8 22 h40" stroke="#6B7076" strokeWidth={5} strokeLinecap="round" />
          <path d="M48 22 l18 0" stroke="#AEB6BC" strokeWidth={2} />
          <path d="M66 22 q6 -8 12 0" stroke="#AEB6BC" strokeWidth={2} fill="none" />
          <path d="M20 26 q-4 8 -10 8" stroke="#2B2826" strokeWidth={1.5} fill="none" />
          <rect x={4} y={31} width={8} height={5} rx={1} fill="#2B2826" />
        </g>
      );
    case 1:
      return (
        <g>
          <path d={s(4, 4, 38)} stroke="#9AA6A2" strokeWidth={1.5} fill="none" />
          <path d="M44 12 l12 8 l-12 8 z" fill="none" stroke={stroke} strokeWidth={1.5} />
          <path d={s(13, 58, 38)} stroke={stroke} strokeWidth={1.8} fill="none" />
        </g>
      );
    case 2:
      return (
        <g>
          <path d={s(12)} stroke="#55615D" strokeWidth={1} fill="none" />
          {Array.from({ length: 23 }, (_, k) => {
            const x = 6 + (k / 22) * 88;
            const y = 20 - Math.sin(((x - 6) / 88) * 4 * Math.PI) * 12;
            return <circle key={k} cx={x} cy={y} r={1.6} fill={stroke} />;
          })}
        </g>
      );
    case 3:
      return (
        <g>
          {Array.from({ length: 12 }, (_, k) => {
            const h = Math.abs(Math.sin((k / 12) * 2 * Math.PI)) * 22 + 4;
            return <rect key={k} x={8 + k * 7.2} y={34 - h} width={5} height={h} rx={1} fill={stroke} opacity={0.85} />;
          })}
          <rect x={4} y={4} width={92} height={32} rx={3} fill="none" stroke="#6B7076" />
        </g>
      );
    case 4:
      return (
        <g>
          <path d={s(12)} stroke={stroke} strokeWidth={1.6} fill="none" />
          <line x1={4} y1={14} x2={96} y2={14} stroke="#F08A5D" strokeDasharray="3 3" />
          <circle cx={6 + 88 * (0.0 + 0.5 * 0.0) + 2.5} cy={14} r={2.8} fill="#F08A5D" />
        </g>
      );
    case 5:
      return (
        <g>
          <line x1={6} y1={30} x2={94} y2={30} stroke="#6B7076" />
          {Array.from({ length: 11 }, (_, k) => <line key={k} x1={6 + k * 8.8} y1={27} x2={6 + k * 8.8} y2={33} stroke="#6B7076" />)}
          <path d="M6 24 L94 6" stroke={stroke} strokeWidth={1.8} />
        </g>
      );
    default:
      return (
        <g>
          <rect x={4} y={3} width={92} height={34} rx={3} fill="#0E1715" />
          <path d={s(11)} stroke={Y} strokeWidth={1.8} fill="none" />
        </g>
      );
  }
}

/** Diagrama de bloques con la señal que avanza de etapa en etapa. */
export function BlockFlow() {
  const [active, setActive] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const iv = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 2600);
    return () => clearInterval(iv);
  }, [play]);
  const st = STAGES[active];
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Por dentro de un osciloscopio digital</p>
        <button onClick={() => setPlay((p) => !p)} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm" aria-label={play ? "Pausar recorrido" : "Reproducir recorrido"}>
          {play ? <Pause size={14} /> : <Play size={14} />} {play ? "Pausar" : "Recorrer"}
        </button>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {STAGES.map((s, i) => (
          <li key={s.id} className="relative min-w-0">
            <button
              onClick={() => {
                setActive(i);
                setPlay(false);
              }}
              aria-pressed={active === i}
              className={clsx("flex h-full w-full flex-col items-center gap-1.5 rounded-2xl border p-2 text-center transition", active === i ? "border-accent bg-accent-soft shadow-soft" : "border-line bg-surface hover:border-accent/50")}
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-parchment/10 text-xs font-bold">{i + 1}</span>
              <svg viewBox="0 0 100 40" className="h-10 w-full" aria-hidden>
                <StageIcon i={i} on={active === i} />
              </svg>
              <span className={clsx("text-[0.72rem] leading-tight", active === i ? "font-semibold text-accent-deep" : "text-parchment-dim")}>{s.name}</span>
            </button>
            {i < STAGES.length - 1 && <ChevronRight size={14} className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-parchment-faint lg:block" />}
          </li>
        ))}
      </ol>
      {/* la señal viajando */}
      <div className="relative mt-3 h-2 rounded-full bg-parchment/10">
        <motion.div className="absolute top-0 h-2 rounded-full bg-accent" animate={{ width: `${((active + 1) / STAGES.length) * 100}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
        <motion.span
          className="absolute -top-1 h-4 w-4 rounded-full border-2 border-surface bg-[#F4D35E] shadow"
          animate={{ left: `calc(${((active + 0.5) / STAGES.length) * 100}% - 8px)` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={st.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mx-auto mt-4 max-w-xl rounded-2xl border border-accent/30 bg-accent-soft/60 p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-deep">
            Etapa {active + 1} de {STAGES.length}
          </p>
          <p className="mt-1 font-serif text-xl">{st.name}</p>
          <p className="mt-1.5 leading-relaxed">{st.what}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Tubo de rayos catódicos visto de lado, con la pantalla de frente al lado. */
export function CrtDiagram() {
  const { ref, t } = useAnimTime(true);
  const f = 0.5; // ciclos de la señal por segundo (lento para verlo)
  const sweep = 2.2; // segundos que tarda el haz en cruzar la pantalla
  const ph = (t % sweep) / sweep; // posición horizontal 0–1
  const sig = Math.sin(2 * Math.PI * f * t * 2);
  const ramp = ph * 2 - 1; // −1 a 1
  // vista lateral: el haz se desvía en vertical
  const spotY = 86 - sig * 46;
  // vista de frente: el punto dibuja la onda
  const fx = 316 + (ph * 92);
  const fy = 86 - sig * 34;
  // Lo que el haz ya dibujó en este barrido (el fósforo sigue brillando)
  const trail: string[] = [];
  const n = Math.max(2, Math.round(ph * 90));
  for (let k = 0; k <= n; k++) {
    const p = (ph * k) / n;
    const tt = t - (ph - p) * sweep;
    trail.push(`${k ? "L" : "M"}${(316 + p * 92).toFixed(1)} ${(86 - Math.sin(2 * Math.PI * f * tt * 2) * 34).toFixed(1)}`);
  }
  return (
    <div className="card p-4 sm:p-5" ref={ref}>
      <p className="font-semibold">El osciloscopio analógico: un haz de electrones que dibuja</p>
      <svg viewBox="0 0 420 175" className="mt-3 h-auto w-full" role="img" aria-label="Tubo de rayos catódicos con placas de desviación">
        {/* tubo de vidrio */}
        <path d="M14 70 H120 L270 22 V150 L120 102 H14 Z" fill="rgb(var(--sky) / 0.08)" stroke="rgb(var(--text) / 0.35)" strokeWidth={1.4} />
        {/* cañón de electrones */}
        <rect x={18} y={77} width={40} height={18} rx={3} fill="#6B7076" />
        <rect x={58} y={80} width={10} height={12} rx={1} fill="#8E949C" />
        <text x={38} y={70} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">cañón</text>
        {/* placas Y */}
        <rect x={84} y={66} width={30} height={4} fill="#B08D57" />
        <rect x={84} y={102} width={30} height={4} fill="#B08D57" />
        <text x={99} y={60} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">placas Y (señal)</text>
        <text x={78} y={70} textAnchor="end" fontSize={10} fontWeight={700} fill={sig > 0 ? "#3F7F5F" : "#B5473A"}>{sig > 0 ? "+" : "−"}</text>
        <text x={78} y={108} textAnchor="end" fontSize={10} fontWeight={700} fill={sig > 0 ? "#B5473A" : "#3F7F5F"}>{sig > 0 ? "−" : "+"}</text>
        {/* placas X (vistas de canto) */}
        <rect x={132} y={74} width={22} height={4} fill="#7B9BB0" transform="rotate(0)" />
        <rect x={132} y={95} width={22} height={4} fill="#7B9BB0" />
        <text x={143} y={118} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">placas X (tiempo)</text>
        {/* haz */}
        <path d={`M68 86 L100 86 Q 150 86 268 ${spotY}`} stroke="#7CF29C" strokeWidth={1.6} fill="none" opacity={0.9} />
        <circle cx={268} cy={spotY} r={3.5} fill="#7CF29C" />
        <text x={200} y={164} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">pantalla de fósforo</text>
        {/* vista de frente */}
        <rect x={310} y={40} width={104} height={92} rx={10} fill="#132018" stroke="#5B5446" strokeWidth={2} />
        {[1, 2, 3].map((k) => <line key={k} x1={310 + k * 26} y1={40} x2={310 + k * 26} y2={132} stroke="#25382D" strokeWidth={0.6} />)}
        {[1, 2, 3].map((k) => <line key={`h${k}`} x1={310} y1={40 + k * 23} x2={414} y2={40 + k * 23} stroke="#25382D" strokeWidth={0.6} />)}
        <path d={trail.join(" ")} stroke="#7CF29C" strokeWidth={2} fill="none" opacity={0.8} />
        <circle cx={fx} cy={fy} r={3} fill="#D8FFE2" />
        <text x={362} y={30} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">de frente</text>
        <text x={362} y={150} textAnchor="middle" fontSize={8.5} fill="rgb(var(--text-dim))">X: rampa {ramp > 0 ? "→" : "→"} · Y: señal</text>
      </svg>
      <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed">
        El cañón lanza electrones. Las <b>placas Y</b> reciben la señal: si es positiva, empujan el haz hacia arriba. Las <b>placas X</b> reciben una rampa que lo barre de izquierda a derecha y lo regresa. El fósforo brilla donde golpea el haz y así queda
        dibujada la onda.
      </p>
    </div>
  );
}
