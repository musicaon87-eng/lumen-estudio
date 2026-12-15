"use client";

import clsx from "clsx";
import { AlertTriangle, CheckCircle2, Flame, Info } from "lucide-react";

export type DiagLevelUI = "ok" | "info" | "warn" | "burn";
export const DIAG_STYLE: Record<DiagLevelUI, { icon: typeof Info; cls: string }> = {
  ok: { icon: CheckCircle2, cls: "border-accent/50 bg-accent-soft text-accent-deep" },
  info: { icon: Info, cls: "border-sky/40 bg-sky-soft text-sky-deep" },
  warn: { icon: AlertTriangle, cls: "border-[#d9b45a]/60 bg-[#f8efd6] text-[#7a5a12] dark:bg-[#3e3522] dark:text-[#ecd08a]" },
  burn: { icon: Flame, cls: "border-terra/60 bg-terra-soft text-terra-deep" },
};

/** Tarjetas de diagnóstico: ¿funciona? ¿se quema? ¿por qué? */
export function DiagnosisList({ items, onPick }: { items: { level: DiagLevelUI; title: string; text: string; suggestion?: string; partId?: string }[]; onPick?: (id: string) => void }) {
  return (
    <ul className="space-y-2" data-testid="diagnostico">
      {items.map((f, i) => {
        const L = DIAG_STYLE[f.level];
        return (
          <li key={i}>
            <button type="button" onClick={() => f.partId && onPick?.(f.partId)} className={clsx("flex w-full gap-3 rounded-2xl border p-3 text-left text-sm", L.cls)}>
              <L.icon size={18} className="mt-0.5 shrink-0" />
              <span>
                <b className="block">{f.title}</b>
                <span className="block text-parchment/90">{f.text}</span>
                {f.suggestion && (
                  <span className="mt-1 block">
                    <b>Sugerencia:</b> <span className="text-parchment/90">{f.suggestion}</span>
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
