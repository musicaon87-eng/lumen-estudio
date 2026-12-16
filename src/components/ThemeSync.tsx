"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";

/** Aplica el modo (claro/oscuro/sistema), la temperatura (cálida/fría) y la paleta de acento elegidos al elemento <html>. */
export function ThemeSync() {
  const mode = useApp((s) => s.themeMode);
  const accent = useApp((s) => s.accentName);
  const tone = useApp((s) => s.tone) ?? "calida";

  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = mode === "dark" || (mode === "system" && mq.matches);
      root.classList.toggle("dark", dark);
      root.dataset.accent = accent;
      root.dataset.tone = tone;
      const warm = tone === "calida";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? (warm ? "#1B1815" : "#15181C") : warm ? "#EAE2D6" : "#E2E7EC");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [mode, accent, tone]);

  return null;
}

/** Script en <head>: aplica el tema guardado antes del primer pintado (evita parpadeo). */
export const themeInitScript = `(function(){try{var s=JSON.parse(localStorage.getItem('lumen')||'{}').state||{};var m=s.themeMode||'light';var d=m==='dark'||(m==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');document.documentElement.dataset.accent=s.accentName||'verde';document.documentElement.dataset.tone=s.tone||'calida';}catch(e){}})();`;
