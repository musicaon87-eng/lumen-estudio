"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";

/** Evita parpadeos/hydration mismatch: el estado persistido solo existe en el cliente. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (useApp.persist.hasHydrated()) setHydrated(true);
    return useApp.persist.onFinishHydration(() => setHydrated(true));
  }, []);
  return hydrated;
}
