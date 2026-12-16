"use client";

import clsx from "clsx";
import { Check, RotateCcw, X } from "lucide-react";
import { useMemo, useState } from "react";
import { COLORS, DIGITS, MULTS, TOLS, bandsFor, byName, capacitorCode, formatOhms, parseOhms, resistorValue } from "@/lib/taller/codes";
import { LedArt, ResistorArt } from "./RealViews";

/* ---------------------------------------------------------------- resistencias */
export function ResistorCalculator() {
  const [five, setFive] = useState(false);
  const [bands4, setBands4] = useState(["Rojo", "Rojo", "Marrón", "Dorado"]);
  const [bands5, setBands5] = useState(["Marrón", "Negro", "Negro", "Rojo", "Marrón"]);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const bands = five ? bands5 : bands4;
  const setBands = five ? setBands5 : setBands4;
  const { ohms, tol } = resistorValue(bands);
  const n = bands.length;
  const role = (i: number) => (i === n - 1 ? "tol" : i === n - 2 ? "mult" : "digit");
  const options = role(active) === "digit" ? DIGITS.filter((c) => !(active === 0 && c.digit === 0)) : role(active) === "mult" ? MULTS : TOLS;
  const roleName = { digit: `Cifra ${active + 1}`, mult: "Multiplicador", tol: "Tolerancia" }[role(active)];

  const reverse = useMemo(() => {
    const v = parseOhms(query);
    if (v === null) return null;
    const b = bandsFor(v, five);
    return { v, b };
  }, [query, five]);

  return (
    <div className="card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-xl">Código de colores</h3>
        <div className="inline-flex rounded-full border border-line p-1 text-sm">
          {[false, true].map((f) => (
            <button
              key={String(f)}
              onClick={() => {
                setFive(f);
                setActive(0);
              }}
              className={clsx("rounded-full px-3 py-1", five === f ? "bg-accent text-on-accent" : "text-parchment-dim")}
            >
              {f ? "5 bandas" : "4 bandas"}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-ink p-2">
        <svg viewBox="40 30 180 90" className="h-auto w-full">
          <ResistorArt bands={bands} />
          {/* zonas táctiles sobre cada banda */}
          {(n === 5 ? [96, 108, 120, 132, 160] : [98, 112, 126, 160]).map((x, i) => (
            <rect key={i} x={x - 3} y={50} width={14} height={50} fill="transparent" stroke={active === i ? "rgb(var(--accent-deep))" : "transparent"} strokeWidth={1.5} rx={3} onClick={() => setActive(i)} style={{ cursor: "pointer" }} />
          ))}
        </svg>
      </div>

      <div className="mt-3 flex gap-1.5">
        {bands.map((b, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={clsx("flex flex-1 flex-col items-center gap-1 rounded-xl border px-1 py-2 text-[0.68rem] transition", active === i ? "border-accent bg-accent-soft" : "border-line")}
          >
            <span className="h-4 w-4 rounded-full border border-black/15" style={{ background: byName(b).hex }} />
            {i === n - 1 ? "Tol." : i === n - 2 ? "×" : `${i + 1}ª`}
          </button>
        ))}
      </div>

      <p className="mb-2 mt-4 text-sm text-parchment-dim">Elige el color de: <b className="text-parchment">{roleName}</b></p>
      <div className="flex flex-wrap gap-2">
        {options.map((c) => (
          <button
            key={c.name}
            onClick={() => {
              const next = [...bands];
              next[active] = c.name;
              setBands(next);
              if (active < n - 1) setActive(active + 1);
            }}
            className={clsx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs", bands[active] === c.name ? "border-accent bg-accent-soft font-semibold" : "border-line")}
          >
            <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ background: c.hex }} />
            {c.name}
            <span className="text-parchment-faint">{role(active) === "digit" ? c.digit : role(active) === "mult" ? `×${c.mult! >= 1000 ? formatOhms(c.mult!).replace(" Ω", "").replace("Ω", "") : c.mult}` : `±${c.tol}%`}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-accent-soft px-4 py-3">
        <p className="text-sm text-accent-deep">Valor</p>
        <p className="font-serif text-3xl text-parchment">
          {formatOhms(ohms)} <span className="text-lg text-parchment-dim">±{tol} %</span>
        </p>
        <p className="mt-1 text-xs text-parchment-dim">
          {bands
            .slice(0, n - 2)
            .map((b) => byName(b).digit)
            .join("")}{" "}
          × {byName(bands[n - 2]).mult} = {ohms} Ω · rango real: {formatOhms(ohms * (1 - tol / 100))} a {formatOhms(ohms * (1 + tol / 100))}
        </p>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <label className="block text-sm font-medium" htmlFor="ohm-q">
          Al revés: escribe un valor y te digo sus colores
        </label>
        <input id="ohm-q" className="input mt-2" placeholder="Ej.: 220, 4.7k, 4k7, 1M" value={query} onChange={(e) => setQuery(e.target.value)} />
        {query && (
          <div className="mt-3">
            {!reverse ? (
              <p className="text-sm text-terra-deep">No entiendo ese valor. Prueba con 330, 10k o 2.2M.</p>
            ) : !reverse.b ? (
              <p className="text-sm text-terra-deep">{formatOhms(reverse.v)} no se puede escribir con {five ? "3" : "2"} cifras exactas. {five ? "" : "Prueba con 5 bandas."}</p>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex gap-1">
                  {reverse.b.map((b, i) => (
                    <span key={i} className="flex flex-col items-center gap-1 text-[0.65rem] text-parchment-dim">
                      <span className="h-8 w-4 rounded-sm border border-black/15" style={{ background: byName(b).hex }} />
                      {b}
                    </span>
                  ))}
                  <span className="flex flex-col items-center gap-1 text-[0.65rem] text-parchment-dim">
                    <span className="h-8 w-4 rounded-sm border border-black/15" style={{ background: byName("Dorado").hex }} />
                    tol.
                  </span>
                </div>
                <button
                  className="rounded-full border border-line px-3 py-1.5 text-sm text-accent-deep"
                  onClick={() => {
                    setBands([...reverse.b!, five ? "Marrón" : "Dorado"]);
                    setActive(0);
                  }}
                >
                  Pintar la resistencia
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- capacitores */
export function CapacitorReader() {
  const [code, setCode] = useState("104");
  const r = capacitorCode(code);
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">Código de capacitores cerámicos</h3>
      <p className="mt-1 text-sm text-parchment-dim">Las 2 primeras cifras son el número y la 3ª, cuántos ceros agregar. El resultado está en picofaradios (pF).</p>
      <div className="mt-4 flex items-center gap-4">
        <svg viewBox="96 24 68 80" className="h-24 w-20 shrink-0">
          <path d="M120 92 L116 104 M140 92 L144 104" stroke="#b9bcc0" strokeWidth={3} />
          <path d="M100 60 Q100 28 130 28 Q160 28 160 60 Q160 96 130 96 Q100 96 100 60 Z" fill="#e8a33b" />
          <text x={130} y={67} textAnchor="middle" fontSize={code.length > 3 ? 12 : 15} fontWeight={800} fill="#6b3d0a">
            {code.toUpperCase().slice(0, 4) || "?"}
          </text>
        </svg>
        <div className="flex-1">
          <input className="input font-mono text-lg" value={code} maxLength={4} onChange={(e) => setCode(e.target.value.replace(/[^0-9a-zA-Z]/g, ""))} aria-label="Código del capacitor" />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["104", "103", "473", "22", "105K"].map((c) => (
              <button key={c} onClick={() => setCode(c)} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs">
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className={clsx("mt-4 rounded-2xl px-4 py-3", r ? "bg-accent-soft text-parchment" : "bg-terra-soft text-terra-deep")}>
        {r ? (
          <>
            <span className="font-mono text-sm text-accent-deep">
              {code.slice(0, 2)} {code.length >= 3 && /\d/.test(code[2]) ? `+ ${"0".repeat(Number(code[2]))}` : ""} pF
            </span>
            <span className="block font-serif text-xl">{r.text}</span>
          </>
        ) : (
          "Escribe 2 o 3 cifras, con una letra opcional (J, K, M)."
        )}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- LED quiz */
const QUIZ = [
  { mirror: false, ask: "anodo" as const },
  { mirror: true, ask: "catodo" as const },
  { mirror: true, ask: "anodo" as const },
  { mirror: false, ask: "catodo" as const },
];

export function LedQuiz() {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<"left" | "right" | null>(null);
  const [score, setScore] = useState(0);
  const q = QUIZ[i % QUIZ.length];
  // Sin espejo: cátodo (pata corta) a la izquierda, ánodo (larga) a la derecha.
  const correct: "left" | "right" = (q.ask === "anodo") !== q.mirror ? "right" : "left";
  const done = answer !== null;
  return (
    <div className="card p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="font-serif text-xl">¿Cuál es la pata…?</h3>
        <span className="text-sm text-parchment-dim">Aciertos: {score}</span>
      </div>
      <p className="mt-1 text-parchment/90">
        Toca la pata del <b className={q.ask === "anodo" ? "text-terra-deep" : "text-sky-deep"}>{q.ask === "anodo" ? "ánodo (+)" : "cátodo (−)"}</b>.
      </p>
      <div className="relative mx-auto mt-2 max-w-[220px]">
        <svg viewBox="96 14 68 134" className="h-56 w-full" style={{ transform: q.mirror ? "scaleX(-1)" : undefined }}>
          <LedArt color={i % 2 ? "#2f9e5a" : "#e0383a"} />
        </svg>
        {(["left", "right"] as const).map((side) => (
          <button
            key={side}
            disabled={done}
            onClick={() => {
              setAnswer(side);
              if (side === correct) setScore((s) => s + 1);
            }}
            aria-label={side === "left" ? "Pata izquierda" : "Pata derecha"}
            className={clsx(
              "absolute bottom-0 top-[58%] w-1/2 rounded-xl transition",
              side === "left" ? "left-0" : "right-0",
              done && side === correct && "bg-accent/25 ring-2 ring-accent",
              done && side === answer && side !== correct && "bg-terra/25 ring-2 ring-terra",
              !done && "hover:bg-parchment/5",
            )}
          />
        ))}
      </div>
      {done && (
        <div className={clsx("mt-3 flex gap-2 rounded-2xl px-4 py-3 text-sm", answer === correct ? "bg-accent-soft text-accent-deep" : "bg-terra-soft text-terra-deep")}>
          {answer === correct ? <Check size={18} className="shrink-0" /> : <X size={18} className="shrink-0" />}
          <span>
            {answer === correct ? "¡Bien! " : "Casi. "}
            {q.ask === "anodo" ? "El ánodo es la pata más larga." : "El cátodo es la pata corta, del lado plano de la cápsula."}
          </span>
        </div>
      )}
      <button
        onClick={() => {
          setI((x) => x + 1);
          setAnswer(null);
        }}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-deep"
      >
        <RotateCcw size={14} /> Otro LED
      </button>
    </div>
  );
}

export const _colorsForTests = COLORS;
