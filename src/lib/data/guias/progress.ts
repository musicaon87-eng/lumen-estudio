"use client";

import { useEffect, useState } from "react";

/** Progreso de las guías en localStorage («lumen-guias»). */
export interface GuideProgress {
  best: number; // 0–1
  attempts: number;
  completed: boolean; // mejor puntaje ≥ 80 %
  lastAt?: string;
}

const KEY = "lumen-guias";
const EVT = "lumen-guias-change";

export function readGuideProgress(): Record<string, GuideProgress> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveGuideScore(id: string, score: number) {
  const all = readGuideProgress();
  const prev = all[id] ?? { best: 0, attempts: 0, completed: false };
  const best = Math.max(prev.best, score);
  all[id] = { best, attempts: prev.attempts + 1, completed: best >= 0.8, lastAt: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* almacenamiento no disponible */
  }
  window.dispatchEvent(new Event(EVT));
  return all[id];
}

export function useGuideProgress() {
  const [p, setP] = useState<Record<string, GuideProgress>>({});
  useEffect(() => {
    const load = () => setP(readGuideProgress());
    load();
    window.addEventListener(EVT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(EVT, load);
      window.removeEventListener("storage", load);
    };
  }, []);
  return p;
}
