import { SCENE_H, SCENE_W, sceneLayer, sceneSrc, type TreeStage } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

/** La escena completa y quieta: fondo + nubes + copa del árbol + pasto (las capas van en archivos separados). */
export function SceneStill({ scene, stage, className }: { scene: SceneName; stage: TreeStage; className?: string }) {
  const L = sceneLayer(scene, stage);
  const img = (kind: "copa" | "pasto" | "nubes") => {
    const box = L[kind];
    return box ? <image href={sceneSrc(scene, stage, kind)} x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} preserveAspectRatio="none" /> : null;
  };
  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMaxYMid slice" className={className} aria-hidden>
      <image href={sceneSrc(scene, stage)} width={SCENE_W} height={SCENE_H} preserveAspectRatio="none" />
      {img("nubes")}
      {img("copa")}
      {img("pasto")}
    </svg>
  );
}
