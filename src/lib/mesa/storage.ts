"use client";

import type { MEl } from "./types";

const KEY = "lumen-mesa";

export interface SheetState {
  elements: MEl[];
  step: number;
}

type Store = Record<string, SheetState>;

function read(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

export function loadSheet(id: string): SheetState {
  return read()[id] ?? { elements: [], step: 0 };
}

export function saveSheet(id: string, state: SheetState) {
  try {
    const all = read();
    all[id] = state;
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* sin almacenamiento disponible */
  }
}

export const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
