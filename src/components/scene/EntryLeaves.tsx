"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";

/** Cuándo aterriza cada hoja (s): las tarjetas del inicio aparecen en ese momento. */
export const LEAF_LAND = [1.2, 1.6, 2.0, 2.4];

const COLORS: Record<string, string[]> = {
  amanecer: ["#8FB86C", "#C9A54E", "#A6C77D", "#E0A878"],
  mediodia: ["#7FA86F", "#A6C77D", "#C9A54E", "#5E8A4E"],
  atardecer: ["#C98A4E", "#A6B86D", "#E08A5E", "#7F9A5F"],
  noche: ["#5E7A8E", "#7A8EA6", "#C9B07A", "#4E6A70"],
};

/**
 * Al entrar al inicio caen 4 hojas del árbol de la escena; cada una aterriza donde aparece una tarjeta.
 * Se puede saltar tocando la pantalla. Dura menos de 3 s.
 */
export function EntryLeaves() {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setOn(false), 3000);
    return () => window.clearTimeout(t);
  }, []);
  const cols = COLORS[scene];
  // Desde la copa (arriba a la derecha) hasta el lugar de cada tarjeta.
  const paths = [
    { x: ["78vw", "60vw", "44vw", "30vw"], y: ["14vh", "34vh", "52vh", "70vh"] },
    { x: ["84vw", "70vw", "62vw", "56vw"], y: ["10vh", "36vh", "58vh", "78vh"] },
    { x: ["74vw", "52vw", "36vw", "22vw"], y: ["18vh", "44vh", "70vh", "92vh"] },
    { x: ["88vw", "80vw", "72vw", "66vw"], y: ["16vh", "44vh", "72vh", "96vh"] },
  ];
  return (
    <AnimatePresence>
      {on && (
        <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40" exit={{ opacity: 0 }} onClick={() => setOn(false)}>
          {paths.map((p, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 24 14"
              width={26}
              height={16}
              className="absolute left-0 top-0 drop-shadow"
              initial={{ x: p.x[0], y: p.y[0], rotate: 0, opacity: 0 }}
              animate={{ x: p.x, y: p.y, rotate: [0, 120, 230, 340], opacity: [0, 1, 1, 0] }}
              transition={{ duration: LEAF_LAND[i] - 0.2, delay: 0.2 + i * 0.12, ease: "easeInOut", times: [0, 0.35, 0.7, 1] }}
            >
              <path d="M1 7 Q8 -1 23 7 Q8 15 1 7 Z" fill={cols[i]} />
              <path d="M2 7 L21 7" stroke="#00000033" strokeWidth="0.8" />
            </motion.svg>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
