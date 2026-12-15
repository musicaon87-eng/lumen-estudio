"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui";
import { Slider, VisualFrame } from "./VisualFrame";

/** Puente gramos → moles → moles → gramos. */
export function StoichVisual() {
  const [step, setStep] = useState(0);
  const nodes = [
    { label: "36 g H₂O", sub: "dato" },
    { label: "2 mol H₂O", sub: "÷ 18 g/mol" },
    { label: "2 mol H₂", sub: "× 2/2 (coef.)" },
    { label: "4 g H₂", sub: "× 2 g/mol" },
  ];
  return (
    <VisualFrame
      title="El puente estequiométrico"
      controls={
        <div className="flex gap-2">
          <Button variant="secondary" className="!py-2" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            Atrás
          </Button>
          <Button className="!py-2" onClick={() => setStep((s) => Math.min(nodes.length - 1, s + 1))} disabled={step === nodes.length - 1}>
            Siguiente paso
          </Button>
        </div>
      }
      caption="2H₂O → 2H₂ + O₂: ¿cuánto H₂ se obtiene de 36 g de agua? Nunca saltes de gramos a gramos: cruza siempre por moles."
    >
      <div className="grid grid-cols-2 gap-3 p-2 sm:grid-cols-4">
        {nodes.map((n, i) => (
          <motion.div
            key={i}
            animate={{ opacity: i <= step ? 1 : 0.25, scale: i === step ? 1.04 : 1 }}
            className="rounded-xl border p-3 text-center"
            style={{ borderColor: i === step ? "rgb(var(--accent-deep))" : "rgb(var(--text) / 0.15)", background: i <= step ? "rgb(var(--accent) / 0.25)" : "transparent" }}
          >
            <p className="font-serif text-lg">{n.label}</p>
            <p className="mt-1 text-xs text-accent-deep">{n.sub}</p>
          </motion.div>
        ))}
      </div>
    </VisualFrame>
  );
}

/** Pila de llamadas de fact(n). */
export function RecursionVisual() {
  const N = 4;
  // Secuencia de eventos: push 4..0, luego pop 0..4
  const events = [...Array.from({ length: N + 1 }, (_, k) => ({ type: "push" as const, n: N - k })), ...Array.from({ length: N + 1 }, (_, k) => ({ type: "pop" as const, n: k }))];
  const [t, setT] = useState(0);
  const pushed = events.slice(0, t).filter((e) => e.type === "push").length;
  const popped = events.slice(0, t).filter((e) => e.type === "pop").length;
  const stack = Array.from({ length: pushed - popped }, (_, k) => N - k);
  const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
  const last = events[t - 1];

  return (
    <VisualFrame
      title="fact(4) y la pila de llamadas"
      controls={
        <div className="flex gap-2">
          <Button variant="secondary" className="!py-2" onClick={() => setT(0)}>
            Reiniciar
          </Button>
          <Button className="!py-2" onClick={() => setT((x) => Math.min(events.length, x + 1))} disabled={t === events.length}>
            Siguiente paso
          </Button>
        </div>
      }
      caption={
        !last
          ? "Pulsa «Siguiente paso» para llamar a fact(4)."
          : last.type === "push"
            ? last.n === 0
              ? "fact(0): ¡caso base! Devuelve 1 sin llamar a nadie más."
              : `fact(${last.n}) necesita fact(${last.n - 1}) → se apila y espera.`
            : `fact(${last.n}) termina y devuelve ${fact(last.n)} a quien la llamó.`
      }
    >
      <div className="flex min-h-[220px] flex-col-reverse items-center justify-start gap-1.5 p-3">
        <AnimatePresence>
          {stack.map((n) => (
            <motion.div
              key={n}
              layout
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="w-56 rounded-lg border px-3 py-2 text-center font-mono text-sm"
              style={{ borderColor: n === 0 ? "rgb(var(--accent-deep))" : "rgb(var(--lavender-deep))", background: n === 0 ? "rgb(var(--accent) / 0.35)" : "rgba(184,169,201,0.25)" }}
            >
              {n === 0 ? "fact(0) → 1" : `fact(${n}) = ${n} × fact(${n - 1})`}
            </motion.div>
          ))}
        </AnimatePresence>
        {t === events.length && <p className="font-serif text-xl text-accent-deep">Resultado: fact(4) = 24</p>}
      </div>
    </VisualFrame>
  );
}

/** Comparación serie vs paralelo. */
export function SeriesParallelVisual() {
  const [mode, setMode] = useState<"serie" | "paralelo">("serie");
  const [r1, setR1] = useState(100);
  const [r2, setR2] = useState(100);
  const req = mode === "serie" ? r1 + r2 : (r1 * r2) / (r1 + r2);
  return (
    <VisualFrame
      title="Resistencia equivalente"
      controls={
        <>
          <div className="flex gap-2">
            {(["serie", "paralelo"] as const).map((m) => (
              <Button key={m} variant={mode === m ? "primary" : "secondary"} className="!py-2 capitalize" onClick={() => setMode(m)}>
                {m}
              </Button>
            ))}
          </div>
          <Slider label="R₁" value={r1} min={10} max={300} step={10} onChange={setR1} display={`${r1} Ω`} />
          <Slider label="R₂" value={r2} min={10} max={300} step={10} onChange={setR2} display={`${r2} Ω`} />
        </>
      }
      caption={
        <p>
          R_eq = <span className="font-mono text-accent-deep">{req.toFixed(1)} Ω</span>{" "}
          {mode === "paralelo" ? `— menor que la menor (${Math.min(r1, r2)} Ω): más caminos, menos resistencia.` : "— los obstáculos se suman."}
        </p>
      }
    >
      <svg viewBox="0 0 320 160" className="w-full">
        <g stroke="rgb(var(--accent-deep))" strokeOpacity={0.6} strokeWidth={2.5} fill="none">
          {mode === "serie" ? (
            <>
              <path d="M 20 80 L 70 80" />
              <path d="M 130 80 L 190 80" />
              <path d="M 250 80 L 300 80" />
            </>
          ) : (
            <>
              <path d="M 20 80 L 80 80 L 80 40 L 130 40" />
              <path d="M 80 80 L 80 120 L 130 120" />
              <path d="M 190 40 L 240 40 L 240 120 L 190 120" />
              <path d="M 240 80 L 300 80" />
            </>
          )}
        </g>
        {(mode === "serie"
          ? [
              { x: 70, y: 80, label: `R₁ ${r1}Ω` },
              { x: 190, y: 80, label: `R₂ ${r2}Ω` },
            ]
          : [
              { x: 130, y: 40, label: `R₁ ${r1}Ω` },
              { x: 130, y: 120, label: `R₂ ${r2}Ω` },
            ]
        ).map((res, k) => (
          <g key={k}>
            <path
              d={`M ${res.x} ${res.y} l 5 -8 l 10 16 l 10 -16 l 10 16 l 10 -16 l 10 16 l 5 -8`}
              fill="none"
              stroke="rgb(var(--terra-deep))"
              strokeWidth={2.5}
            />
            <text x={res.x + 30} y={res.y - 14} fontSize={11} fill="rgb(var(--text))" textAnchor="middle">
              {res.label}
            </text>
          </g>
        ))}
      </svg>
    </VisualFrame>
  );
}
