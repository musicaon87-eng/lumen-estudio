"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb, MousePointerClick } from "lucide-react";
import { useState, type ReactNode } from "react";
import { CONTROLS } from "@/lib/data/taller/osciloscopio";

type Spot = { k: "r"; x: number; y: number; w: number; h: number } | { k: "c"; x: number; y: number; r: number };

/** Zonas tocables de cada control en el dibujo (viewBox 560 × 340). */
const SPOTS: Record<string, Spot[]> = {
  screen: [{ k: "r", x: 28, y: 38, w: 254, h: 204 }],
  ch: [
    { k: "r", x: 298, y: 116, w: 32, h: 20 },
    { k: "r", x: 340, y: 116, w: 32, h: 20 },
  ],
  vdiv: [
    { k: "c", x: 314, y: 162, r: 19 },
    { k: "c", x: 356, y: 162, r: 19 },
  ],
  vpos: [
    { k: "c", x: 314, y: 198, r: 10 },
    { k: "c", x: 356, y: 198, r: 10 },
  ],
  coupling: [{ k: "r", x: 296, y: 211, w: 80, h: 16 }],
  tdiv: [{ k: "c", x: 420, y: 162, r: 21 }],
  hpos: [{ k: "c", x: 420, y: 200, r: 10 }],
  level: [{ k: "c", x: 492, y: 162, r: 17 }],
  mode: [
    { k: "r", x: 470, y: 116, w: 46, h: 20 },
    { k: "r", x: 470, y: 192, w: 46, h: 20 },
  ],
  autoset: [{ k: "r", x: 298, y: 40, w: 64, h: 24 }],
  run: [{ k: "r", x: 370, y: 40, w: 68, h: 24 }],
  measure: [{ k: "r", x: 298, y: 72, w: 64, h: 24 }],
  cursors: [{ k: "r", x: 370, y: 72, w: 68, h: 24 }],
  bnc: [
    { k: "c", x: 314, y: 240, r: 11 },
    { k: "c", x: 356, y: 240, r: 11 },
    { k: "c", x: 420, y: 240, r: 11 },
  ],
  comp: [{ k: "r", x: 478, y: 230, w: 28, h: 20 }],
  probe: [{ k: "r", x: 470, y: 296, w: 70, h: 24 }],
  clip: [{ k: "r", x: 330, y: 312, w: 50, h: 24 }],
  x10: [{ k: "r", x: 392, y: 290, w: 30, h: 20 }],
};

const Knob = ({ x, y, r, label }: { x: number; y: number; r: number; label?: string }) => (
  <g>
    <circle cx={x} cy={y + 1.5} r={r} fill="#000" opacity={0.25} />
    <circle cx={x} cy={y} r={r} fill="#3D4247" />
    <circle cx={x} cy={y} r={r - 3} fill="#4C5258" />
    <line x1={x} y1={y} x2={x + (r - 4) * 0.6} y2={y - (r - 4) * 0.8} stroke="#EDEDED" strokeWidth={1.6} strokeLinecap="round" />
    {label && (
      <text x={x} y={y - r - 4} textAnchor="middle" fontSize={7.5} fill="#2C2F33" fontWeight={700}>
        {label}
      </text>
    )}
  </g>
);
const Key = ({ x, y, w, h, t, c = "#5A6066", fg = "#FFF" }: { x: number; y: number; w: number; h: number; t: string; c?: string; fg?: string }) => (
  <g>
    <rect x={x} y={y + 1.5} width={w} height={h} rx={4} fill="#000" opacity={0.2} />
    <rect x={x} y={y} width={w} height={h} rx={4} fill={c} />
    <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fontSize={7.5} fontWeight={700} fill={fg}>
      {t}
    </text>
  </g>
);
const Bnc = ({ x, y, label }: { x: number; y: number; label: string }) => (
  <g>
    <circle cx={x} cy={y} r={9} fill="#B9BEC4" stroke="#7E848B" />
    <circle cx={x} cy={y} r={4} fill="#2B2E31" />
    <circle cx={x} cy={y} r={1.4} fill="#D6B25E" />
    <text x={x} y={y + 19} textAnchor="middle" fontSize={7} fill="#2C2F33" fontWeight={700}>
      {label}
    </text>
  </g>
);

