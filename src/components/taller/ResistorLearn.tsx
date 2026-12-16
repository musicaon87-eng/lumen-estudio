"use client";

import clsx from "clsx";
import { Check, ChevronLeft, ChevronRight, RotateCcw, Trophy, X } from "lucide-react";
import { useMemo, useState } from "react";
import { COLORS, bandsFor, byName, formatOhms, resistorValue } from "@/lib/taller/codes";
import { ResistorArt } from "./RealViews";

/** Regla mnemotécnica: la inicial de cada palabra es la del color, en orden de 0 a 9. */
const MNEMONIC = ["Ni", "Mamá", "Rompe", "Nada", "Así,", "Ven", "A", "Ver", "Gatos", "Blancos"];

/* ------------------------------------------------------------------ guía */
const EXAMPLE = ["Amarillo", "Violeta", "Rojo", "Dorado"];
const STEPS = [
  { band: 0, title: "1ª banda: primera cifra", text: "Amarillo = 4. Empieza por el lado contrario a la banda dorada." },
  { band: 1, title: "2ª banda: segunda cifra", text: "Violeta = 7. Ya tienes el número 47." },
  { band: 2, title: "3ª banda: multiplicador", text: "Rojo = ×100, es decir, agrega 2 ceros: 47 → 4700 Ω = 4,7 kΩ." },
  { band: 3, title: "4ª banda: tolerancia", text: "Dorado = ±5 %. El valor real está entre 4465 Ω y 4935 Ω." },
];

