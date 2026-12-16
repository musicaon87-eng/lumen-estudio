"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Gauge, Wrench, X } from "lucide-react";
import { useState } from "react";
import { OSC_TYPES, type OscTypeId } from "@/lib/data/taller/osciloscopio";

const Y = "#F4D35E";
const C = "#5CC8E8";
const BODY = "#C9CCD1";
const BODY_D = "#8E949C";
const SCR = "#0E1715";

/** Seno como trazo SVG dentro de un rectángulo. */
const sinePath = (x: number, y: number, w: number, h: number, cycles = 2, phase = 0) => {
  let d = "";
  for (let i = 0; i <= 60; i++) {
    const px = x + (i / 60) * w;
    const py = y + h / 2 - (Math.sin((i / 60) * cycles * 2 * Math.PI + phase) * h) / 2.6;
    d += `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
  }
  return d;
};

const Knob = ({ x, y, r = 6 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y + 1} r={r} fill="#000" opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill="#4A4F55" />
    <line x1={x} y1={y} x2={x} y2={y - r + 1.5} stroke="#E6E6E6" strokeWidth={1.2} />
  </g>
);

/** Ilustración simple de cada tipo de osciloscopio (viewBox 200 × 110). */
export function OscIllustration({ id }: { id: OscTypeId }) {
  switch (id) {
    case "crt":
      return (
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden>
          <rect x={18} y={14} width={164} height={86} rx={8} fill="#B7AE9C" />
          <rect x={18} y={14} width={164} height={86} rx={8} fill="none" stroke="#8C836F" />
          <rect x={28} y={24} width={86} height={66} rx={14} fill="#1A2B22" stroke="#5B5446" strokeWidth={3} />
          <path d={sinePath(34, 32, 74, 50, 2)} stroke="#7CF29C" strokeWidth={2} fill="none" opacity={0.95} />
          <path d={sinePath(34, 32, 74, 50, 2)} stroke="#7CF29C" strokeWidth={6} fill="none" opacity={0.18} />
          {[0, 1, 2].map((r) => [0, 1].map((c) => <Knob key={`${r}${c}`} x={134 + c * 24} y={34 + r * 22} r={7} />))}
          <rect x={30} y={100} width={18} height={6} rx={2} fill="#5B5446" />
          <rect x={152} y={100} width={18} height={6} rx={2} fill="#5B5446" />
        </svg>
      );
    case "dso":
    case "dpo":
    case "mso":
      return (
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden>
          <rect x={12} y={16} width={176} height={82} rx={7} fill={BODY} />
          <rect x={12} y={16} width={176} height={82} rx={7} fill="none" stroke={BODY_D} />
          <rect x={20} y={23} width={104} height={66} rx={3} fill={SCR} />
          {Array.from({ length: 9 }, (_, i) => <line key={i} x1={20 + (i + 1) * 10.4} y1={23} x2={20 + (i + 1) * 10.4} y2={89} stroke="#1F3530" strokeWidth={0.6} />)}
          {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1={20} y1={23 + (i + 1) * 8.25} x2={124} y2={23 + (i + 1) * 8.25} stroke="#1F3530" strokeWidth={0.6} />)}
          {id === "dso" && (
            <>
              <path d={sinePath(22, 28, 100, 30, 2)} stroke={Y} strokeWidth={1.6} fill="none" />
              <path d={`M22 76 h14 v-12 h14 v12 h14 v-12 h14 v12 h14 v-12 h14 v12 h12`} stroke={C} strokeWidth={1.6} fill="none" />
            </>
          )}
          {id === "dpo" &&
            [0, 0.18, -0.15, 0.32, -0.3].map((ph, k) => (
              <path key={k} d={sinePath(22, 32, 100, 44, 2, ph)} stroke={["#F4D35E", "#F7A24B", "#F7A24B", "#E8604C", "#8E5BD9"][k]} strokeWidth={k ? 1.2 : 2.2} fill="none" opacity={k ? 0.55 : 1} />
            ))}
          {id === "mso" && (
            <>
              <path d={sinePath(22, 25, 100, 26, 2)} stroke={Y} strokeWidth={1.5} fill="none" />
              {[0, 1, 2, 3].map((r) => {
                // cada línea digital: unos y ceros con distinto ritmo
                const bits = Array.from({ length: 10 }, (_, k) => (Math.floor(k / (r + 1)) + r) % 2);
                let d = `M22 ${62 + r * 8 - bits[0] * 5}`;
                bits.forEach((b, k) => {
                  const y = 62 + r * 8 - b * 5;
                  d += ` V${y} h10`;
                  void k;
                });
                return <path key={r} d={d} stroke="#7CE3A1" strokeWidth={1} fill="none" />;
              })}
            </>
          )}
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Knob key={`${r}${c}`} x={140 + c * 16} y={34 + r * 18} r={5} />))}
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={138 + k * 13} cy={90} r={3.2} fill="#5D6268" stroke="#BFC3C8" />)}
        </svg>
      );
    case "mano":
      return (
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden>
          <rect x={66} y={4} width={68} height={102} rx={12} fill="#E3A447" />
          <rect x={72} y={10} width={56} height={90} rx={8} fill="#3A3F44" />
          <rect x={77} y={16} width={46} height={36} rx={2} fill={SCR} />
          <path d={sinePath(79, 20, 42, 28, 2)} stroke={Y} strokeWidth={1.5} fill="none" />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={79 + c * 15} y={58 + r * 12} width={11} height={8} rx={2} fill="#6B7076" />))}
          <circle cx={84} cy={102} r={3} fill="#C33" />
          <circle cx={116} cy={102} r={3} fill="#222" />
        </svg>
      );
    case "usb":
      return (
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden>
          <rect x={86} y={18} width={100} height={64} rx={4} fill="#3A3F44" />
          <rect x={91} y={23} width={90} height={54} rx={2} fill={SCR} />
          <path d={sinePath(93, 28, 86, 44, 2)} stroke={Y} strokeWidth={1.6} fill="none" />
          <path d="M78 86 h116 l-8 8 h-100 z" fill="#8E949C" />
          <rect x={10} y={52} width={46} height={30} rx={5} fill="#2F6F8F" />
          {[0, 1].map((k) => <circle key={k} cx={22 + k * 22} cy={88} r={4} fill="#5D6268" stroke="#BFC3C8" />)}
          <path d="M56 66 C 70 66, 70 86, 86 86" stroke="#555" strokeWidth={2} fill="none" />
          <text x={33} y={71} textAnchor="middle" fontSize={9} fill="#fff" fontWeight={700}>USB</text>
        </svg>
      );
    case "muestreo":
      return (
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden>
          <rect x={10} y={12} width={180} height={88} rx={6} fill={BODY} stroke={BODY_D} />
          <rect x={18} y={20} width={110} height={72} rx={3} fill={SCR} />
          {/* diagrama de ojo */}
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const up = k % 2 === 0;
            return (
              <path key={k} d={`M22 ${up ? 36 : 76} C 45 ${up ? 36 : 76}, 50 ${up ? 76 : 36}, 73 ${up ? 76 : 36} S 101 ${up ? 36 : 76}, 124 ${up ? 36 : 76}`} stroke={C} strokeWidth={1} fill="none" opacity={0.7} />
            );
          })}
          <path d="M22 36 H124 M22 76 H124" stroke={C} strokeWidth={1} opacity={0.7} />
          <text x={160} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill="#3A3F44">80 GHz</text>
          {[0, 1].map((k) => <circle key={k} cx={148 + k * 24} cy={74} r={6} fill="#B08D57" stroke="#7A5F35" />)}
        </svg>
      );
  }
}

export function OscTypes() {
  const [sel, setSel] = useState<OscTypeId>("dso");
  const t = OSC_TYPES.find((x) => x.id === sel)!;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {OSC_TYPES.map((o) => (
          <button
            key={o.id}
            onClick={() => setSel(o.id)}
            aria-pressed={sel === o.id}
            className={clsx("card flex flex-col items-center gap-1 p-2 text-center transition", sel === o.id ? "border-accent ring-2 ring-accent/30" : "hover:border-accent/50")}
          >
            <span className="block aspect-[200/110] w-full">
              <OscIllustration id={o.id} />
            </span>
            <span className={clsx("text-xs leading-tight", sel === o.id ? "font-semibold text-accent-deep" : "text-parchment-dim")}>{o.short}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="card overflow-hidden">
          <div className="grid gap-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
            <div className="flex items-center bg-surface-2 p-4">
              <OscIllustration id={t.id} />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              <h3 className="font-serif text-xl">{t.name}</h3>
              <p className="leading-relaxed">{t.how}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <ul className="space-y-1.5 text-sm">
                  {t.pros.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-deep" /> {p}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5 text-sm">
                  {t.cons.map((p) => (
                    <li key={p} className="flex gap-2">
                      <X size={16} className="mt-0.5 shrink-0 text-terra-deep" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-2 text-sm sm:grid-cols-2">
                <p className="flex gap-2 rounded-xl bg-accent-soft/70 p-2.5">
                  <Wrench size={16} className="mt-0.5 shrink-0 text-accent-deep" /> <span><b>Uso típico:</b> {t.use}</span>
                </p>
                <p className="flex gap-2 rounded-xl bg-sky-soft/80 p-2.5">
                  <Gauge size={16} className="mt-0.5 shrink-0 text-sky-deep" /> <span><b>Ancho de banda y precio:</b> {t.range}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
