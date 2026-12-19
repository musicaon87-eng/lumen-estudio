"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SceneBackdrop } from "./SceneBackdrop";
import { SCENES, type TreeStage } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

/**
 * Escena con transición al cambiarla: la anterior se desvanece mientras la nueva aparece
 * desenfocada y se aclara, con un destello de la luz de la escena nueva (sol, luna o luz de lluvia).
 * La primera vez que se muestra no anima.
 */
export function SceneCrossfade({ scene, stage, rain, className }: { scene: SceneName; stage: TreeStage; rain: boolean; className?: string }) {
  const key = `${scene}-${stage}-${rain ? "lluvia" : "seco"}`;
  const first = useRef(true);
  const [flash, setFlash] = useState(0);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setFlash((n) => n + 1);
  }, [key]);

  const glow = rain ? SCENES[scene].drop : SCENES[scene].glint;

  return (
    <div className={className} style={{ position: "relative" }}>
      <AnimatePresence initial={false}>
        <motion.div
          key={key}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05, filter: "blur(10px) saturate(1.3)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px) saturate(1)" }}
          exit={{ opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <SceneBackdrop scene={scene} stage={stage} rain={rain} className="h-full w-full" />
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {flash > 0 && (
          <motion.div
            key={`flash-${flash}`}
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(ellipse 55% 60% at 62% 28%, ${glow}cc 0%, ${glow}33 40%, transparent 70%)`, mixBlendMode: SCENES[scene].dark ? "screen" : "soft-light" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.6, times: [0, 0.35, 1], ease: "easeOut" }}
            onAnimationComplete={() => setFlash(0)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
