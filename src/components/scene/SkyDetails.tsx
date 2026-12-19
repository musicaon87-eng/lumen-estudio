"use client";

import { useMemo } from "react";
import { seeded } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

const CLOUD: Record<SceneName, { color: string; shade: string; op: number }> = {
  amanecer: { color: "#FFE6D8", shade: "#C9B6DE", op: 0.55 },
  mediodia: { color: "#FFFFFF", shade: "#C6D4EA", op: 0.62 },
  atardecer: { color: "#FFD6AE", shade: "#D49094", op: 0.55 },
  noche: { color: "#7A80BE", shade: "#2C3266", op: 0.3 },
};

/** Cuántas estrellas y dónde, según la hora: muchas de noche, las primeras al atardecer, las últimas al amanecer. */
const STARS: Record<SceneName, { n: number; band: number; op: [number, number] }> = {
  noche: { n: 120, band: 100, op: [0.35, 1] },
  atardecer: { n: 16, band: 26, op: [0.2, 0.55] },
  amanecer: { n: 12, band: 22, op: [0.2, 0.45] },
  mediodia: { n: 0, band: 0, op: [0, 0] },
};

function puff(c: string, shade: string) {
  return [
    `radial-gradient(ellipse 30% 55% at 30% 58%, ${c} 0%, ${c}00 70%)`,
    `radial-gradient(ellipse 26% 62% at 52% 42%, ${c} 0%, ${c}00 70%)`,
    `radial-gradient(ellipse 22% 48% at 68% 50%, ${c} 0%, ${c}00 70%)`,
    `radial-gradient(ellipse 30% 50% at 80% 62%, ${c}ee 0%, ${c}00 70%)`,
    `radial-gradient(ellipse 50% 26% at 50% 80%, ${shade}cc 0%, ${shade}00 75%)`,
  ].join(",");
}

/**
 * El cielo de la escena continúa por toda la página: nubes en tres profundidades que derivan despacio,
 * estrellas que titilan (de noche, y las primeras o últimas al atardecer y al amanecer), estrellas fugaces
 * de noche y pájaros de día. Va detrás del contenido y no capta clics.
 */
export function SkyDetails({ scene, rain }: { scene: SceneName; rain: boolean }) {
  const c = CLOUD[scene];
  const st = STARS[scene];
  const { clouds, stars, shooting, birds } = useMemo(() => {
    const r = seeded(scene.length * 31 + (rain ? 7 : 0));
    const n = rain ? 16 : 13;
    const clouds = Array.from({ length: n }, (_, i) => {
      const depth = i % 3; // 0 lejos, 1 medio, 2 cerca
      return {
        top: 8 + (i / n) * 86 + r() * 5,
        left: -15 + r() * 95,
        w: [110, 190, 300][depth] * (0.75 + r() * 0.5),
        dur: [150, 100, 70][depth] * (0.8 + r() * 0.4),
        delay: -r() * 140,
        op: [0.55, 0.8, 1][depth],
        blur: [10, 6, 4][depth],
      };
    });
    const nStars = rain ? Math.round(st.n * 0.3) : st.n;
    const stars = Array.from({ length: nStars }, () => ({
      top: r() * st.band,
      left: r() * 100,
      s: r() < 0.12 ? 2.4 : 1 + r() * 0.9,
      d: -r() * 4,
      dur: 2.4 + r() * 3,
      o: st.op[0] + r() * (st.op[1] - st.op[0]),
    }));
    const shooting = scene === "noche" && !rain ? [0, 1].map((k) => ({ top: 6 + r() * 30, left: 20 + r() * 60, delay: k * 7 + r() * 3 })) : [];
    const birds = (scene === "mediodia" || scene === "amanecer") && !rain ? [0, 1].map((k) => ({ top: 8 + k * 22 + r() * 8, delay: -k * 26 - r() * 10, n: 3 + k })) : [];
    return { clouds, stars, shooting, birds };
  }, [scene, rain, st]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          className="sc-tw absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.s,
            height: s.s,
            opacity: s.o,
            animationDelay: `${s.d}s`,
            animationDuration: `${s.dur}s`,
            boxShadow: s.s > 2 ? "0 0 7px 1px rgba(230,232,255,0.75)" : undefined,
          }}
        />
      ))}
      {shooting.map((s, i) => (
        <span key={`f${i}`} className="sky-shoot absolute h-px w-28" style={{ top: `${s.top}%`, left: `${s.left}%`, animationDelay: `${s.delay}s` }} />
      ))}
      {birds.map((b, i) => (
        <svg key={`b${i}`} className="sky-bird absolute left-0" style={{ top: `${b.top}%`, animationDelay: `${b.delay}s` }} width={70} height={30} viewBox="0 0 70 30" aria-hidden>
          {Array.from({ length: b.n }, (_, k) => (
            <path
              key={k}
              className="sky-wing"
              style={{ animationDelay: `${-k * 0.23}s`, transformOrigin: `${8 + k * 17}px ${10 + (k % 2) * 8}px` }}
              d={`M${k * 17} ${8 + (k % 2) * 8} q4 -4 8 1 q4 -5 8 -1`}
              stroke={scene === "amanecer" ? "#6E5A78" : "#4E5E7A"}
              strokeWidth={1.4}
              fill="none"
              strokeLinecap="round"
              opacity={0.55}
            />
          ))}
        </svg>
      ))}
      {clouds.map((k, i) => (
        <span
          key={`c${i}`}
          className="sky-cloud absolute"
          style={{
            top: `${k.top}%`,
            left: `${k.left}%`,
            width: k.w,
            height: k.w * 0.36,
            opacity: (rain ? c.op * 0.9 : c.op) * k.op,
            animationDuration: `${k.dur}s`,
            animationDelay: `${k.delay}s`,
            background: puff(rain ? c.shade : c.color, c.shade),
            filter: `blur(${k.blur}px)`,
          }}
        />
      ))}
      {rain && <div className="sky-rain absolute inset-0" />}
    </div>
  );
}
