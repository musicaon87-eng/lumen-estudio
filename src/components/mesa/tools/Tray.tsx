"use client";

import clsx from "clsx";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { TRAY, type TrayKind } from "@/lib/mesa/instruments";

const ALL: TrayKind[] = ["regla", "escuadra", "cartabon", "transportador", "compas", "portaminas", "goma"];

/** Icono simple de cada objeto del estuche. */
export function TrayIcon({ kind, size = 30 }: { kind: TrayKind; size?: number }) {
  const s = { width: size, height: size, viewBox: "0 0 32 32", "aria-hidden": true } as const;
  switch (kind) {
    case "regla":
      return (
        <svg {...s}>
          <rect x="2" y="11" width="28" height="10" rx="1.5" fill="#D9EAF3" stroke="#6F9CB6" strokeWidth="1" />
          {[5, 8, 11, 14, 17, 20, 23, 26].map((x, i) => (
            <line key={x} x1={x} y1="11" x2={x} y2={i % 2 ? 14 : 16} stroke="#23394A" strokeWidth="0.8" />
          ))}
        </svg>
      );
    case "escuadra":
      return (
        <svg {...s}>
          <path d="M4 28 L28 28 L4 4 Z M9 23 L18 23 L9 14 Z" fill="#DCEFE6" fillRule="evenodd" stroke="#6EA58E" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case "cartabon":
      return (
        <svg {...s}>
          <path d="M4 26 L29 26 L4 10 Z M9 22 L18 22 L9 16.5 Z" fill="#F4E4D3" fillRule="evenodd" stroke="#C08B5C" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case "transportador":
      return (
        <svg {...s}>
          <path d="M3 24 A13 13 0 0 1 29 24 Z" fill="#E3E0F2" stroke="#8B80BD" strokeWidth="1" />
          <path d="M9 24 A7 7 0 0 1 23 24" fill="none" stroke="#8B80BD" strokeWidth="0.8" />
          <line x1="16" y1="24" x2="16" y2="12" stroke="#2C2650" strokeWidth="0.8" />
        </svg>
      );
    case "compas":
      return (
        <svg {...s}>
          <path d="M16 6 L8 28 M16 6 L24 28" stroke="#8D949E" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="6" r="2.6" fill="#4B5260" />
          <line x1="22.6" y1="24" x2="24" y2="28" stroke="#2B2D33" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "portaminas":
      return (
        <svg {...s}>
          <path d="M7 25 L23 9 L26 12 L10 28 Z" fill="#E9C46A" stroke="#9A7B2F" strokeWidth="0.8" />
          <path d="M7 25 L10 28 L5 30 Z" fill="#2B2D33" />
          <rect x="22" y="5" width="5" height="4" transform="rotate(45 24.5 7)" fill="#8D949E" />
        </svg>
      );
    case "goma":
      return (
        <svg {...s}>
          <rect x="5" y="11" width="22" height="11" rx="2" transform="rotate(-18 16 16.5)" fill="#F2B8B5" stroke="#B5655F" strokeWidth="0.8" />
          <rect x="5" y="11" width="9" height="11" rx="2" transform="rotate(-18 16 16.5)" fill="#7BA3C9" />
        </svg>
      );
  }
}

/**
 * Estuche: primero las herramientas que pide el ejercicio; el resto, plegado.
 * Tocar un instrumento lo pone sobre la hoja (o lo guarda si ya está); el portaminas y la goma activan su herramienta.
 */
export function Tray({ needed, placed, active, onPick }: { needed: TrayKind[]; placed: Set<TrayKind>; active: TrayKind | null; onPick: (k: TrayKind) => void }) {
  const [more, setMore] = useState(false);
  const rest = ALL.filter((k) => !needed.includes(k));
  const chip = (k: TrayKind) => {
    const on = placed.has(k) || active === k;
    return (
      <button
        key={k}
        onClick={() => onPick(k)}
        aria-pressed={on}
        title={TRAY[k].use}
        className={clsx(
          "relative flex h-[60px] w-[68px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border text-[0.66rem] font-medium transition",
          on ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim hover:text-parchment",
        )}
      >
        <TrayIcon kind={k} size={28} />
        {TRAY[k].short}
        {on && (
          <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-accent text-on-accent">
            <Check size={10} strokeWidth={3} />
          </span>
        )}
      </button>
    );
  };
  return (
    <div className="rounded-2xl border border-line bg-surface-2/70 p-2">
      <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
        <p className="text-xs font-semibold text-parchment">Estuche · herramientas para este ejercicio</p>
        {rest.length > 0 && (
          <button onClick={() => setMore((m) => !m)} className="inline-flex items-center gap-1 text-xs text-parchment-dim hover:text-parchment" aria-expanded={more}>
            {more ? "Menos" : `Más (${rest.length})`} <ChevronDown size={13} className={clsx("transition", more && "rotate-180")} />
          </button>
        )}
      </div>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
        {needed.map(chip)}
        {more && rest.length > 0 && <span className="mx-0.5 w-px shrink-0 self-stretch bg-line" aria-hidden />}
        {more && rest.map(chip)}
      </div>
      <p className="mt-1.5 px-1 text-[0.7rem] leading-snug text-parchment-faint">Toca para ponerlo en la hoja. Arrástralo para moverlo; gíralo con el asa ⟳ o con dos dedos.</p>
    </div>
  );
}
