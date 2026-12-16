"use client";

import clsx from "clsx";
import { useState } from "react";
import { FrontPanel } from "./FrontPanel";
import { BlockFlow, CrtDiagram } from "./HowItWorks";
import { ScreenQuiz } from "./ScreenQuiz";
import { OscSimulator } from "./Simulator";
import { OscTypes } from "./Types";

const TABS = [
  ["simulador", "Pruébalo"],
  ["panel", "Qué es cada cosa"],
  ["funciona", "Cómo funciona"],
  ["tipos", "Tipos"],
  ["leer", "Leer la pantalla"],
] as const;
type Tab = (typeof TABS)[number][0];

/** Sección completa del osciloscopio en el taller de circuitos. */
export function Osciloscopio() {
  const [tab, setTab] = useState<Tab>("simulador");
  return (
    <div className="space-y-4">
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl bg-surface-2 p-1.5" role="tablist" aria-label="Partes del osciloscopio">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={clsx("shrink-0 rounded-xl px-3.5 py-2 text-sm transition", tab === id ? "bg-surface font-semibold text-parchment shadow-soft" : "text-parchment-dim hover:text-parchment")}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "simulador" && <OscSimulator />}
      {tab === "panel" && <FrontPanel />}
      {tab === "funciona" && (
        <div className="space-y-4">
          <BlockFlow />
          <CrtDiagram />
        </div>
      )}
      {tab === "tipos" && <OscTypes />}
      {tab === "leer" && <ScreenQuiz />}
    </div>
  );
}
