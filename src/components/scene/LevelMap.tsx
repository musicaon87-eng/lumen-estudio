"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Flag, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SubjectIcon } from "@/components/SubjectIcon";
import { isTopicComplete, seenCount, subjectProgress, topicProgress } from "@/lib/progress";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName, Subject } from "@/lib/types";

/*
 * Materias como un mapa de niveles que sube la montaña: un camino serpentea desde la pradera hasta la cima
 * nevada; cada tema es un nivel redondo (con estrellas según cuánto lo dominas) y cada materia es una zona
 * con su cartel. Al entrar, el camino se dibuja de abajo hacia arriba, los niveles aparecen uno tras otro
 * y la vista baja desde la cima hasta tu nivel actual (menos de 5 s en total).
 */

const PAL: Record<SceneName, { sky: [string, string]; snow: string; rock: string; forest: string; meadow: string; meadow2: string; road: string; edge: string; pine: string; flower: string[]; cloud: string; night?: boolean }> = {
  amanecer: { sky: ["#9C9AD0", "#F3C1AE"], snow: "#FCEFE8", rock: "#C7A9B8", forest: "#7E9E80", meadow: "#9CBE7C", meadow2: "#86AE6E", road: "#F4E2C2", edge: "#B08C6E", pine: "#4E6E5E", flower: ["#F2A6A0", "#FFE08A", "#E7C3F0"], cloud: "#FFEDE2" },
  mediodia: { sky: ["#5E92CF", "#BFD9F0"], snow: "#FFFFFF", rock: "#B9B4C6", forest: "#7BA578", meadow: "#9ACB78", meadow2: "#83B866", road: "#F6E7C4", edge: "#B79068", pine: "#3F6E52", flower: ["#F28B8B", "#FFE07A", "#FFFFFF"], cloud: "#FFFFFF" },
  atardecer: { sky: ["#615C9C", "#F2A07E"], snow: "#F8D2B4", rock: "#B28084", forest: "#7E8A60", meadow: "#A6A866", meadow2: "#8E9456", road: "#F2D6A8", edge: "#A06E4E", pine: "#4A5444", flower: ["#F28B6A", "#FFD27A", "#F0B6C6"], cloud: "#FFD8B4" },
  noche: { sky: ["#0E1438", "#2A3170"], snow: "#8C94C8", rock: "#4A5080", forest: "#2A3E4E", meadow: "#2E4450", meadow2: "#263A46", road: "#5A6094", edge: "#2C305E", pine: "#18263A", flower: ["#9AA6E6", "#E8D98A", "#C6B6F0"], cloud: "#5E64A0", night: true },
};

const STEP = 96; // distancia vertical entre niveles
const ZONE = 120; // espacio del cartel de cada materia
const TOP = 210; // la cima
const BASE = 130; // el inicio del camino

type Node = { x: number; y: number; subject: Subject; topicIdx: number; g: number; stars: number; done: boolean; progress: number; current: boolean };

function stars(p: number, done: boolean) {
  if (done) return 3;
  if (p >= 0.5) return 2;
  if (p > 0) return 1;
  return 0;
}

