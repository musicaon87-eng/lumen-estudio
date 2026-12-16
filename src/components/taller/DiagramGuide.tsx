"use client";

import clsx from "clsx";
import { BookOpen, CircuitBoard, Link2, Shapes } from "lucide-react";
import { useState } from "react";
import { solve } from "@/lib/taller/circuit";
import { Schematic } from "./Circuits";
import { RealView } from "./RealViews";
import { CircuitReader } from "./diagramas/CircuitReader";
import { ReadingTips } from "./diagramas/ReadingTips";
import { SymbolGallery } from "./diagramas/SymbolGallery";
import type { SymStyle } from "./diagramas/SymbolLib";

const PARTS = [
  { id: "bateria", name: "Batería", note: "Placas paralelas: la larga es +." },
  { id: "interruptor", name: "Interruptor", note: "La «compuerta» abierta corta el paso." },
  { id: "resistencia", name: "Resistencia", note: "Rectángulo (IEC) o zigzag (ANSI)." },
  { id: "led", name: "LED", note: "Triángulo + barra; las flechas son la luz." },
] as const;

/** Relaciona cada símbolo del esquema con el componente real (toca uno y se resaltan ambos). */
function Pairing() {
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

const TABS = [
  { id: "circuitos", label: "Circuitos para leer", icon: CircuitBoard },
  { id: "simbolos", label: "Símbolos", icon: Shapes },
  { id: "reglas", label: "Reglas de lectura", icon: BookOpen },
  { id: "pareja", label: "Símbolo ↔ real", icon: Link2 },
] as const;

export function DiagramGuide() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("circuitos");
  const [style, setStyle] = useState<SymStyle>("iec");
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 no-scrollbar" role="tablist" aria-label="Cómo leer un diagrama">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={clsx("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition", tab === t.id ? "border-transparent bg-accent text-on-accent" : "border-line bg-surface hover:border-accent/50")}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>
        {(tab === "circuitos" || tab === "simbolos") && (
          <div className="inline-flex rounded-full border border-line bg-surface p-1 text-sm" role="group" aria-label="Norma de símbolos">
            {(["iec", "ansi"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                aria-pressed={style === s}
                className={clsx("rounded-full px-3 py-1 font-medium", style === s ? "bg-accent text-on-accent" : "text-parchment-dim")}
                title={s === "iec" ? "Norma europea/latinoamericana" : "Norma de EE. UU."}
              >
                {s === "iec" ? "IEC" : "ANSI"}
              </button>
            ))}
          </div>
        )}
      </div>
      {tab === "circuitos" && <CircuitReader style={style} />}
      {tab === "simbolos" && <SymbolGallery style={style} />}
      {tab === "reglas" && <ReadingTips />}
      {tab === "pareja" && <Pairing />}
    </div>
  );
}
