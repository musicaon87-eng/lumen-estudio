"use client";

import type { SceneId } from "@/lib/data/ingles/escenas";
import { SceneFrame } from "./art";
import { SCENE_ART } from "./scenes";

/** Miniatura del dibujo de una escena (sin números). */
export function SceneThumb({ id, className }: { id: SceneId; className?: string }) {
  const { Art } = SCENE_ART[id];
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden>
      <SceneFrame>
        <Art />
      </SceneFrame>
    </svg>
  );
}
