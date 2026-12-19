"use client";

import { motion } from "framer-motion";
import { Flag, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ProgressRing } from "@/components/ui";
import type { Subject } from "@/lib/types";
import { pct, seenCount, subjectProgress, topicProgress } from "@/lib/progress";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";

/** Colores de la montaña por escena: ladera iluminada, sombra, nieve, bosque y pradera. */
const MOUNT: Record<string, { lit: string; shade: string; snow: string; pine: string; meadow: string }> = {
  amanecer: { lit: "#EBC9C2", shade: "#8E86B0", snow: "#FCEEE6", pine: "#5E7F70", meadow: "#8FB27A" },
  mediodia: { lit: "#E9D2D0", shade: "#8F9CC0", snow: "#FFFFFF", pine: "#557A63", meadow: "#8DB86E" },
  atardecer: { lit: "#C98A80", shade: "#5A3E66", snow: "#F7C8A8", pine: "#4E5E4E", meadow: "#8C9A5E" },
  noche: { lit: "#6E78A6", shade: "#252C56", snow: "#CDD4F0", pine: "#1E2C3A", meadow: "#2E3E4A" },
};

const GAP = 200; // distancia entre miradores
const TOP = 190; // espacio para la cima
const BASE = 150; // espacio para el inicio del sendero

/**
 * Materias como un sendero que sube la montaña: cada materia es un mirador. La primera está abajo y la
 * cima es el semestre completo. Al entrar, el sendero se dibuja, las tarjetas caen suavemente sobre él
 * de arriba hacia abajo y la vista baja por la montaña y vuelve a la cima (menos de 5 s en total).
 */
