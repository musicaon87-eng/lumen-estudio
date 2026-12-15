"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/lib/store";

const COLORS = ["rgb(var(--accent))", "rgb(var(--sky))", "rgb(var(--terra))", "rgb(var(--lavender))", "#F3D58A"];

/** Sonido breve y suave (dos notas) con Web Audio; silencioso si el navegador no lo permite. */
export function playChime(kind: "success" | "soft" = "success") {
  if (!useApp.getState().soundsOn) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const notes = kind === "success" ? [659.25, 987.77] : [523.25];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      const t = ctx.currentTime + i * 0.12;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.08, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.65);
    });
    setTimeout(() => ctx.close(), 1200);
  } catch {
    /* sin sonido */
  }
}

/** Confeti pastel: se dispara cada vez que `fire` cambia (y es > 0). */
export function Confetti({ fire }: { fire: number }) {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!fire) return;
    setActive(fire);
    const t = setTimeout(() => setActive(0), 1800);
    return () => clearTimeout(t);
  }, [fire]);

  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 520,
        y: -(160 + Math.random() * 260),
        r: Math.random() * 540 - 270,
        c: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 6,
        round: Math.random() > 0.5,
      })),
    // nuevas piezas en cada disparo
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [active],
  );

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {active > 0 && (
        <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-1/3 z-[60] flex justify-center">
          {pieces.map((p) => (
            <motion.span
              key={`${active}-${p.id}`}
              className="absolute"
              style={{ width: p.w, height: p.round ? p.w : p.w * 1.6, background: p.c, borderRadius: p.round ? 999 : 2 }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: p.x, y: [0, p.y, p.y + 420], opacity: [1, 1, 0], rotate: p.r }}
              transition={{ duration: 1.6, ease: "easeOut", times: [0, 0.4, 1] }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