/** Curva suave (Catmull-Rom) que pasa por todos los puntos. */
function smooth(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function LevelMap({ subjects }: { subjects: Subject[] }) {
  const topics = useApp((s) => s.topics);
  const scene = (useApp((s) => s.scene) ?? "mediodia") as SceneName;
  const anim = useApp((s) => s.animations) ?? true;
  const p = PAL[scene];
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

  const totalTopics = subjects.reduce((a, s) => a + s.topics.length, 0);
  const H = TOP + BASE + totalTopics * STEP + subjects.length * ZONE;
  const cx = w / 2;
  const amp = Math.min(150, w * 0.27);

  // ------------------------------------------------ niveles y carteles (de abajo hacia arriba)
  const { nodes, banners, here } = useMemo(() => {
    const nodes: Node[] = [];
    const banners: { subject: Subject; y: number; i: number; seen: number; prog: number }[] = [];
    let y = H - BASE;
    let g = 0;
    subjects.forEach((s, si) => {
      y -= ZONE * 0.55;
      banners.push({ subject: s, y, i: si, seen: seenCount(s, topics), prog: subjectProgress(s, topics) });
      y -= ZONE * 0.45;
      const cur = s.topics.findIndex((t) => !isTopicComplete(t, topics[t.id]));
      s.topics.forEach((t, ti) => {
        const st = topics[t.id];
        const done = isTopicComplete(t, st);
        const pr = topicProgress(t, st);
        nodes.push({ x: cx + amp * Math.sin(g * 0.95 + 0.6), y, subject: s, topicIdx: ti, g, stars: stars(pr, done), done, progress: pr, current: ti === cur });
        y -= STEP;
        g++;
      });
    });
    const here = nodes.find((n) => n.current) ?? nodes[nodes.length - 1];
    return { nodes, banners, here };
  }, [subjects, topics, H, cx, amp]);

  const start = { x: cx, y: H - 30 };
  const summit = { x: cx, y: TOP - 70 };
  const road = smooth([start, ...nodes.map((n) => ({ x: n.x, y: n.y })), summit]);
  const total = subjects.length ? subjects.reduce((a, s) => a + subjectProgress(s, topics), 0) / subjects.length : 0;
  const pathX = (yy: number) => {
    let best = nodes[0];
    for (const n of nodes) if (Math.abs(n.y - yy) < Math.abs((best?.y ?? 0) - yy)) best = n;
    return best ? best.x : cx;
  };

  // ------------------------------------------------ decorado por altura
  const deco = useMemo(() => {
    if (!w) return null;
    const r = seeded(23);
    const items: { kind: "pine" | "bush" | "flower" | "rock" | "snow"; x: number; y: number; s: number; c?: string }[] = [];
    const count = Math.round((H / 12) * Math.min(1.6, Math.max(0.8, w / 600)));
    for (let i = 0; i < count; i++) {
      const y = TOP + r() * (H - TOP);
      const x = r() * w;
      if (Math.abs(x - pathX(y)) < 62) continue;
      const alt = 1 - y / H; // 0 abajo, 1 arriba
      const kind = alt > 0.82 ? "snow" : alt > 0.62 ? (r() < 0.6 ? "rock" : "pine") : alt > 0.3 ? (r() < 0.75 ? "pine" : "bush") : r() < 0.55 ? "flower" : "bush";
      items.push({ kind, x, y, s: (kind === "pine" ? 0.9 : 0.7) + r() * 0.8, c: p.flower[Math.floor(r() * p.flower.length)] });
      // los pinos crecen en grupitos
      if (kind === "pine" && r() < 0.5) for (let k = 0; k < 2; k++) {
        const x2 = x + (r() - 0.5) * 50, y2 = y + 6 + r() * 14;
        if (Math.abs(x2 - pathX(y2)) > 62) items.push({ kind, x: x2, y: y2, s: 0.7 + r() * 0.6 });
      }
    }
    items.sort((a, b) => a.y - b.y);
    const clouds = Array.from({ length: Math.max(4, Math.round(H / 420)) }, () => ({ x: r() * w, y: 40 + r() * (H * 0.75), s: 40 + r() * 50, d: -r() * 40 }));
    const starsArr = p.night ? Array.from({ length: 90 }, () => ({ x: r() * w, y: r() * H * 0.5, s: 0.6 + r() * 1.3, d: -r() * 4 })) : [];
    const hills = Array.from({ length: Math.round(H / 260) }, (_, i) => {
      const y = TOP + 120 + i * 260 + r() * 80;
      const left = i % 2 === 0;
      return { x: left ? -w * 0.05 : w * 1.05, y, rx: w * (0.28 + r() * 0.12), ry: 70 + r() * 50 };
    });
    return { items, clouds, stars: starsArr, hills };
    // pathX depende de nodes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, H, nodes, scene]);

  // ------------------------------------------------ al entrar: de la cima a tu nivel
  useEffect(() => {
    if (!w || !anim || !here) return;
    const el = box.current;
    if (!el) return;
    const top0 = window.scrollY;
    const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY + here.y - window.innerHeight * 0.55);
    if (Math.abs(target - top0) < 60) return;
    let stop = false;
    const cancel = () => (stop = true);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    let t0 = 0;
    let raf = 0;
    const tick = (now: number) => {
      if (stop) return;
      if (!t0) t0 = now + 900;
      const t = Math.min(1, Math.max(0, (now - t0) / 1900));
      window.scrollTo(0, top0 + (target - top0) * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
    // solo al entrar (cuando ya se conoce el ancho)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w > 0]);

  const popDelay = (g: number) => (anim ? 0.25 + g * Math.min(0.06, 1.6 / Math.max(1, totalTopics)) : 0);

  return (
    <div ref={box} className="relative -mx-5 overflow-hidden rounded-none md:mx-0 md:rounded-3xl" style={{ height: H }}>
      {w > 0 && deco && (
        <svg width={w} height={H} className="absolute inset-0" aria-hidden>
          <defs>
            <linearGradient id="lm-land" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={p.sky[0]} />
              <stop offset={(TOP * 0.55) / H} stopColor={p.sky[1]} />
              <stop offset={(TOP * 0.9) / H} stopColor={p.snow} />
              <stop offset={0.2} stopColor={p.snow} />
              <stop offset={0.32} stopColor={p.rock} />
              <stop offset={0.5} stopColor={p.forest} />
              <stop offset={0.72} stopColor={p.meadow} />
              <stop offset={1} stopColor={p.meadow2} />
            </linearGradient>
            <filter id="lm-soft" x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="lm-sh" x="-20%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="0" dy="3" stdDeviation="2" floodOpacity="0.25" />
            </filter>
          </defs>
          <rect width={w} height={H} fill="url(#lm-land)" />
          {/* cielo arriba: estrellas de noche y la cumbre */}
          {deco.stars.map((s, i) => (
            <circle key={i} className="sc-tw" cx={s.x} cy={s.y} r={s.s} fill="#fff" style={{ animationDelay: `${s.d}s` }} />
          ))}
          <path
            d={`M0 ${TOP + 40} L${cx - w * 0.36} ${TOP - 30} L${cx - w * 0.2} ${TOP - 6} L${cx} ${TOP - 120} L${cx + w * 0.18} ${TOP - 20} L${cx + w * 0.34} ${TOP - 46} L${w} ${TOP + 30} V${TOP + 120} H0 Z`}
            fill={p.snow}
          />
          <path d={`M${cx} ${TOP - 120} L${cx + w * 0.18} ${TOP - 20} L${cx + w * 0.34} ${TOP - 46} L${w} ${TOP + 30} V${TOP + 80} L${cx + 30} ${TOP + 40} Z`} fill={p.rock} opacity={0.35} />
          {/* lomas a los lados para dar relieve */}
          {deco.hills.map((h, i) => (
            <g key={i}>
              <ellipse cx={h.x} cy={h.y} rx={h.rx} ry={h.ry} fill="#000" opacity={0.07} />
              <ellipse cx={h.x} cy={h.y - 6} rx={h.rx * 0.96} ry={h.ry * 0.9} fill="#fff" opacity={0.06} />
            </g>
          ))}
          {/* nubes que pasan a distintas alturas */}
          <g className="sc-clouds">
            {deco.clouds.map((c, i) => (
              <g key={i} filter="url(#lm-soft)" fill={p.cloud} opacity={p.night ? 0.35 : 0.75}>
                <ellipse cx={c.x} cy={c.y} rx={c.s} ry={c.s * 0.32} />
                <ellipse cx={c.x - c.s * 0.3} cy={c.y - c.s * 0.16} rx={c.s * 0.42} ry={c.s * 0.3} />
                <ellipse cx={c.x + c.s * 0.25} cy={c.y - c.s * 0.2} rx={c.s * 0.36} ry={c.s * 0.3} />
              </g>
            ))}
          </g>
          {/* decorado según la altura: flores y arbustos abajo, pinos, rocas y nieve arriba */}
          {deco.items.map((d, i) => {
            const { x, y, s } = d;
            if (d.kind === "pine")
              return (
                <g key={i} filter="url(#lm-sh)">
                  <rect x={x - 1.5 * s} y={y - 4 * s} width={3 * s} height={8 * s} fill="#5A4030" />
                  <path d={`M${x} ${y - 34 * s} L${x + 13 * s} ${y - 4 * s} L${x - 13 * s} ${y - 4 * s} Z`} fill={p.pine} />
                  <path d={`M${x} ${y - 40 * s} L${x + 9 * s} ${y - 18 * s} L${x - 9 * s} ${y - 18 * s} Z`} fill={p.pine} />
                  <path d={`M${x} ${y - 40 * s} L${x + 9 * s} ${y - 18 * s} L${x} ${y - 20 * s} Z`} fill="#000" opacity={0.15} />
                </g>
              );
            if (d.kind === "bush")
              return (
                <g key={i}>
                  <ellipse cx={x} cy={y} rx={14 * s} ry={9 * s} fill={p.forest} />
                  <ellipse cx={x - 6 * s} cy={y - 4 * s} rx={7 * s} ry={6 * s} fill={p.meadow} opacity={0.7} />
                </g>
              );
            if (d.kind === "flower")
              return (
                <g key={i}>
                  <path d={`M${x} ${y} v-${7 * s}`} stroke={p.forest} strokeWidth={1.2} />
                  <circle cx={x} cy={y - 8 * s} r={2.6 * s} fill={d.c} />
                  <circle cx={x} cy={y - 8 * s} r={1} fill="#FFF3B0" />
                </g>
              );
            if (d.kind === "rock")
              return (
                <g key={i} filter="url(#lm-sh)">
                  <path d={`M${x - 14 * s} ${y} L${x - 8 * s} ${y - 11 * s} L${x + 3 * s} ${y - 14 * s} L${x + 14 * s} ${y} Z`} fill={p.rock} />
                  <path d={`M${x + 3 * s} ${y - 14 * s} L${x + 14 * s} ${y} L${x + 2 * s} ${y} Z`} fill="#000" opacity={0.18} />
                </g>
              );
            return <ellipse key={i} cx={x} cy={y} rx={18 * s} ry={5 * s} fill="#fff" opacity={0.7} />;
          })}
          {/* el camino: borde, relleno y línea central, se dibuja de abajo hacia arriba */}
          <motion.path d={road} fill="none" stroke={p.edge} strokeWidth={34} strokeLinecap="round" initial={anim ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          <motion.path d={road} fill="none" stroke={p.road} strokeWidth={26} strokeLinecap="round" initial={anim ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          <motion.path d={road} fill="none" stroke="#fff" strokeOpacity={p.night ? 0.35 : 0.8} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" initial={anim ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.6 }} />
        </svg>
      )}

      {/* cima */}
      {w > 0 && (
        <motion.div className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: summit.x, top: summit.y - 64 }} initial={anim ? { opacity: 0, y: -16 } : false} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, type: "spring", stiffness: 160, damping: 12 }}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-terra text-white shadow-lg ring-4 ring-white/70">
            <Flag size={20} />
          </span>
          <span className="mt-1 rounded-full bg-surface/90 px-3 py-1 text-center text-xs font-semibold shadow backdrop-blur">Cima · semestre {Math.round(total * 100)}%</span>
        </motion.div>
      )}

      {/* carteles de cada zona (materia) */}
      {w > 0 &&
        banners.map((b) => (
          <motion.div
            key={b.subject.id}
            className="absolute z-[2] -translate-x-1/2 -translate-y-1/2"
            style={{ left: cx, top: b.y }}
            initial={anim ? { opacity: 0, scale: 0.6 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: popDelay(nodes.findIndex((n) => n.subject.id === b.subject.id)), type: "spring", stiffness: 200, damping: 14 }}
          >
            <Link
              href={`/materias/${b.subject.id}`}
              className="flex items-center gap-2.5 rounded-2xl border-2 bg-surface/95 py-1.5 pl-1.5 pr-4 shadow-lg backdrop-blur transition hover:scale-[1.03]"
              style={{ borderColor: b.subject.accent }}
            >
              <SubjectIcon subject={b.subject} size={36} />
              <span className="leading-tight">
                <span className="block text-[0.62rem] uppercase tracking-wider text-parchment-faint">Zona {b.i + 1}</span>
                <span className="block font-serif text-base">{b.subject.name}</span>
                <span className="block text-[0.68rem] text-parchment-dim">
                  {b.seen}/{b.subject.topics.length} temas · {Math.round(b.prog * 100)}%
                </span>
              </span>
            </Link>
          </motion.div>
        ))}

      {/* niveles */}
      {w > 0 &&
        nodes.map((n) => {
          const t = n.subject.topics[n.topicIdx];
          const isHere = n === here;
          const size = n.current ? 62 : 52;
          const right = n.x < cx; // etiqueta del lado con más espacio
          return (
            <motion.div
              key={t.id}
              className="absolute z-[3]"
              style={{ left: n.x, top: n.y }}
              initial={anim ? { scale: 0, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: popDelay(n.g), type: "spring", stiffness: 260, damping: 13 }}
            >
              <Link href={`/materias/${n.subject.id}/${t.id}`} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ width: size, height: size }} aria-label={`Nivel ${n.topicIdx + 1}: ${t.title}`}>
                {/* estrellas */}
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-end gap-0.5">
                  {[0, 1, 2].map((k) => (
                    <Star
                      key={k}
                      size={k === 1 ? 15 : 12}
                      className={clsx(k === 1 ? "-translate-y-1" : "", k < n.stars ? "fill-[#FFD34E] text-[#C99A1E]" : "fill-white/50 text-black/20")}
                      strokeWidth={1.5}
                    />
                  ))}
                </span>
                {n.current && <span className="absolute -inset-2 animate-ping rounded-full opacity-40" style={{ background: n.subject.accent }} />}
                <span
                  className="relative grid h-full w-full place-items-center rounded-full border-[3px] border-white font-bold shadow-[0_5px_0_rgba(0,0,0,.25),0_8px_14px_rgba(0,0,0,.25)] transition group-hover:-translate-y-0.5"
                  style={{
                    background: n.done || n.progress > 0 ? `radial-gradient(circle at 35% 30%, #ffffff66, transparent 45%), ${n.subject.accent}` : "radial-gradient(circle at 35% 30%, #ffffff, #D9D4CC 70%)",
                    color: n.done || n.progress > 0 ? "#fff" : "#7A7065",
                    fontSize: n.current ? 22 : 18,
                  }}
                >
                  {n.topicIdx + 1}
                  {!n.done && n.progress > 0 && (
                    <svg className="absolute -inset-[3px]" viewBox="0 0 36 36" aria-hidden>
                      <circle cx="18" cy="18" r="16.5" fill="none" stroke="#FFD34E" strokeWidth="2.4" strokeDasharray={`${n.progress * 103.7} 200`} transform="rotate(-90 18 18)" strokeLinecap="round" />
                    </svg>
                  )}
                </span>
                {/* título del tema */}
                <span
                  className={clsx(
                    "pointer-events-none absolute top-1/2 w-max max-w-[9.5rem] -translate-y-1/2 rounded-xl bg-surface/90 px-2.5 py-1 text-xs leading-tight shadow backdrop-blur sm:max-w-[13rem]",
                    right ? "left-[calc(100%+10px)]" : "right-[calc(100%+10px)] text-right",
                  )}
                >
                  {t.title}
                </span>
                {/* tu lugar en el mapa */}
                {isHere && (
                  <span className={clsx("absolute top-1/2 -translate-y-1/2", right ? "right-[calc(100%+8px)]" : "left-[calc(100%+8px)]")}>
                    <motion.span className="block rounded-full bg-terra px-2.5 py-1 text-[0.68rem] font-semibold text-white shadow-lg" animate={anim ? { y: [0, -6, 0] } : undefined} transition={{ repeat: Infinity, duration: 1.4 }}>
                      Estás aquí
                    </motion.span>
                  </span>
                )}
              </Link>
            </motion.div>
          );
        })}

      {w > 0 && (
        <span className="absolute -translate-x-1/2 rounded-full bg-surface/85 px-3 py-1 text-xs text-parchment-dim shadow backdrop-blur" style={{ left: start.x, top: start.y - 12 }}>
          Inicio del camino
        </span>
      )}
    </div>
  );
}
