"use client";

import { Flame } from "lucide-react";
import { addDays, computeStreak, toKey } from "@/lib/dates";
import { useApp } from "@/lib/store";

export function StreakBadge() {
  const log = useApp((s) => s.studyLog);
  const streak = computeStreak(log);
  const week = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i - 6));
  return (
    <div className="card flex items-center gap-4 p-4">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-terra-deep to-accent">
        <Flame className="text-parchment" fill="currentColor" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-serif text-2xl leading-none">
          {streak} {streak === 1 ? "día" : "días"}
        </p>
        <p className="mt-1 text-xs text-parchment-dim">{streak ? "de racha. ¡No la rompas!" : "Estudia hoy para empezar tu racha"}</p>
        <div className="mt-2 flex gap-1">
          {week.map((d) => {
            const k = toKey(d);
            return (
              <span
                key={k}
                title={k}
                className="grid h-6 flex-1 place-items-center rounded-md text-[0.6rem]"
                style={{ background: k in log ? "rgb(var(--accent) / 0.55)" : "rgb(var(--text) / 0.07)" }}
              >
                {"DLMMJVS"[d.getDay()]}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
