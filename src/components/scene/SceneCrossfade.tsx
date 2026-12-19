"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SceneBackdrop } from "./SceneBackdrop";
import { SCENES, SCENE_H, SCENE_ORDER, SCENE_W, sceneLayer, sceneSrc, type TreeStage } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

type View = { scene: SceneName; stage: TreeStage; rain: boolean };
const keyOf = (v: View) => `${v.scene}-${v.stage}-${v.rain ? "lluvia" : "seco"}`;

const loaded = new Set<string>();
/** Descarga y decodifica las imágenes de una escena (fondo y capas) antes de mostrarla. */
function preload(scene: SceneName, stage: TreeStage) {
  const L = sceneLayer(scene, stage);
  const urls = [sceneSrc(scene, stage), ...(["copa", "pasto", "nubes"] as const).filter((k) => L[k]).map((k) => sceneSrc(scene, stage, k))];
  return Promise.all(
    urls.map((u) => {
      if (loaded.has(u)) return Promise.resolve();
      const img = new Image();
      img.src = u;
      return img
        .decode()
        .catch(() => undefined)
        .then(() => {
          loaded.add(u);
        });
    }),
  );
}

/**
 * Escena con transición al cambiarla: se espera a que la nueva esté lista, y entonces
 * el sol o la luna anterior baja y se apaga, sube la luz nueva, un velo del color del nuevo cielo
 * barre de arriba hacia abajo y la escena nueva aparece encima de la anterior.
 * Con la lluvia, la nueva capa aparece suavemente sobre la escena.
 */
export function SceneCrossfade({ scene, stage, rain, className, gust }: { scene: SceneName; stage: TreeStage; rain: boolean; className?: string; gust?: boolean }) {
  const target: View = { scene, stage, rain };
  const [shown, setShown] = useState<View>(target);
  const [prev, setPrev] = useState<View | null>(null);
  const [n, setN] = useState(0);
  const want = useRef(keyOf(target));

  // Precarga, sin apuro, las otras escenas para que el cambio sea inmediato.
  useEffect(() => {
    const t = window.setTimeout(() => SCENE_ORDER.forEach((s) => preload(s, stage)), 2500);
    return () => window.clearTimeout(t);
  }, [stage]);

  const tk = keyOf(target);
  useEffect(() => {
    want.current = tk;
    if (tk === keyOf(shown)) return;
    let alive = true;
    preload(scene, stage).then(() => {
      if (!alive || want.current !== tk) return;
      setPrev(shown);
      setShown({ scene, stage, rain });
      setN((x) => x + 1);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tk]);

  const sceneChanged = !!prev && prev.scene !== shown.scene;
  const from = prev ? SCENES[prev.scene] : null;
  const to = SCENES[shown.scene];

  return (
    <div className={className} style={{ position: "relative" }}>
      {/* la escena anterior queda debajo mientras entra la nueva */}
      {prev && (
        <div className="absolute inset-0">
          <SceneBackdrop scene={prev.scene} stage={prev.stage} rain={prev.rain} className="h-full w-full" />
        </div>
      )}
      <AnimatePresence initial={false}>
        <motion.div
          key={keyOf(shown) + n}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: sceneChanged ? 1.04 : 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: sceneChanged ? 2.2 : 1.4, ease: [0.4, 0, 0.2, 1], delay: sceneChanged ? 0.35 : 0 }}
          onAnimationComplete={() => setPrev(null)}
        >
          <SceneBackdrop scene={shown.scene} stage={shown.stage} rain={shown.rain} gust={gust} className="h-full w-full" />
        </motion.div>
      </AnimatePresence>

      {/* el paso del tiempo: la luz anterior se pone, sale la nueva y el cielo cambia de color */}
      {sceneChanged && from && (
        <svg key={`t${n}`} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id={`veil${n}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={to.swatches[0]} stopOpacity="0.85" />
              <stop offset="0.6" stopColor={to.swatches[1]} stopOpacity="0.5" />
              <stop offset="1" stopColor={to.swatches[1]} stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`lg${n}`}>
              <stop offset="0" stopColor={to.glint} stopOpacity="0.9" />
              <stop offset="1" stopColor={to.glint} stopOpacity="0" />
            </radialGradient>
          </defs>
          <motion.rect
            width={SCENE_W}
            height={SCENE_H * 1.2}
            fill={`url(#veil${n})`}
            initial={{ y: -SCENE_H * 1.2, opacity: 0.95 }}
            animate={{ y: SCENE_H * 0.4, opacity: 0 }}
            transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
          />
          {/* luz que se va */}
          <motion.circle
            cx={from.light.x}
            r={from.dark ? 20 : 24}
            fill={from.dark ? "#F3F1E4" : "#FFF6DC"}
            initial={{ cy: from.light.y, opacity: 1 }}
            animate={{ cy: from.light.y + 150, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeIn" }}
          />
          {/* luz que llega */}
          <motion.circle cx={to.light.x} r={70} fill={`url(#lg${n})`} initial={{ cy: to.light.y + 150, opacity: 0 }} animate={{ cy: to.light.y, opacity: [0, 1, 0] }} transition={{ duration: 2.4, ease: "easeOut", delay: 0.4 }} />
        </svg>
      )}
    </div>
  );
}
