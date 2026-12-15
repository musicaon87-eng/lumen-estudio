"use client";

import clsx from "clsx";
import { AlertTriangle, Cpu, Eye, Power } from "lucide-react";
import { useState } from "react";
import { POT_MAX, VF, mA, solve, type CircuitId, type CircuitResult, type CircuitState } from "@/lib/taller/circuit";
import { bandsFor, byName, formatOhms } from "@/lib/taller/codes";
import { SymbolShape } from "./Symbols";

const LEAD = "#b9bcc0";
const WIRE = "rgb(var(--text))";

/* --------------------------------------------------------------- utilidades */
function Flow({ d, I, id }: { d: string; I: number; id: string }) {
  if (I <= 0) return null;
  const dur = Math.max(0.8, Math.min(14, 0.08 / I));
  const n = 9;
  return (
    <g>
      <path id={id} d={d} fill="none" stroke="none" />
      {Array.from({ length: n }, (_, k) => (
        <circle key={`${id}-${dur}-${k}`} r={2.6} fill="#f2c14e" stroke="#a07a10" strokeWidth={0.6}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${-(k * dur) / n}s`}>
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  );
}

const glow = (I: number) => Math.max(0, Math.min(1, I / 0.02));

/** Fondo que «corta» el cable bajo un símbolo esquemático. */
function Sym({ id, x, y, rot = 0, on, label, value, hl }: { id: Parameters<typeof SymbolShape>[0]["id"]; x: number; y: number; rot?: number; on?: boolean; label?: string; value?: string; hl?: boolean }) {
  const vertical = rot % 180 !== 0;
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect x={-22} y={-15} width={44} height={30} fill="rgb(var(--surface))" />
        {hl && <rect x={-34} y={-26} width={68} height={52} rx={10} fill="rgb(var(--accent) / 0.18)" stroke="rgb(var(--accent-deep))" strokeWidth={1.5} />}
        <SymbolShape id={id} on={on} />
      </g>
      {label && (
        <text x={vertical ? x + (id === "led" ? 32 : 26) : x} y={vertical ? y - 4 : y - 22} textAnchor={vertical ? "start" : "middle"} fontSize={10} fontWeight={700} fill="rgb(var(--text))">
          {label}
        </text>
      )}
      {value && (
        <text x={vertical ? x + (id === "led" ? 32 : 26) : x} y={vertical ? y + 9 : y + 28} textAnchor={vertical ? "start" : "middle"} fontSize={9} fill="rgb(var(--text-dim))">
          {value}
        </text>
      )}
    </g>
  );
}

/* ------------------------------------------------------------ vista esquema */
export function Schematic({ id, s, r, hl, onPick }: { id: CircuitId; s: CircuitState; r: CircuitResult; hl?: string | null; onPick?: (part: string) => void }) {
  const loop = "M50 110 V40 H310 V180 H50 Z";
  const pick = (p: string) => () => onPick?.(p);
  return (
    <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Diagrama esquemático">
      <path d={id === "dos-led" && s.parallel ? "M50 40 H310 V180 H50 Z M250 40 V180" : loop} fill="none" stroke={WIRE} strokeWidth={2} />
      {id === "dos-led" && s.parallel && (
        <>
          <circle cx={250} cy={40} r={3.5} fill={WIRE} />
          <circle cx={250} cy={180} r={3.5} fill={WIRE} />
        </>
      )}
      <Flow id={`sch-${id}`} d="M50 80 V40 H310 V180 H50 V80" I={r.I} />
      {id === "dos-led" && s.parallel && <Flow id={`sch-${id}-b`} d="M250 40 V180" I={r.I / 2} />}
      <g onClick={pick("bateria")} style={{ cursor: onPick ? "pointer" : undefined }}>
        <Sym id="bateria" x={50} y={110} rot={90} label="" value="" hl={hl === "bateria"} />
        <text x={24} y={114} textAnchor="middle" fontSize={10} fontWeight={700} fill="rgb(var(--text))">
          {String(s.V).replace(".", ",")} V
        </text>
      </g>
      <g onClick={pick("interruptor")} style={{ cursor: onPick ? "pointer" : undefined }}>
        <Sym id="interruptor" x={id === "pot" ? 105 : 120} y={40} on={s.on} label="S1" value={s.on ? "cerrado" : "abierto"} hl={hl === "interruptor"} />
      </g>
      {id === "pot" && (
        <g onClick={pick("potenciometro")}>
          <Sym id="potenciometro" x={175} y={40} label="P1" value={formatOhms(Math.round(s.pot * POT_MAX))} hl={hl === "potenciometro"} />
        </g>
      )}
      <g onClick={pick("resistencia")} style={{ cursor: onPick ? "pointer" : undefined }}>
        <Sym id="resistencia" x={id === "pot" ? 245 : 220} y={40} label="R1" value={formatOhms(s.R)} hl={hl === "resistencia"} />
      </g>
      <g onClick={pick("led")} style={{ cursor: onPick ? "pointer" : undefined }}>
        {id === "dos-led" ? (
          s.parallel ? (
            <>
              <Sym id="led" x={250} y={110} rot={90} on={r.leds[0] > 0} label="D1" hl={hl === "led"} />
              <Sym id="led" x={310} y={110} rot={90} on={r.leds[1] > 0} label="D2" hl={hl === "led"} />
            </>
          ) : (
            <>
              <Sym id="led" x={310} y={78} rot={90} on={r.leds[0] > 0} label="D1" hl={hl === "led"} />
              <Sym id="led" x={310} y={146} rot={90} on={r.leds[1] > 0} label="D2" hl={hl === "led"} />
            </>
          )
        ) : (
          <Sym id="led" x={310} y={110} rot={90} on={r.leds[0] > 0} label="D1" value={r.burnt ? "¡quemado!" : `${VF.toString().replace(".", ",")} V`} hl={hl === "led"} />
        )}
      </g>
      <text x={180} y={206} textAnchor="middle" fontSize={9.5} fill="rgb(var(--text-dim))">
        La corriente sale del + de la batería, recorre el circuito y vuelve al −.
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------- vista protoboard */
function MiniLed({ ax, kx, y, I, burnt }: { ax: number; kx: number; y: number; I: number; burnt: boolean }) {
  const cx = (ax + kx) / 2;
  const g = glow(I);
  const color = burnt ? "#4a4a4a" : "#e0383a";
  return (
    <g>
      {g > 0 && <circle cx={cx} cy={y - 22} r={10 + g * 16} fill="#ff5a4f" opacity={0.15 + g * 0.45} style={{ filter: "blur(4px)" }} />}
      <path d={`M${ax} ${y} V${y - 12}`} stroke={LEAD} strokeWidth={2} />
      <path d={`M${kx} ${y} V${y - 10}`} stroke={LEAD} strokeWidth={2} />
      <path d={`M${cx - 8} ${y - 12} V${y - 24} Q${cx - 8} ${y - 34} ${cx} ${y - 34} Q${cx + 8} ${y - 34} ${cx + 8} ${y - 24} V${y - 12} Z`} fill={color} opacity={0.72 + g * 0.28} stroke={burnt ? "#222" : "#9b1d1d"} strokeWidth={0.6} />
      <path d={`M${cx - 10} ${y - 12} H${cx + 10}`} stroke={color} strokeWidth={3} />
      {burnt && (
        <g fill="#888" opacity={0.6}>
          <circle cx={cx + 3} cy={y - 42} r={3} />
          <circle cx={cx - 2} cy={y - 49} r={4} />
          <circle cx={cx + 4} cy={y - 57} r={5} />
        </g>
      )}
      <text x={ax} y={y + 9} textAnchor="middle" fontSize={6} fill="#c0392b">
        +
      </text>
    </g>
  );
}

function MiniResistor({ x1, x2, y, ohms }: { x1: number; x2: number; y: number; ohms: number }) {
  const bands = bandsFor(ohms, false) ?? ["Marrón", "Negro", "Marrón"];
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M${x1} ${y} H${x2}`} stroke={LEAD} strokeWidth={2} />
      <rect x={mid - 16} y={y - 5} width={32} height={10} rx={4} fill="#e5cd9d" stroke="#b99f6c" strokeWidth={0.6} />
      {[...bands, "Dorado"].map((b, i) => (
        <rect key={i} x={mid - 11 + i * 5 + (i === 3 ? 4 : 0)} y={y - 5} width={2.6} height={10} fill={byName(b).hex} />
      ))}
    </g>
  );
}

function MiniSwitch({ x1, x2, y, on }: { x1: number; x2: number; y: number; on: boolean }) {
  return (
    <g>
      <path d={`M${x1} ${y} V${y - 8} M${x2} ${y} V${y - 8}`} stroke={LEAD} strokeWidth={2} />
      <rect x={x1 - 4} y={y - 18} width={x2 - x1 + 8} height={11} rx={2} fill="#c7cbd0" stroke="#8f9397" strokeWidth={0.6} />
      <rect x={on ? x2 - 9 : x1 - 2} y={y - 21} width={10} height={6} rx={1.5} fill="#2d2f33" />
    </g>
  );
}

function Board() {
  const cols = Array.from({ length: 28 }, (_, i) => 70 + i * 10);
  return (
    <g>
      <rect x={56} y={32} width={296} height={174} rx={8} fill="#f3f1ec" stroke="#d6d2ca" />
      <line x1={62} y1={38} x2={346} y2={38} stroke="#d64545" strokeWidth={1} />
      <line x1={62} y1={60} x2={346} y2={60} stroke="#3a6fd1" strokeWidth={1} />
      <line x1={62} y1={180} x2={346} y2={180} stroke="#d64545" strokeWidth={1} />
      <line x1={62} y1={202} x2={346} y2={202} stroke="#3a6fd1" strokeWidth={1} />
      <rect x={62} y={119} width={284} height={6} rx={2} fill="#e3dfd7" />
      {cols.map((x) =>
        [44, 54, 72, 82, 92, 102, 112, 132, 142, 152, 162, 172, 186, 196].map((y) => <rect key={`${x}-${y}`} x={x - 1.8} y={y - 1.8} width={3.6} height={3.6} rx={0.6} fill="#77716a" opacity={0.75} />),
      )}
      <text x={350} y={46} fontSize={7} fill="#d64545" textAnchor="end">
        +
      </text>
      <text x={350} y={57} fontSize={7} fill="#3a6fd1" textAnchor="end">
        −
      </text>
    </g>
  );
}

export function BoardView({ id, s, r, onToggle }: { id: CircuitId; s: CircuitState; r: CircuitResult; onToggle: () => void }) {
  const ledRow = 82;
  const ret = id === "dos-led" && !s.parallel ? 210 : 190;
  const path =
    id === "pot"
      ? `M22 92 V44 H70 V82 H90 V102 H100 V72 H170 V${ledRow} H190 V112 V196 H38 V150`
      : id === "dos-led" && !s.parallel
        ? `M22 92 V44 H70 V82 H90 V72 H170 V${ledRow} H190 V92 H210 V112 V196 H38 V150`
        : `M22 92 V44 H70 V82 H90 V72 H170 V${ledRow} H190 V112 V196 H38 V150`;
  return (
    <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Vista protoboard">
      <Board />
      {/* batería 9 V */}
      <rect x={12} y={92} width={36} height={58} rx={4} fill="#2b2f36" stroke="#8f9397" strokeWidth={0.8} />
      <rect x={12} y={106} width={36} height={26} fill="#e8b13a" />
      <text x={30} y={123} textAnchor="middle" fontSize={10} fontWeight={800} fill="#2b2f36">
        {String(s.V).replace(".", ",")}V
      </text>
      {/* cables de alimentación */}
      <path d="M22 92 V44 H66" stroke="#d64545" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M38 150 V196 H66" stroke="#9a938c" strokeWidth={4.2} fill="none" strokeLinecap="round" />
      <path d="M38 150 V196 H66" stroke="#222" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      {/* puentes */}
      <path d="M70 44 V82" stroke="#d64545" strokeWidth={2.2} strokeLinecap="round" />
      <path d={`M${ret} 112 V196`} stroke="#9a938c" strokeWidth={3.8} strokeLinecap="round" />
      <path d={`M${ret} 112 V196`} stroke="#222" strokeWidth={2.2} strokeLinecap="round" />
      {/* interruptor (tócalo) */}
      <g onClick={onToggle} style={{ cursor: "pointer" }}>
        <rect x={60} y={58} width={40} height={30} fill="transparent" />
        <MiniSwitch x1={70} x2={90} y={82} on={s.on} />
      </g>
      {id === "pot" ? (
        <g>
          {[90, 100, 110].map((x) => (
            <path key={x} d={`M${x} 102 V112`} stroke={LEAD} strokeWidth={2} />
          ))}
          <rect x={84} y={112} width={32} height={22} rx={3} fill="#2e6bb5" />
          <circle cx={100} cy={123} r={8} fill="#c7cbd0" stroke="#8f9397" />
          <line x1={100} y1={123} x2={100 + Math.cos(Math.PI * (1.25 - 1.5 * s.pot)) * 7} y2={123 - Math.sin(Math.PI * (1.25 - 1.5 * s.pot)) * 7} stroke="#333" strokeWidth={2} strokeLinecap="round" />
          <MiniResistor x1={100} x2={170} y={72} ohms={s.R} />
        </g>
      ) : (
        <MiniResistor x1={90} x2={170} y={72} ohms={s.R} />
      )}
      {id === "dos-led" ? (
        s.parallel ? (
          <>
            <MiniLed ax={170} kx={190} y={82} I={r.leds[0]} burnt={r.burnt} />
            <MiniLed ax={170} kx={190} y={102} I={r.leds[1]} burnt={r.burnt} />
          </>
        ) : (
          <>
            <MiniLed ax={170} kx={190} y={82} I={r.leds[0]} burnt={r.burnt} />
            <MiniLed ax={190} kx={210} y={92} I={r.leds[1]} burnt={r.burnt} />
          </>
        )
      ) : (
        <MiniLed ax={170} kx={190} y={82} I={r.leds[0]} burnt={r.burnt} />
      )}
      <Flow id={`brd-${id}-${s.parallel}`} d={path} I={r.I} />
      <text x={80} y={26} textAnchor="middle" fontSize={8.5} fill="rgb(var(--text-dim))">
        toca el interruptor
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- controles */
const INFO: Record<CircuitId, { title: string; desc: string }> = {
  led: { title: "LED con resistencia e interruptor", desc: "El circuito más básico: la resistencia limita la corriente para que el LED no se queme." },
  "dos-led": { title: "Dos LED: serie o paralelo", desc: "En serie la corriente pasa por ambos y necesitan más voltaje. En paralelo se reparte entre los dos." },
  pot: { title: "Potenciómetro que regula el brillo", desc: "Al girar el potenciómetro cambias la resistencia total y con ella la corriente y el brillo." },
};

export function CircuitLab() {
  const [id, setId] = useState<CircuitId>("led");
  const [view, setView] = useState<"board" | "schematic">("board");
  const [s, setS] = useState<CircuitState>({ V: 9, R: 330, on: false, parallel: false, pot: 0.3 });
  const r = solve(id, s);
  const set = (p: Partial<CircuitState>) => setS((x) => ({ ...x, ...p }));

  return (
    <div className="card overflow-hidden">
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line p-3">
        {(Object.keys(INFO) as CircuitId[]).map((c) => (
          <button
            key={c}
            onClick={() => {
              setId(c);
              set({ R: c === "pot" ? 220 : 330 });
            }}
            className={clsx("shrink-0 rounded-full border px-3 py-1.5 text-sm", id === c ? "border-accent bg-accent-soft font-medium text-accent-deep" : "border-line text-parchment-dim")}
          >
            {INFO[c].title}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3">
        <div className="inline-flex rounded-full border border-line p-1" role="tablist" aria-label="Vista">
          <button role="tab" aria-selected={view === "board"} onClick={() => setView("board")} className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[0.8rem] sm:text-sm", view === "board" ? "bg-accent text-[#1F1F1F]" : "text-parchment-dim")}>
            <Eye size={14} /> Vista protoboard
          </button>
          <button role="tab" aria-selected={view === "schematic"} onClick={() => setView("schematic")} className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[0.8rem] sm:text-sm", view === "schematic" ? "bg-accent text-[#1F1F1F]" : "text-parchment-dim")}>
            <Cpu size={14} /> Vista esquemática
          </button>
        </div>
        <button
          onClick={() => set({ on: !s.on })}
          aria-pressed={s.on}
          className={clsx("inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold", s.on ? "bg-accent text-[#1F1F1F]" : "border border-line text-parchment-dim")}
        >
          <Power size={15} /> {s.on ? "Encendido" : "Apagado"}
        </button>
      </div>

      <p className="px-4 pt-2 text-sm text-parchment-dim">{INFO[id].desc}</p>
      <div className="m-3 rounded-2xl bg-ink p-2">{view === "board" ? <BoardView id={id} s={s} r={r} onToggle={() => set({ on: !s.on })} /> : <Schematic id={id} s={s} r={r} />}</div>

      {(r.burnt || r.tooLowV || (!s.on && r.I === 0)) && (
        <p className={clsx("mx-4 mb-2 flex gap-2 rounded-xl px-3 py-2 text-sm", r.burnt ? "bg-terra-soft text-terra-deep" : "bg-surface-2 text-parchment-dim")}>
          {r.burnt && <AlertTriangle size={16} className="mt-0.5 shrink-0" />}
          {!s.on
            ? "El interruptor está abierto: no circula corriente. Tócalo para cerrarlo."
            : r.noResistor
              ? "¡Sin resistencia! La corriente no tiene límite y el LED se quema. Siempre pon una resistencia en serie."
              : r.burnt
                ? `¡LED quemado! Pasarían más de 30 mA. Usa una resistencia mayor o menos voltaje.`
                : `El voltaje no alcanza: ${id === "dos-led" && !s.parallel ? "dos LED en serie necesitan más de 4 V" : "el LED necesita más de 2 V"}.`}
        </p>
      )}

      <div className="grid gap-4 px-4 pb-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="flex justify-between">
            <span className="text-parchment-dim">Voltaje de la batería</span>
            <b className="font-mono">{String(s.V).replace(".", ",")} V</b>
          </span>
          <input type="range" className="w-full" min={1.5} max={12} step={0.5} value={s.V} onChange={(e) => set({ V: Number(e.target.value) })} />
        </label>
        <label className="block text-sm">
          <span className="flex justify-between">
            <span className="text-parchment-dim">Resistencia R1</span>
            <b className="font-mono">{formatOhms(s.R)}</b>
          </span>
          <input type="range" className="w-full" min={0} max={1000} step={10} value={s.R} onChange={(e) => set({ R: Number(e.target.value) })} />
        </label>
        {id === "pot" && (
          <label className="block text-sm sm:col-span-2">
            <span className="flex justify-between">
              <span className="text-parchment-dim">Giro del potenciómetro (0–10 kΩ)</span>
              <b className="font-mono">{formatOhms(Math.round(s.pot * POT_MAX))}</b>
            </span>
            <input type="range" className="w-full" min={0} max={1} step={0.01} value={s.pot} onChange={(e) => set({ pot: Number(e.target.value) })} />
          </label>
        )}
        {id === "dos-led" && (
          <div className="flex gap-2 sm:col-span-2">
            {[false, true].map((p) => (
              <button key={String(p)} onClick={() => set({ parallel: p })} className={clsx("flex-1 rounded-xl border px-3 py-2 text-sm", s.parallel === p ? "border-accent bg-accent-soft text-accent-deep" : "border-line")}>
                {p ? "En paralelo" : "En serie"}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-line p-4 text-center">
        {[
          { k: "Corriente", v: mA(r.I) },
          { k: id === "dos-led" ? "Por LED" : "Brillo", v: id === "dos-led" ? mA(r.leds[0]) : `${Math.round(glow(r.leds[0]) * 100)} %` },
          { k: "Potencia", v: `${(r.P * 1000).toFixed(0)} mW` },
        ].map((x) => (
          <div key={x.k} className="rounded-xl bg-ink px-2 py-2">
            <p className="text-[0.7rem] text-parchment-dim">{x.k}</p>
            <p className="font-mono text-base font-semibold">{x.v}</p>
          </div>
        ))}
        <p className="col-span-3 text-left text-xs text-parchment-dim">
          Ley de Ohm: I = (V − V<sub>LED</sub>) / R = ({String(s.V).replace(".", ",")} − {id === "dos-led" && !s.parallel ? "2 × 2" : "2"}) / {formatOhms(r.Rtot)}
          {id === "dos-led" && s.parallel ? " · en paralelo se reparte entre los 2 LED (lo ideal es una resistencia por LED)" : ""}.
        </p>
      </div>
    </div>
  );
}
