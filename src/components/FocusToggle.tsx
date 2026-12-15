"use client";

import { Focus } from "lucide-react";
import { useApp } from "@/lib/store";

/** Botón para activar el Modo enfoque (oculta menús y navegación). */
export function FocusToggle() {
  const focusMode = useApp((s) => s.focusMode);
  const setFocusMode = useApp((s) => s.setFocusMode);
  if (focusMode) return null;
  return (
    <button
      onClick={() => setFocusMode(true)}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-parchment-dim transition hover:border-accent hover:text-accent-deep"
    >
      <Focus size={16} /> Modo enfoque
    </button>
  );
}