export function ResistorGuide() {
  const [step, setStep] = useState(0);
  const st = STEPS[step];
  const xs = [98, 112, 126, 160];
  return (
    <div className="card overflow-hidden">
      <div className="grid gap-0 md:grid-cols-2">
        {/* por qué y regla */}
        <div className="space-y-4 border-line p-5 md:border-r">
          <div>
            <h3 className="font-serif text-xl">¿Por qué colores y no números?</h3>
            <p className="mt-1 text-sm leading-relaxed text-parchment/90">
              Una resistencia mide pocos milímetros y es redonda: un número impreso sería diminuto y quedaría escondido al girarla. Las bandas de color se ven desde cualquier lado y no se borran con el calor. Es una norma internacional (IEC 60062).
            </p>
          </div>
          <div>
            <p className="font-semibold">Truco para recordar el orden (0 → 9)</p>
            <p className="mt-1 rounded-xl bg-accent-soft px-3 py-2 font-serif text-lg text-accent-deep">«Ni Mamá Rompe Nada Así, Ven A Ver Gatos Blancos»</p>
            <div className="mt-2 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
              {COLORS.filter((c) => c.digit !== undefined).map((c, i) => (
                <div key={c.name} className="flex flex-col items-center gap-0.5 rounded-lg border border-line px-1 py-1.5 text-center">
                  <span className="h-5 w-5 rounded-full border border-black/15" style={{ background: c.hex }} />
                  <span className="font-mono text-sm font-bold">{c.digit}</span>
                  <span className="text-[0.6rem] leading-tight text-parchment-dim">{c.name}</span>
                  <span className="text-[0.6rem] font-semibold text-accent-deep">{MNEMONIC[i]}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-parchment-dim">Además: dorado = ±5 % (o ×0,1 como multiplicador) y plateado = ±10 % (o ×0,01).</p>
          </div>
        </div>

        {/* por dónde empezar + paso a paso */}
        <div className="space-y-3 p-5">
          <h3 className="font-serif text-xl">¿Por qué lado empiezo?</h3>
          <ul className="space-y-1.5 text-sm">
            {[
              "La banda dorada o plateada (tolerancia) va siempre al final, a la derecha.",
              "Antes de la tolerancia hay un espacio un poco más grande.",
              "La primera banda está más pegada a la punta del cuerpo.",
              "Si al leerla al revés te da un valor raro (por ejemplo, empieza con dorado), estás leyendo del lado equivocado.",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl bg-ink p-2">
            <svg viewBox="40 24 180 100" className="h-auto w-full" role="img" aria-label="Resistencia de ejemplo leída paso a paso">
              <ResistorArt bands={EXAMPLE} />
              <rect x={xs[st.band] - 3} y={52} width={14} height={46} rx={3} fill="none" stroke="rgb(var(--accent-deep))" strokeWidth={2.2} />
              <path d="M70 110 H186" stroke="rgb(var(--accent-deep))" strokeWidth={1.4} markerEnd="url(#flecha)" />
              <defs>
                <marker id="flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 0 L10 5 L0 10 z" fill="rgb(var(--accent-deep))" />
                </marker>
              </defs>
              <text x={128} y={122} textAnchor="middle" fontSize={8} fill="rgb(var(--text-dim))">
                se lee en este sentido
              </text>
              <path d="M138 34 V50 M150 34 V50" stroke="#a07a10" strokeWidth={1} />
              <text x={144} y={31} textAnchor="middle" fontSize={7} fill="#a07a10">
                espacio
              </text>
            </svg>
          </div>
          <div className="rounded-2xl bg-accent-soft px-4 py-3" aria-live="polite">
            <p className="text-xs font-semibold text-accent-deep">
              Paso {step + 1} de 4 · {st.title}
            </p>
            <p className="mt-0.5 text-sm">{st.text}</p>
          </div>
          <div className="flex items-center justify-between">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-sm disabled:opacity-40">
              <ChevronLeft size={14} /> Anterior
            </button>
            <span className="font-serif text-lg">{step === 3 ? "4,7 kΩ ±5 %" : step === 2 ? "4700 Ω" : step === 1 ? "47…" : "4…"}</span>
            <button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent disabled:opacity-40">
              Siguiente <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ práctica */
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const MULTS = [1, 10, 100, 1000, 10000];
const rnd = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

type Q = { kind: "valor"; bands: string[]; ohms: number; options: number[] } | { kind: "colores"; ohms: number; options: string[][]; answer: number };

function makeQ(): Q {
  const ohms = rnd(E12) * rnd(MULTS);
  const bands = [...bandsFor(ohms, false)!, rnd(["Dorado", "Dorado", "Plateado"])];
  if (Math.random() < 0.55) {
    const opts = new Set<number>([ohms]);
    while (opts.size < 4) {
      const alt = rnd([ohms * 10, ohms / 10, rnd(E12) * rnd(MULTS), Number(String(ohms).split("").reverse().join("")) || ohms * 100]);
      if (alt >= 1 && alt !== ohms) opts.add(alt);
    }
    return { kind: "valor", bands, ohms, options: shuffle([...opts]) };
  }
  const right = bands.slice(0, 3);
  const swapped = [right[1], right[0], right[2]];
  const wrongMult = [right[0], right[1], byName(right[2]).name === "Negro" ? "Rojo" : "Negro"];
  const opts = shuffle([right, swapped[0] === swapped[1] ? [right[0], right[1], "Naranja"] : swapped, wrongMult]);
  return { kind: "colores", ohms, options: opts.map((o) => [...o, "Dorado"]), answer: opts.indexOf(right) };
}

export function ResistorQuiz() {
  const [q, setQ] = useState<Q>(() => ({ kind: "valor", bands: ["Rojo", "Rojo", "Marrón", "Dorado"], ohms: 220, options: [220, 2200, 22, 470] }));
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0, streak: 0 });
  const correct = q.kind === "valor" ? q.options.indexOf(q.ohms) : q.answer;
  const done = pick !== null;
  const explain = useMemo(() => {
    const b = q.kind === "valor" ? q.bands : q.options[q.answer];
    const { ohms } = resistorValue(b);
    return `${b[0]} = ${byName(b[0]).digit}, ${b[1]} = ${byName(b[1]).digit} → ${byName(b[0]).digit}${byName(b[1]).digit}; ${b[2]} = ×${byName(b[2]).mult} → ${formatOhms(ohms)}.`;
  }, [q]);

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-xl">Practica: lee resistencias</h3>
        <span className="inline-flex items-center gap-1.5 text-sm text-parchment-dim">
          <Trophy size={14} className="text-accent-deep" /> {score.ok}/{score.total} · racha {score.streak}
        </span>
      </div>
      {q.kind === "valor" ? (
        <>
          <p className="mt-1 text-parchment/90">¿Cuánto vale esta resistencia?</p>
          <div className="mt-2 rounded-2xl bg-ink p-2">
            <svg viewBox="40 40 180 70" className="h-auto w-full">
              <ResistorArt bands={q.bands} />
            </svg>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {q.options.map((o, i) => (
              <button
                key={o}
                disabled={done}
                onClick={() => {
                  setPick(i);
                  setScore((s) => ({ ok: s.ok + +(i === correct), total: s.total + 1, streak: i === correct ? s.streak + 1 : 0 }));
                }}
                className={clsx("rounded-xl border px-3 py-2.5 font-mono text-lg transition", done && i === correct ? "border-accent bg-accent-soft text-accent-deep" : done && i === pick ? "border-terra bg-terra-soft text-terra-deep" : "border-line hover:border-accent/60")}
              >
                {formatOhms(o)}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="mt-1 text-parchment/90">
            ¿Qué resistencia es de <b className="font-mono">{formatOhms(q.ohms)}</b>?
          </p>
          <div className="mt-2 space-y-2">
            {q.options.map((o, i) => (
              <button
                key={i}
                disabled={done}
                onClick={() => {
                  setPick(i);
                  setScore((s) => ({ ok: s.ok + +(i === correct), total: s.total + 1, streak: i === correct ? s.streak + 1 : 0 }));
                }}
                className={clsx("block w-full rounded-xl border p-1 transition", done && i === correct ? "border-accent bg-accent-soft" : done && i === pick ? "border-terra bg-terra-soft" : "border-line hover:border-accent/60")}
                aria-label={`Opción ${i + 1}: ${o.join(", ")}`}
              >
                <svg viewBox="70 50 120 50" className="h-12 w-full">
                  <ResistorArt bands={o} />
                </svg>
              </button>
            ))}
          </div>
        </>
      )}
      {done && (
        <div className={clsx("mt-3 flex gap-2 rounded-2xl px-4 py-3 text-sm", pick === correct ? "bg-accent-soft text-accent-deep" : "bg-terra-soft text-terra-deep")}>
          {pick === correct ? <Check size={18} className="shrink-0" /> : <X size={18} className="shrink-0" />}
          <span>
            {pick === correct ? "¡Correcto! " : "Casi. "}
            {explain}
          </span>
        </div>
      )}
      <button
        onClick={() => {
          setQ(makeQ());
          setPick(null);
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-medium text-accent-deep"
      >
        <RotateCcw size={14} /> {done ? "Siguiente" : "Otra"}
      </button>
    </div>
  );
}
