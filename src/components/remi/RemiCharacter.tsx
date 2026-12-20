"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Remi de cuerpo entero con expresiones. Usa el dibujo original del usuario (public/remi/remi-personaje.svg,
 * con sus estados idle · wink · focus · party) pegado en línea para poder cambiarle la cara, y le suma
 * estados propios (feliz, saluda, habla, señala, sorprendido) definidos en globals.css (.remi-char …).
 * El dibujo se descarga una sola vez y no forma parte del código.
 */
export type RemiMood = "idle" | "happy" | "wave" | "talk" | "point" | "point-up" | "point-down" | "wink" | "focus" | "party" | "surprised";
/** Poses: movimiento de todo el cuerpo alrededor de los pies. */
export type RemiPose = "still" | "bounce" | "sway" | "lean" | "hop" | "spin" | "tilt";

let svgPromise: Promise<string> | null = null;
function loadSvg() {
  if (!svgPromise) svgPromise = fetch(`${BASE}/remi/remi-personaje.svg`).then((r) => r.text());
  return svgPromise;
}

const POSES: Record<RemiPose, TargetAndTransition> = {
  still: { y: 0, rotate: 0, scale: 1 },
  bounce: { y: [0, -14, 0], transition: { duration: 0.9, repeat: Infinity, ease: "easeInOut" } },
  sway: { rotate: [-5, 5, -5], transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" } },
  lean: { rotate: -9, x: -6, transition: { type: "spring", stiffness: 160, damping: 12 } },
  hop: { y: [0, -26, 0, -10, 0], transition: { duration: 1.1, repeat: Infinity, repeatDelay: 1.2 } },
  spin: { rotate: [0, 360], transition: { duration: 0.9, ease: "easeInOut" } },
  tilt: { rotate: [0, 8, 0], transition: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } },
};

export function RemiCharacter({ mood = "idle", pose = "still", className, size = 120, flip = false }: { mood?: RemiMood; pose?: RemiPose; className?: string; size?: number; flip?: boolean }) {
  const [svg, setSvg] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let alive = true;
    loadSvg().then((t) => alive && setSvg(t)).catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  // el dibujo se pega una sola vez (objeto estable: así React no lo vuelve a escribir en cada render)
  const html = useMemo(() => (svg ? { __html: svg } : undefined), [svg]);
  // el estado del dibujo se cambia con clases en el <svg> (se reaplica en cada render, por si acaso)
  useLayoutEffect(() => {
    const el = ref.current?.querySelector("svg");
    if (!el) return;
    const own = ["wink", "focus", "party"].includes(mood) ? mood : "idle";
    el.setAttribute("class", `castor ${own} rm-${mood}`);
    el.removeAttribute("width");
    el.removeAttribute("height");
  });
  return (
    <motion.div className={className} style={{ width: size, height: size * 1.2, transformOrigin: "50% 95%" }} animate={POSES[pose]} aria-hidden>
      <div ref={ref} className="remi-char h-full w-full transition-transform duration-300 [&>svg]:h-full [&>svg]:w-full" style={{ transform: flip ? "scaleX(-1)" : undefined }} dangerouslySetInnerHTML={html} />
    </motion.div>
  );
}

/** Burbuja de diálogo de Remi, con la colita apuntando hacia él. */
export function RemiBubble({ children, side = "left", className }: { children: React.ReactNode; side?: "left" | "right" | "top" | "bottom"; className?: string }) {
  const tail: Record<string, string> = {
    left: "left-[-7px] top-6 border-b border-l",
    right: "right-[-7px] top-6 border-r border-t",
    top: "top-[-7px] left-8 border-l border-t",
    bottom: "bottom-[-7px] left-8 border-b border-r",
  };
  return (
    <div className={`relative rounded-2xl border border-line bg-surface/95 px-4 py-3 text-[0.95rem] leading-snug text-parchment shadow-soft backdrop-blur ${className ?? ""}`}>
      <span aria-hidden className={`absolute h-3.5 w-3.5 rotate-45 border-line bg-surface ${tail[side]}`} />
      {children}
    </div>
  );
}