function Panel({ sel, onPick }: { sel: string; onPick: (id: string) => void }) {
  let sine = "";
  for (let i = 0; i <= 80; i++) sine += `${i ? "L" : "M"}${(30 + (i / 80) * 250).toFixed(1)} ${(110 - Math.sin((i / 80) * 4 * Math.PI) * 38).toFixed(1)}`;
  let sq = "M30 200";
  for (let k = 0; k < 5; k++) sq += ` h25 V${k % 2 ? 200 : 178} h25 V${k % 2 ? 178 : 200}`;
  const ring = (s: Spot, i: number): ReactNode =>
    s.k === "r" ? (
      <motion.rect key={i} x={s.x - 3} y={s.y - 3} width={s.w + 6} height={s.h + 6} rx={7} fill="none" stroke="#F08A5D" strokeWidth={2.6} initial={{ opacity: 0 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.4, repeat: Infinity }} />
    ) : (
      <motion.circle key={i} cx={s.x} cy={s.y} r={s.r + 4} fill="none" stroke="#F08A5D" strokeWidth={2.6} initial={{ opacity: 0 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.4, repeat: Infinity }} />
    );
  return (
    <svg viewBox="0 0 560 340" className="h-auto w-full select-none" role="img" aria-label="Panel frontal de un osciloscopio">
      {/* carcasa */}
      <rect x={8} y={12} width={544} height={260} rx={18} fill="#B4B9BF" />
      <rect x={14} y={18} width={532} height={248} rx={14} fill="#DADDE1" />
      <text x={30} y={32} fontSize={8} fill="#5A6066" fontWeight={700} letterSpacing={1}>
        OSCILOSCOPIO DIGITAL · 2 CANALES · 100 MHz
      </text>
      {/* pantalla */}
      <rect x={24} y={36} width={262} height={210} rx={6} fill="#2B2E31" />
      <rect x={30} y={42} width={250} height={198} rx={3} fill="#0E1715" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={30 + (i + 1) * 25} y1={42} x2={30 + (i + 1) * 25} y2={240} stroke="#1F3530" strokeWidth={0.8} />)}
      {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={30} y1={42 + (i + 1) * 24.75} x2={280} y2={42 + (i + 1) * 24.75} stroke="#1F3530" strokeWidth={0.8} />)}
      <path d={sine} stroke="#F4D35E" strokeWidth={2} fill="none" />
      <path d={sq} stroke="#5CC8E8" strokeWidth={1.8} fill="none" />
      <text x={34} y={236} fontSize={7.5} fill="#F4D35E" fontFamily="monospace">CH1 1V/div</text>
      <text x={94} y={236} fontSize={7.5} fill="#5CC8E8" fontFamily="monospace">CH2 2V/div</text>
      <text x={276} y={236} fontSize={7.5} fill="#E6E6E6" fontFamily="monospace" textAnchor="end">500µs/div</text>
      {/* funciones */}
      <Key x={298} y={40} w={64} h={24} t="AUTOSET" c="#3F7F5F" />
      <Key x={370} y={40} w={68} h={24} t="RUN/STOP" c="#B5473A" />
      <Key x={298} y={72} w={64} h={24} t="MEASURE" />
      <Key x={370} y={72} w={68} h={24} t="CURSORS" />
      {/* vertical */}
      <text x={336} y={110} textAnchor="middle" fontSize={8} fontWeight={700} fill="#2C2F33">VERTICAL</text>
      <Key x={298} y={116} w={32} h={20} t="CH1" c="#F4D35E" fg="#2B2E31" />
      <Key x={340} y={116} w={32} h={20} t="CH2" c="#5CC8E8" fg="#2B2E31" />
      <Knob x={314} y={162} r={16} />
      <Knob x={356} y={162} r={16} />
      <text x={335} y={186} textAnchor="middle" fontSize={6.5} fill="#2C2F33">VOLTS/DIV</text>
      <Knob x={314} y={198} r={7} />
      <Knob x={356} y={198} r={7} />
      <text x={335} y={201} textAnchor="middle" fontSize={6} fill="#2C2F33">POS</text>
      {["AC", "DC", "GND"].map((t, i) => (
        <Key key={t} x={297 + i * 27} y={212} w={24} h={14} t={t} c="#7E848B" />
      ))}
      {/* horizontal */}
      <text x={420} y={110} textAnchor="middle" fontSize={8} fontWeight={700} fill="#2C2F33">HORIZONTAL</text>
      <Knob x={420} y={162} r={18} />
      <text x={420} y={190} textAnchor="middle" fontSize={6.5} fill="#2C2F33">TIME/DIV</text>
      <Knob x={420} y={204} r={7} />
      <text x={438} y={207} fontSize={6} fill="#2C2F33">POS</text>
      {/* disparo */}
      <text x={493} y={110} textAnchor="middle" fontSize={8} fontWeight={700} fill="#2C2F33">TRIGGER</text>
      <Key x={470} y={116} w={46} h={20} t="MODE" />
      <Knob x={492} y={162} r={14} />
      <text x={492} y={186} textAnchor="middle" fontSize={6.5} fill="#2C2F33">LEVEL</text>
      <Key x={470} y={192} w={46} h={20} t="SRC/↑↓" />
      {/* entradas */}
      <Bnc x={314} y={240} label="CH1" />
      <Bnc x={356} y={240} label="CH2" />
      <Bnc x={420} y={240} label="EXT TRIG" />
      <rect x={482} y={233} width={8} height={12} fill="#C9A443" />
      <rect x={494} y={233} width={8} height={12} fill="#5A6066" />
      <text x={492} y={258} textAnchor="middle" fontSize={6.5} fill="#2C2F33" fontWeight={700}>COMP</text>
      {/* sonda */}
      <path d="M314 249 C 314 290, 360 300, 392 300" stroke="#2B2E31" strokeWidth={4} fill="none" />
      <rect x={392} y={292} width={78} height={16} rx={7} fill="#3D4247" />
      <rect x={398} y={294} width={18} height={12} rx={3} fill="#7E848B" />
      <text x={407} y={303} textAnchor="middle" fontSize={6.5} fill="#FFF" fontWeight={700}>×10</text>
      <path d="M470 300 L520 300" stroke="#AEB6BC" strokeWidth={3} />
      <path d="M520 300 q10 -10 18 0 q-4 6 -10 4" stroke="#AEB6BC" strokeWidth={2} fill="none" />
      <path d="M402 308 C 392 322, 380 324, 372 324" stroke="#2B2E31" strokeWidth={1.6} fill="none" />
      <path d="M336 318 l36 0 l-4 6 l-32 6 z" fill="#2B2E31" />
      <text x={438} y={330} textAnchor="middle" fontSize={7} fill="rgb(var(--text-dim))">sonda (punta, selector ×1/×10 y caimán de tierra)</text>

      {/* resaltado y zonas tocables */}
      {(SPOTS[sel] ?? []).map(ring)}
      {Object.entries(SPOTS).flatMap(([id, ss]) =>
        ss.map((s, i) =>
          s.k === "r" ? (
            <rect key={`${id}${i}`} x={s.x} y={s.y} width={s.w} height={s.h} fill="transparent" className="cursor-pointer" onClick={() => onPick(id)} />
          ) : (
            <circle key={`${id}${i}`} cx={s.x} cy={s.y} r={s.r} fill="transparent" className="cursor-pointer" onClick={() => onPick(id)} />
          ),
        ),
      )}
    </svg>
  );
}

