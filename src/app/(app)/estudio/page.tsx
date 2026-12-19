"use client";

import { DailyQuote } from "@/components/DailyQuote";
import { FocusToggle } from "@/components/FocusToggle";
import { StreakBadge } from "@/components/StreakBadge";
import { PomodoroTimer } from "@/components/study/PomodoroTimer";
import { AmbientPlayer } from "@/components/study/AmbientPlayer";
import Link from "next/link";
import { Presentation } from "lucide-react";
import { todayKey } from "@/lib/dates";
import { useApp } from "@/lib/store";

export default function Estudio() {
  const minutesToday = useApp((s) => s.studyLog[todayKey()] ?? 0);
  const focusMode = useApp((s) => s.focusMode);
  return (
    <div className="mx-auto max-w-xl space-y-5">
      {!focusMode && <DailyQuote compact />}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Sesión de estudio</h1>
        <FocusToggle />
      </div>
      <PomodoroTimer />
      <AmbientPlayer compact={focusMode} />
      {!focusMode && (
        <>
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <p className="text-xs text-parchment-dim">Hoy</p>
          <p className="font-serif text-3xl">
            {minutesToday} <span className="text-base text-parchment-dim">min</span>
          </p>
        </div>
        <div className="card p-4 text-sm text-parchment-dim">Cada minuto de enfoque cuenta para tu racha diaria.</div>
      </div>
      <StreakBadge />
      <Link href="/exposicion" className="card flex items-center gap-4 p-4 transition hover:-translate-y-0.5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
          <Presentation size={22} />
        </span>
        <div>
          <p className="font-serif text-xl">¿Tienes una <em>exposición</em>?</p>
          <p className="text-sm text-parchment-dim">Ordénala, mide el tiempo, ensáyala y calma los nervios.</p>
        </div>
      </Link>
        </>
      )}
    </div>
  );
}
