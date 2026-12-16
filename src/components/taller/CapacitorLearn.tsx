"use client";

import clsx from "clsx";
import { Check, Minus, Plus, RotateCcw, Trophy, X } from "lucide-react";
import { useState } from "react";
import { Callout } from "./RealViews";

const fmt = (x: number) => {
  if (x === 0) return "0";
  const r = Math.abs(x) >= 100 ? Math.round(x * 10) / 10 : Math.round(x * 1e4) / 1e4;
  return r.toLocaleString("es", { maximumFractionDigits: 4 });
};
const SUP = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶"];
const TOL: Record<string, string> = { "": "sin letra", J: "±5 %", K: "±10 %", M: "±20 %" };

function Stepper({ label, value, set, min, max }: { label: string; value: number; set: (v: number) => void; min: number; max: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[0.68rem] text-parchment-dim">{label}</span>
      <button onClick={() => set(value >= max ? min : value + 1)} className="grid h-7 w-9 place-items-center rounded-lg border border-line" aria-label={`Subir ${label}`}>
        <Plus size={14} />
      </button>
      <span className="font-mono text-2xl font-bold">{value}</span>
      <button onClick={() => set(value <= min ? max : value - 1)} className="grid h-7 w-9 place-items-center rounded-lg border border-line" aria-label={`Bajar ${label}`}>
        <Minus size={14} />
      </button>
    </div>
  );
}

/** Arma el código de un cerámico cifra por cifra y ve cómo se convierte. */
export function CeramicBuilder() {
  const [d1, setD1] = useState(1);
  const [d2, setD2] = useState(0);
  const [z, setZ] = useState(4);
  const [tol, setTol] = useState("K");
  const base = d1 * 10 + d2;
  const pF = base * 10 ** z;
  const code = `${d1}${d2}${z}${tol}`;
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">Capacitor cerámico: arma el código</h3>
      <p className="mt-1 text-sm text-parchment-dim">Son 3 cifras: las dos primeras forman un número y la tercera dice cuántos ceros agregarle. El resultado siempre está en picofaradios (pF).</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        <svg viewBox="96 20 68 88" className="h-28 w-24 shrink-0" role="img" aria-label={`Capacitor con el código ${code}`}>
          <path d="M120 92 L116 106 M140 92 L144 106" stroke="#b9bcc0" strokeWidth={3} />
          <path d="M100 60 Q100 26 130 26 Q160 26 160 60 Q160 96 130 96 Q100 96 100 60 Z" fill="#e8a33b" />
          <text x={130} y={66} textAnchor="middle" fontSize={code.length > 3 ? 13 : 15} fontWeight={800} fill="#6b3d0a">
            {code}
          </text>
        </svg>
        <div className="flex gap-2 rounded-2xl bg-ink p-2">
          <Stepper label="1ª cifra" value={d1} set={setD1} min={1} max={9} />
          <Stepper label="2ª cifra" value={d2} set={setD2} min={0} max={9} />
          <Stepper label="n.º de ceros" value={z} set={setZ} min={0} max={6} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {Object.keys(TOL).map((t) => (
          <button key={t || "none"} onClick={() => setTol(t)} className={clsx("rounded-full border px-2.5 py-1 text-xs", tol === t ? "border-accent bg-accent-soft font-semibold text-accent-deep" : "border-line")}>
            {t || "—"} {TOL[t]}
          </button>
        ))}
      </div>
      <ol className="mt-4 space-y-1.5 rounded-2xl bg-accent-soft px-4 py-3 text-sm">
        <li>
          <b>1.</b> Número: <span className="font-mono">{d1}{d2}</span> · ceros: <span className="font-mono">{z}</span> → <span className="font-mono">{base} × 10{SUP[z]}</span>
        </li>
        <li>
          <b>2.</b> = <span className="font-mono font-semibold">{pF.toLocaleString("es")} pF</span>
        </li>
        <li>
          <b>3.</b> Cada 1000 cambia de unidad: <span className="font-mono">{fmt(pF / 1000)} nF</span> = <span className="font-mono">{fmt(pF / 1e6)} µF</span>
        </li>
        <li className="font-serif text-lg text-accent-deep">
          {code} = {pF >= 1e6 ? `${fmt(pF / 1e6)} µF` : pF >= 1000 ? `${fmt(pF / 1000)} nF` : `${pF} pF`} {tol && `· tolerancia ${TOL[tol]}`}
        </li>
      </ol>
      <p className="mt-2 text-xs text-parchment-dim">Si solo trae 2 cifras (por ejemplo «22»), ya es el valor en pF: 22 pF. El más usado de todos es el 104 = 100 nF, para filtrar ruido junto a cada integrado.</p>
    </div>
  );
}

