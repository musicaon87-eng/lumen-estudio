"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/lib/store";

const SCENE_BG: Record<string, string> = { amanecer: "#EFE8EC", mediodia: "#E4EAF2", atardecer: "#F3E6DE", noche: "#0A0E22" };

/** Aplica al <html> la escena elegida (su paleta manda en toda la app; la noche es oscura), y por debajo el tono y el acento. */
export function ThemeSync() {
  const accent = useApp((s) => s.accentName);
  const tone = useApp((s) => s.tone) ?? "calida";
  const scene = useApp((s) => s.scene) ?? "mediodia";

  const animations = useApp((s) => s.animations) ?? true;
  useEffect(() => {
    document.documentElement.classList.toggle("no-anim", !animations);
  }, [animations]);

  const prevScene = useRef<string | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    // Transición de colores solo cuando la persona cambia de escena (no al cargar).
    let timer: number | undefined;
    if (prevScene.current && prevScene.current !== scene) {
      root.classList.add("scene-switching");
      timer = window.setTimeout(() => root.classList.remove("scene-switching"), 1300);
    }
    prevScene.current = scene;
    root.classList.toggle("dark", scene === "noche");
    root.dataset.accent = accent;
    root.dataset.tone = tone;
    root.dataset.scene = scene;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", SCENE_BG[scene] ?? "#E4EAF2");
    return () => window.clearTimeout(timer);
  }, [accent, tone, scene]);

  return null;
}

/** Script en <head>: aplica el tema guardado antes del primer pintado (evita parpadeo). */
export const themeInitScript = `(function(){try{var s=JSON.parse(localStorage.getItem('lumen')||'{}').state||{};var sc=s.scene||'mediodia';var r=document.documentElement;if(sc==='noche')r.classList.add('dark');r.dataset.scene=sc;if(s.animations===false)r.classList.add('no-anim');r.dataset.accent=s.accentName||'verde';r.dataset.tone=s.tone||'calida';}catch(e){}})();`;
