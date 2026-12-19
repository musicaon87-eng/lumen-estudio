"use client";

import { SceneCrossfade } from "./SceneCrossfade";
import { SCENES, treeStage } from "@/lib/scene";
import { useApp } from "@/lib/store";

/**
 * La escena elegida, más translúcida y solo en la parte de arriba de cada página
 * (se difumina hacia abajo). Va detrás del contenido y no capta clics.
 */
export function PageSky() {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const rain = useApp((s) => s.rain) ?? false;
  const stage = treeStage(useApp((s) => Object.values(s.garden).reduce((a, b) => a + b, 0)));
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[18rem] overflow-hidden md:h-[24rem]"
      style={{
        opacity: SCENES[scene].dark ? 0.5 : 0.42,
        maskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
      }}
    >
      <SceneCrossfade scene={scene} stage={stage} rain={rain} className="h-full w-full" />
    </div>
  );
}