/** Anatomía del electrolítico y reglas de seguridad. */
export function ElectrolyticGuide() {
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">Capacitor electrolítico: cómo leerlo</h3>
      <div className="mt-3 rounded-2xl bg-ink p-2">
        <svg viewBox="0 0 300 170" className="h-auto w-full" role="img" aria-label="Capacitor electrolítico con sus partes señaladas">
          <path d="M138 132 V164 M158 132 V150" stroke="#b9bcc0" strokeWidth={3.4} strokeLinecap="round" />
          <rect x={118} y={24} width={64} height={110} rx={8} fill="#2f4fa8" />
          <rect x={158} y={24} width={20} height={110} fill="#b9c6e8" />
          {[44, 66, 88, 110].map((y) => (
            <text key={y} x={168} y={y} textAnchor="middle" fontSize={16} fontWeight={800} fill="#2f4fa8">
              −
            </text>
          ))}
          <text x={138} y={62} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff" transform="rotate(-90 138 62)">
            470µF
          </text>
          <text x={138} y={104} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff" transform="rotate(-90 138 104)">
            25V
          </text>
          <ellipse cx={150} cy={24} rx={32} ry={6} fill="#c7cbd0" />
          <path d="M140 20 L160 28 M160 20 L140 28" stroke="#8f9397" strokeWidth={1.6} />
          <Callout x={168} y={80} tx={196} ty={64} text="Franja = pata −" color="#2f4fa8" />
          <Callout x={138} y={160} tx={6} ty={160} text="Pata larga = +" color="#c0392b" />
          <Callout x={138} y={62} tx={6} ty={36} text="Capacidad (µF)" />
          <Callout x={138} y={104} tx={6} ty={110} text="Voltaje máximo" color="#a07a10" />
          <Callout x={150} y={22} tx={182} ty={14} text="Cruz de seguridad" color="rgb(var(--text-dim))" />
        </svg>
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {[
          "Tiene polaridad: la franja con signos «−» va al negativo. Al revés se calienta, se infla y puede reventar.",
          "Usa uno con voltaje máximo mayor al del circuito (lo ideal: 1,5 veces). Para 12 V, mínimo 16 V; mejor 25 V.",
          "El valor ya viene en microfaradios (µF): no hay que calcular nada.",
          "La cruz de la tapa es una válvula de seguridad: si está abombada, el capacitor está dañado.",
        ].map((t) => (
          <li key={t} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Conversor pF ↔ nF ↔ µF con la «escalera» de ×1000. */
export function UnitLadder() {
  const [val, setVal] = useState("100");
  const [unit, setUnit] = useState<"pF" | "nF" | "µF">("nF");
  const x = Number(val.replace(",", "."));
  const pF = Number.isFinite(x) ? x * { pF: 1, nF: 1e3, µF: 1e6 }[unit] : NaN;
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">Convierte unidades</h3>
      <p className="mt-1 text-sm text-parchment-dim">Cada escalón es ×1000: 1 µF = 1000 nF = 1 000 000 pF.</p>
      <div className="mt-3 flex gap-2">
        <input className="input font-mono" inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} aria-label="Valor" />
        <div className="inline-flex shrink-0 rounded-xl border border-line p-1">
          {(["pF", "nF", "µF"] as const).map((u) => (
            <button key={u} onClick={() => setUnit(u)} className={clsx("rounded-lg px-3 font-mono text-sm", unit === u ? "bg-accent text-on-accent" : "text-parchment-dim")}>
              {u}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-1">
        {(["µF", "nF", "pF"] as const).map((u, i) => (
          <div key={u} className="flex flex-1 flex-col items-center">
            <div className={clsx("w-full rounded-xl px-2 py-2 text-center", u === unit ? "bg-accent-soft" : "bg-ink")} style={{ marginBottom: i * 14 }}>
              <p className="font-mono text-lg font-semibold">{Number.isFinite(pF) ? fmt(pF / { pF: 1, nF: 1e3, µF: 1e6 }[u]) : "—"}</p>
              <p className="text-xs text-parchment-dim">{u}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-1 text-center text-xs text-parchment-dim">← dividir entre 1000 · multiplicar por 1000 →</p>
    </div>
  );
}

/* ------------------------------------------------------------------ práctica */
type CQ = { q: string; options: string[]; answer: number; why: string; code?: string };
const CODE_Q: CQ[] = [
  { code: "104", q: "¿Cuánto vale un cerámico «104»?", options: ["100 nF", "104 pF", "10 nF", "1 µF"], answer: 0, why: "10 + 4 ceros = 100 000 pF = 100 nF." },
  { code: "103", q: "¿Cuánto vale un cerámico «103»?", options: ["103 pF", "10 nF", "100 nF", "1 nF"], answer: 1, why: "10 + 3 ceros = 10 000 pF = 10 nF." },
  { code: "472", q: "¿Cuánto vale un cerámico «472»?", options: ["4,7 nF", "47 nF", "472 pF", "4,7 µF"], answer: 0, why: "47 + 2 ceros = 4700 pF = 4,7 nF." },
  { code: "22", q: "¿Cuánto vale un cerámico «22»?", options: ["22 nF", "22 pF", "220 pF", "2,2 nF"], answer: 1, why: "Con solo 2 cifras, el valor ya está en pF: 22 pF." },
  { code: "105", q: "¿Cuánto vale un cerámico «105»?", options: ["105 pF", "100 nF", "1 µF", "10 µF"], answer: 2, why: "10 + 5 ceros = 1 000 000 pF = 1 µF." },
  { code: "224K", q: "¿Qué significa «224K»?", options: ["220 nF ±10 %", "224 kΩ", "22 nF ±5 %", "2,2 µF ±20 %"], answer: 0, why: "22 + 4 ceros = 220 000 pF = 220 nF; la K es tolerancia ±10 %." },
];
const OTHER_Q: CQ[] = [
  { q: "¿Cuántos nF son 0,1 µF?", options: ["1 nF", "10 nF", "100 nF", "1000 nF"], answer: 2, why: "1 µF = 1000 nF → 0,1 µF = 100 nF." },
  { q: "¿Cuántos pF son 2,2 nF?", options: ["22 pF", "220 pF", "2200 pF", "22 000 pF"], answer: 2, why: "1 nF = 1000 pF → 2,2 nF = 2200 pF." },
  { q: "En un electrolítico, la franja con «−» marca…", options: ["la pata positiva", "la pata negativa", "el voltaje máximo", "la tolerancia"], answer: 1, why: "La franja señala la pata negativa (que además es la corta)." },
  { q: "Tu circuito funciona con 12 V. ¿Qué electrolítico eliges?", options: ["100 µF 6,3 V", "100 µF 10 V", "100 µF 25 V", "Cualquiera"], answer: 2, why: "Su voltaje máximo debe superar al del circuito con margen: 25 V > 12 V." },
  { q: "¿Qué pasa si conectas un electrolítico al revés?", options: ["Nada", "Se carga más rápido", "Se calienta, se infla y puede reventar", "Se convierte en resistencia"], answer: 2, why: "El dieléctrico interno se destruye y se genera gas." },
];

export function CapacitorQuiz() {
  const bank = [...CODE_Q, ...OTHER_Q];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const q = bank[i % bank.length];
  const done = pick !== null;
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl">Practica: lee capacitores</h3>
        <span className="inline-flex items-center gap-1.5 text-sm text-parchment-dim">
          <Trophy size={14} className="text-accent-deep" /> {score.ok}/{score.total} · pregunta {(i % bank.length) + 1} de {bank.length}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        {q.code && (
          <svg viewBox="96 24 68 80" className="h-16 w-14 shrink-0" aria-hidden>
            <path d="M120 92 L116 104 M140 92 L144 104" stroke="#b9bcc0" strokeWidth={3} />
            <path d="M100 60 Q100 28 130 28 Q160 28 160 60 Q160 96 130 96 Q100 96 100 60 Z" fill="#e8a33b" />
            <text x={130} y={67} textAnchor="middle" fontSize={q.code.length > 3 ? 13 : 16} fontWeight={800} fill="#6b3d0a">
              {q.code}
            </text>
          </svg>
        )}
        <p className="text-parchment/90" data-testid="cap-quiz-question">
          {q.q}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {q.options.map((o, k) => (
          <button
            key={o}
            disabled={done}
            onClick={() => {
              setPick(k);
              setScore((s) => ({ ok: s.ok + +(k === q.answer), total: s.total + 1 }));
            }}
            className={clsx("rounded-xl border px-3 py-2 text-sm transition", done && k === q.answer ? "border-accent bg-accent-soft font-semibold text-accent-deep" : done && k === pick ? "border-terra bg-terra-soft text-terra-deep" : "border-line hover:border-accent/60")}
          >
            {o}
          </button>
        ))}
      </div>
      {done && (
        <div className={clsx("mt-3 flex gap-2 rounded-2xl px-4 py-3 text-sm", pick === q.answer ? "bg-accent-soft text-accent-deep" : "bg-terra-soft text-terra-deep")}>
          {pick === q.answer ? <Check size={18} className="shrink-0" /> : <X size={18} className="shrink-0" />}
          <span>
            {pick === q.answer ? "¡Bien! " : "Casi. "}
            {q.why}
          </span>
        </div>
      )}
      <button
        onClick={() => {
          setI((x) => x + 1);
          setPick(null);
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-medium text-accent-deep"
      >
        <RotateCcw size={14} /> {done ? "Siguiente" : "Saltar"}
      </button>
    </div>
  );
}
