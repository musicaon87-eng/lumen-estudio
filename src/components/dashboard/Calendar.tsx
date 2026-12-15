"use client";

import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toKey, todayKey } from "@/lib/dates";

export interface DayMarks {
  exam?: boolean;
  study?: boolean;
  planned?: boolean;
  journal?: boolean;
}

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const WEEK = ["L", "M", "X", "J", "V", "S", "D"];

export const LEGEND = [
  { key: "exam", label: "Examen", color: "rgb(var(--terra-deep))" },
  { key: "planned", label: "Sesión del plan", color: "rgb(var(--accent-deep))" },
  { key: "study", label: "Estudiaste", color: "rgb(var(--accent-deep))" },
  { key: "journal", label: "Diario", color: "rgb(var(--lavender-deep))" },
] as const;

/** Calendario mensual (semana inicia en lunes) con marcas por día. */
export function Calendar({ marks, selected, onSelect }: { marks: Record<string, DayMarks>; selected: string; onSelect: (k: string) => void }) {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const today = todayKey();
  const offset = (cursor.getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1;
    return day >= 1 && day <= daysInMonth ? new Date(cursor.getFullYear(), cursor.getMonth(), day) : null;
  });
  const move = (n: number) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + n, 1));

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="font-serif text-xl">
          {MONTHS[cursor.getMonth()]} <span className="text-parchment-faint">{cursor.getFullYear()}</span>
        </p>
        <div className="flex gap-1">
          <button onClick={() => move(-1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-parchment/10" aria-label="Mes anterior">
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => {
              const d = new Date();
              setCursor(new Date(d.getFullYear(), d.getMonth(), 1));
              onSelect(today);
            }}
            className="rounded-full px-3 text-xs text-accent-deep hover:bg-parchment/10"
          >
            Hoy
          </button>
          <button onClick={() => move(1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-parchment/10" aria-label="Mes siguiente">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[0.7rem] text-parchment-faint">
        {WEEK.map((w) => (
          <span key={w} className="py-1">
            {w}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const k = toKey(d);
          const m = marks[k] ?? {};
          const isSel = k === selected;
          return (
            <button
              key={k}
              onClick={() => onSelect(k)}
              aria-label={`${d.getDate()} ${MONTHS[d.getMonth()]}${m.exam ? ", examen" : ""}`}
              aria-pressed={isSel}
              className={clsx(
                "relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition",
                isSel ? "bg-accent text-[#1F1F1F]" : m.exam ? "bg-terra/35" : "hover:bg-parchment/10",
                k === today && !isSel && "ring-1 ring-accent/70",
                k < today && !isSel && "text-parchment-dim",
              )}
            >
              {d.getDate()}
              <span className="absolute bottom-1 flex gap-0.5">
                {LEGEND.filter((l) => l.key !== "exam" && m[l.key]).map((l) => (
                  <span key={l.key} className="h-1 w-1 rounded-full" style={{ background: isSel ? "rgb(var(--ink))" : l.color }} />
                ))}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.7rem] text-parchment-dim">
        {LEGEND.map((l) => (
          <span key={l.key} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: l.color }} /> {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}