export function MountainTrail({ subjects }: { subjects: Subject[] }) {
  const topics = useApp((s) => s.topics);
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const n = subjects.length;
  const H = TOP + n * GAP + BASE;
  const cardW = Math.min(330, w * 0.86);
  const swing = Math.max(0, w / 2 - cardW / 2 - 6) * 0.95;
  // nodo i (0 = primera materia, abajo): zigzag que sube
  const nodes = subjects.map((_, i) => ({ x: w / 2 + (i % 2 === 0 ? -swing : swing), y: H - BASE - i * GAP - GAP * 0.5 }));
  const start = { x: w / 2, y: H - 20 };
  const summit = { x: w / 2, y: 70 };
  const pts = [start, ...nodes, summit];
  const trail = pts.reduce((d, p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`;
    const a = pts[i - 1];
    const my = (a.y + p.y) / 2;
    return `${d} C${a.x} ${my} ${p.x} ${my} ${p.x} ${p.y}`;
  }, "");

  const progress = subjects.map((s) => subjectProgress(s, topics));
  const here = progress.findIndex((p) => p < 1);
  const total = n ? progress.reduce((a, b) => a + b, 0) / n : 0;
  const c = MOUNT[scene];

  // Silueta natural: crestas irregulares, una arista en sombra, nieve con borde dentado,
  // montañas más bajas a los lados y pinos en las laderas.
  const art = useMemo(() => {
    if (!w) return null;
    const r = seeded(11);
    const peakY = 58;
    const noise = (t: number, a: number, ph: number) => a * (Math.sin(t * 13 + ph) * 0.6 + Math.sin(t * 29 + ph * 2) * 0.3 + Math.sin(t * 61 + ph) * 0.1);
    const side = (dir: 1 | -1, ph: number) =>
      Array.from({ length: 34 }, (_, i) => {
        const t = i / 33;
        const x = w / 2 + dir * t * (w * 0.78);
        const y = peakY + (H - peakY) * Math.pow(t, 0.85) + noise(t, Math.min(26, w * 0.03), ph) * (0.3 + t);
        return [x, Math.min(H, y)] as const;
      });
    const L = side(-1, 1.3), R = side(1, 4.1);
    const poly = (a: readonly (readonly [number, number])[]) => a.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
    const body = `M${poly([...L].reverse())} L${poly(R)} L${R[R.length - 1][0]} ${H} L${L[L.length - 1][0]} ${H} Z`;
    // arista en sombra: baja desde la cima hacia la derecha
    const spur = Array.from({ length: 16 }, (_, i) => {
      const t = i / 15;
      return [w / 2 + t * w * 0.16 + noise(t, 10, 2.2), peakY + t * (H - peakY)] as const;
    });
    const shade = `M${poly(R)} L${R[R.length - 1][0]} ${H} L${poly([...spur].reverse())} Z`;
    // nieve: la zona alta con borde inferior dentado
    const sy = peakY + Math.min(150, H * 0.1);
    const snowL = L.filter(([, y]) => y < sy), snowR = R.filter(([, y]) => y < sy);
    const edge = Array.from({ length: 14 }, (_, i) => {
      const t = i / 13;
      const x0 = snowR[snowR.length - 1]?.[0] ?? w / 2, x1 = snowL[snowL.length - 1]?.[0] ?? w / 2;
      return [x0 + (x1 - x0) * t, sy + (i % 2 ? 6 : 22) * (0.6 + r() * 0.6)] as const;
    });
    const snow = snowL.length && snowR.length ? `M${poly([...snowL].reverse())} L${poly(snowR)} L${poly(edge)} Z` : "";
    const hill = (cx: number, top: number, wd: number, ph: number) => {
      const pts = Array.from({ length: 24 }, (_, i) => {
        const t = i / 23;
        const x = cx - wd + t * 2 * wd;
        const y = top + (H - top) * Math.pow(Math.abs(t - 0.5) * 2, 1.4) + noise(t, 12, ph);
        return [x, Math.min(H, y)] as const;
      });
      return `M${pts[0][0]} ${H} L${poly(pts)} L${pts[pts.length - 1][0]} ${H} Z`;
    };
    const pines = Array.from({ length: 34 }, () => ({ x: r() * w, y: H * (0.35 + r() * 0.6), s: 0.7 + r() * 0.9 }));
    return { body, shade, snow, hills: [hill(w * 0.08, H * 0.42, w * 0.45, 0.7), hill(w * 0.94, H * 0.36, w * 0.42, 2.9)], pines };
  }, [w, H]);

  // Al entrar: bajar por la montaña y volver a la cima (se cancela si la persona mueve la página).
  useEffect(() => {
    if (!w || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current;
    if (!el) return;
    const top0 = window.scrollY;
    const bottom = Math.max(0, el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight + 40);
    if (bottom - top0 < 80) return;
    let stop = false;
    const cancel = () => (stop = true);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const legs = [
      { from: top0, to: bottom, ms: 1900, wait: 500 },
      { from: bottom, to: top0, ms: 1500, wait: 350 },
    ];
    let leg = 0, t0 = 0;
    let raf = 0;
    const tick = (now: number) => {
      if (stop) return;
      const L = legs[leg];
      if (!t0) t0 = now + L.wait;
      const t = Math.min(1, Math.max(0, (now - t0) / L.ms));
      window.scrollTo(0, L.from + (L.to - L.from) * ease(t));
      if (t >= 1) {
        leg++;
        t0 = 0;
        if (leg >= legs.length) return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [w]);

  return (
    <div ref={box} className="relative" style={{ height: H }}>
      {w > 0 && (
        <>
          {/* la montaña */}
          <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 ${w} ${H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="mt-lit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={c.lit} stopOpacity="0.75" />
                <stop offset="1" stopColor={c.lit} stopOpacity="0.25" />
              </linearGradient>
              <filter id="mt-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6" /></filter>
              <filter id="mt-soft1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.2" /></filter>
              <linearGradient id="mt-meadow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={c.meadow} stopOpacity="0" />
                <stop offset="1" stopColor={c.meadow} stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="mt-shade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={c.shade} stopOpacity="0.55" />
                <stop offset="1" stopColor={c.shade} stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {art && (
              <>
                {art.hills.map((d, i) => (
                  <path key={i} d={d} fill={c.shade} opacity={0.18} />
                ))}
                <path d={art.body} fill="url(#mt-lit)" />
                <path d={art.shade} fill="url(#mt-shade)" filter="url(#mt-soft)" />
                {art.snow && <path d={art.snow} fill={c.snow} opacity={0.92} filter="url(#mt-soft1)" />}
                <rect x="0" y={H - 130} width={w} height="130" fill="url(#mt-meadow)" />
                {art.pines.map((d, i) => {
                  const h = 20 * d.s;
                  return <path key={i} d={`M${d.x} ${d.y - h} L${d.x - h * 0.32} ${d.y - h * 0.4} L${d.x - h * 0.2} ${d.y - h * 0.42} L${d.x - h * 0.4} ${d.y} L${d.x + h * 0.4} ${d.y} L${d.x + h * 0.2} ${d.y - h * 0.42} L${d.x + h * 0.32} ${d.y - h * 0.4} Z`} fill={c.pine} opacity={0.4} />;
                })}
              </>
            )}
            {/* el sendero se dibuja al entrar */}
            <motion.path d={trail} fill="none" stroke={c.snow} strokeWidth={10} strokeLinecap="round" opacity={0.35} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
            <motion.path d={trail} fill="none" stroke="rgb(var(--terra))" strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          </svg>

          {/* la cima */}
          <motion.div className="absolute left-1/2 top-2 -translate-x-1/2 text-center" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Flag className="mx-auto text-terra" size={22} />
            <p className="scene-ink mt-1 font-serif text-lg leading-tight">Cima · semestre completo</p>
            <p className="text-xs text-parchment-dim">{pct(total)} del camino recorrido</p>
          </motion.div>

          {/* miradores */}
          {subjects.map((s, i) => {
            const node = nodes[i];
            const p = progress[i];
            const done = seenCount(s, topics);
            const left = Math.min(Math.max(node.x - cardW / 2, 0), w - cardW);
            return (
              <motion.div
                key={s.id}
                className="absolute"
                style={{ left, top: node.y - 22, width: cardW }}
                initial={{ opacity: 0, y: -70, rotate: i % 2 ? 3 : -3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.35 + (n - 1 - i) * 0.22 }}
              >
                <span className="absolute -top-3 left-1/2 z-10 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-surface text-[0.65rem] font-semibold text-on-accent shadow-soft" style={{ background: s.accent }}>
                  {i + 1}
                </span>
                {i === here && (
                  <span className="absolute -top-9 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-terra px-2 py-0.5 text-[0.65rem] font-semibold text-white shadow-soft">
                    <MapPin size={11} /> Estás aquí
                  </span>
                )}
                <Link href={`/materias/${s.id}`} className="card group block p-4 transition hover:border-accent/40">
                  <div className="flex items-start gap-3">
                    <SubjectIcon subject={s} size={44} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.65rem] uppercase tracking-wide text-parchment-faint">Mirador {i + 1} · {(i + 1) * 800} m</p>
                      <p className="font-serif text-xl leading-tight">{s.name}</p>
                      <p className="truncate text-xs text-parchment-dim">{s.tagline}</p>
                    </div>
                    <ProgressRing value={p} size={48} color={s.accent}>
                      {pct(p)}
                    </ProgressRing>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {s.topics.map((t) => (
                      <span key={t.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-parchment/10">
                        <span className="block h-full rounded-full" style={{ width: pct(topicProgress(t, topics[t.id])), background: s.accent }} />
                      </span>
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-parchment-faint">
                    {done}/{s.topics.length} temas vistos
                  </p>
                </Link>
              </motion.div>
            );
          })}

          {/* inicio del sendero */}
          <motion.p className="scene-ink absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-parchment-dim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Inicio del sendero · tu primera materia
          </motion.p>
        </>
      )}
    </div>
  );
}
