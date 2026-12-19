"use client";

import { useMemo } from "react";
import { seeded } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

const CLOUD: Record<SceneName, { color: string; shade: string; op: number }> = {
  amanecer: { color: "#FFE6D8", shade: "#C9B6DE", op: 0.5 },
  mediodia: { color: "#FFFFFF", shade: "#C6D4EA", op: 0.55 },
  atardecer: { color: "#FFD6AE", shade: "#D49094", op: 0.5 },
  noche: { color: "#6D73B0", shade: "#2C3266", op: 0.32 },
};

/**
 * El cielo de la escena continúa por toda la página: nubes suaves que derivan despacio a distintas alturas
 * y, de noche, estrellas que titilan. Va detrás del contenido y no capta clics.
 */
export function SkyDetails({ scene, rain }: { scene: SceneName; rain: boolean }) {
  const c = CLOUD[scene];
  const { clouds, stars } = useMemo(() => {
    const r = seeded(scene.length * 31 + (rain ? 7 : 0));
    const n = rain ? 11 : 8;
    const clouds = Array.from({ length: n }, (_, i) => ({
      top: 26 + (i / n) * 70 + r() * 6,
      left: -10 + r() * 90,
      w: 140 + r() * 220,
      dur: 70 + r() * 60,
      delay: -r() * 120,
    }));
    const stars =
      scene === "noche"
        ? Array.from({ length: rain ? 30 : 80 }, () => ({ top: r() * 100, left: r() * 100, s: r() < 0.15 ? 2.2 : 1 + r(), d: -r() * 3.4, o: 0.4 + r() * 0.6 }))
        : scene === "amanecer"
          ? Array.from({ length: 10 }, () => ({ top: r() * 22, left: r() * 100, s: 1 + r() * 0.6, d: -r() * 3.4, o: 0.25 + r() * 0.3 }))
          : [];
    return { clouds, stars };
  }, [scene, rain]);

  return (
    <div className="absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="sc-tw absolute rounded-full bg-white"
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.s, height: s.s, opacity: s.o, animationDelay: `${s.d}s`, boxShadow: s.s > 2 ? "0 0 6px 1px rgba(230,232,255,0.7)" : undefined }}
        />
      ))}
      {clouds.map((k, i) => (
        <span
          key={`c${i}`}
          className="sky-cloud absolute"
          style={{
            top: `${k.top}%`,
            left: `${k.left}%`,
            width: k.w,
            height: k.w * 0.34,
            opacity: rain ? c.op * 0.85 : c.op,
            animationDuration: `${k.dur}s`,
            animationDelay: `${k.delay}s`,
            background: [
              `radial-gradient(ellipse 30% 55% at 30% 58%, ${c.color} 0%, ${c.color}00 70%)`,
              `radial-gradient(ellipse 26% 62% at 52% 42%, ${c.color} 0%, ${c.color}00 70%)`,
              `radial-gradient(ellipse 30% 50% at 72% 60%, ${c.color} 0%, ${c.color}00 70%)`,
              `radial-gradient(ellipse 48% 26% at 50% 80%, ${rain ? c.shade : c.color}cc 0%, ${c.shade}00 75%)`,
            ].join(","),
            filter: "blur(6px)",
          }}
        />
      ))}
    </div>
  );
}