export function FrontPanel() {
  const [sel, setSel] = useState("screen");
  const c = CONTROLS.find((x) => x.id === sel)!;
  const groups = Array.from(new Set(CONTROLS.map((x) => x.group)));
  return (
    <div className="card overflow-hidden">
      <div className="bg-surface-2 p-3 sm:p-4">
        {/* En el celular el panel se ve más grande y se desliza de lado */}
        <div className="no-scrollbar -mx-3 overflow-x-auto px-3 sm:mx-0 sm:px-0">
          <div className="min-w-[560px] sm:min-w-0">
            <Panel sel={sel} onPick={setSel} />
          </div>
        </div>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-parchment-dim">
          <MousePointerClick size={14} /> Toca una parte del osciloscopio (desliza para ver todo) o elige abajo
        </p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="mx-auto max-w-xl p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-deep">{c.group}</p>
          <p className="mt-0.5 font-serif text-xl">{c.name}</p>
          <p className="mt-1.5 leading-relaxed">{c.what}</p>
          {c.tip && (
            <p className="mx-auto mt-3 flex max-w-md items-start gap-2 rounded-xl bg-accent-soft/70 p-2.5 text-left text-sm">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-accent-deep" /> {c.tip}
            </p>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="space-y-2 border-t border-line p-4">
        {groups.map((g) => (
          <div key={g} className="flex flex-wrap items-center gap-1.5">
            <span className="w-24 shrink-0 text-xs font-semibold text-parchment-dim">{g}</span>
            {CONTROLS.filter((x) => x.group === g).map((x) => (
              <button key={x.id} onClick={() => setSel(x.id)} aria-pressed={sel === x.id} className={clsx("rounded-full border px-2.5 py-1 text-xs transition", sel === x.id ? "border-accent bg-accent text-on-accent" : "border-line text-parchment-dim hover:text-parchment")}>
                {x.name}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
