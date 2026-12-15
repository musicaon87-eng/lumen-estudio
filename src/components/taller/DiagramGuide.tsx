"use client";

import clsx from "clsx";
import { useState } from "react";
import { solve } from "@/lib/taller/circuit";
import { Schematic } from "./Circuits";
import { RealView } from "./RealViews";

const PARTS = [
  { id: "bateria", name: "Batería", note: "Placas paralelas: la larga es +." },
  { id: "interruptor", name: "Interruptor", note: "La «compuerta» abierta corta el paso." },
  { id: "resistencia", name: "Resistencia", note: "Rectángulo (IEC) o zigzag (ANSI)." },
  { id: "led", name: "LED", note: "Triángulo + barra; las flechas son la luz." },
] as const;

/** Relaciona cada símbolo del esquema con el componente real (toca uno y se resaltan ambos). */
export function DiagramGuide() {
  const [hl, setHl] = useState<string>("led");
  const s = { V: 9, R: 330, on: true, parallel: false, pot: 0 };
  return (
    <div className="card grid gap-4 p-4 md:grid-cols-[1.2fr_1fr]">
      <div className="rounded-2xl bg-ink p-2">
        <Schematic id="led" s={s} r={solve("led", s)} hl={hl} onPick={setHl} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {PARTS.map((p) => (
          <button
            key={p.id}
            onClick={() => setHl(p.id)}
            onMouseEnter={() => setHl(p.id)}
            aria-pressed={hl === p.id}
            className={clsx("rounded-2xl border p-2 text-left transition", hl === p.id ? "border-accent bg-accent-soft" : "border-line hover:border-accent/50")}
          >
            <span className="block rounded-xl bg-ink">
              <RealView id={p.id} />
            </span>
            <span className={clsx("mt-1 block text-sm font-semibold", hl === p.id && "text-accent-deep")}>{p.name}</span>
            <span className="block text-xs text-parchment-dim">{p.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
