"use client";

import { motion } from "framer-motion";
import { ChevronDown, Flag } from "lucide-react";
import Link from "next/link";
import { type ReactElement, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ProgressRing } from "@/components/ui";
import { pct, seenCount, subjectProgress, topicProgress } from "@/lib/progress";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName, Subject } from "@/lib/types";

/*
 * Materias: el sendero a la cima visto en primera persona. Al bajar la página caminas por el camino de
 * tierra: pasas la pradera con flores y cercas, el bosque de pinos, las rocas y por último la nieve de la
 * cima. Cada materia es un cartel en su poste a un lado del camino; al tocarlo se abre la materia.
 * Todo se dibuja con una proyección en perspectiva sencilla (cámara a la altura de los ojos).
 */

// ------------------------------------------------------------------ paleta por escena
type Pal = {
  sky: [string, string, string];
  sun: { x: number; y: number; c: string; r: number; moon?: boolean };
  range: [string, string];
  meadow: string;
  forest: string;
  rock: string;
  snow: string;
  road: string;
  roadEdge: string;
  pine: string;
  pineDark: string;
  leaf: string;
  trunk: string;
  stone: string;
  flowers: string[];
  fog: string;
  cloud: string;
  night?: boolean;
};

const PAL: Record<SceneName, Pal> = {
  amanecer: {
    sky: ["#8C8CC6", "#E9B4B0", "#FBDCC4"],
    sun: { x: 0.22, y: 0.3, c: "#FFD9A6", r: 26 },
    range: ["#B3A2C6", "#9A8DB6"],
    meadow: "#94B878",
    forest: "#6E9670",
    rock: "#A9969E",
    snow: "#F6EAE6",
    road: "#CDAE8A",
    roadEdge: "#9C7E62",
    pine: "#4E7462",
    pineDark: "#36584A",
    leaf: "#7EA866",
    trunk: "#6E4E3A",
    stone: "#A8A2A0",
    flowers: ["#F2A6A0", "#FFE08A", "#E7C3F0", "#FFFFFF"],
    fog: "#F3CDBE",
    cloud: "#FFEDE2",
  },
  mediodia: {
    sky: ["#4C84C6", "#8DBCE8", "#DCEAF2"],
    sun: { x: 0.76, y: 0.14, c: "#FFF7DA", r: 24 },
    range: ["#AFC0D8", "#8FA8C8"],
    meadow: "#8FC46C",
    forest: "#5E9A5A",
    rock: "#A4A2AC",
    snow: "#FFFFFF",
    road: "#D6B98C",
    roadEdge: "#A3825E",
    pine: "#3E7050",
    pineDark: "#2A5440",
    leaf: "#74B05A",
    trunk: "#6E4A34",
    stone: "#AFAAA4",
    flowers: ["#F28B8B", "#FFE07A", "#FFFFFF", "#C9A6F0"],
    fog: "#D6E6F0",
    cloud: "#FFFFFF",
  },
  atardecer: {
    sky: ["#5A5696", "#E28C7A", "#F8C68C"],
    sun: { x: 0.24, y: 0.34, c: "#FFB46E", r: 30 },
    range: ["#B07A88", "#8A5C78"],
    meadow: "#A2A464",
    forest: "#6E7A50",
    rock: "#A0787C",
    snow: "#F6CDB0",
    road: "#C99E78",
    roadEdge: "#93684C",
    pine: "#4A5640",
    pineDark: "#343E30",
    leaf: "#8E9A50",
    trunk: "#5E3E2C",
    stone: "#A08884",
    flowers: ["#F28B6A", "#FFD27A", "#F0B6C6", "#FFF0D0"],
    fog: "#F0B892",
    cloud: "#FFD8B4",
  },
  noche: {
    sky: ["#0A1030", "#1E2862", "#33397A"],
    sun: { x: 0.74, y: 0.14, c: "#E6EAFF", r: 20, moon: true },
    range: ["#262C5E", "#1C2250"],
    meadow: "#2C4652",
    forest: "#22384A",
    rock: "#424878",
    snow: "#8E96C6",
    road: "#565C8A",
    roadEdge: "#3A3E6A",
    pine: "#1A2C3C",
    pineDark: "#121E2C",
    leaf: "#2A4652",
    trunk: "#2E2630",
    stone: "#565A84",
    flowers: ["#9AA6E6", "#E8D98A", "#C6B6F0", "#DDE2FF"],
    fog: "#2A3170",
    cloud: "#4E5494",
    night: true,
  },
};

// ------------------------------------------------------------------ colores
function hex(c: string) {
  if (c.startsWith("rgb")) return c.slice(c.indexOf("(") + 1, -1).split(",").map(Number);
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: string, b: string, t: number) {
  const A = hex(a), B = hex(b);
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * k)},${Math.round(A[1] + (B[1] - A[1]) * k)},${Math.round(A[2] + (B[2] - A[2]) * k)})`;
}
const smooth = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

// ------------------------------------------------------------------ el mundo
const GAP = 34; // metros entre materias
const FIRST = 20;
const ROAD = 1.25; // media anchura del camino
const FAR = 150;

function makeWorld(n: number) {
  const cards = Array.from({ length: n }, (_, i) => FIRST + i * GAP);
  const zEnd = (cards[n - 1] ?? FIRST) + 42;
  const pathX = (z: number) => 5.5 * Math.sin(z * 0.043) + 2.4 * Math.sin(z * 0.11 + 1);
  const base = (z: number) => {
    const climb = 0.1 * Math.min(z, zEnd) + 1.1 * Math.sin(Math.min(z, zEnd) * 0.07);
    const ramp = 15 * smooth((z - (zEnd - 62)) / 62); // la última cuesta, que se aplana en la cumbre
    if (z <= zEnd) return climb + ramp;
    return climb + 15 - 1.6 * (z - zEnd);
  };
  const eTop = base(zEnd);
  // cerca de la cima el terreno se vuelve una arista: cae hacia los lados
  const ridge = (z: number) => smooth((z - (zEnd - 55)) / 55);
  const ground = (z: number, u: number) => base(z) + 0.11 * u * (1 - ridge(z)) - ridge(z) * 0.6 * Math.max(0, Math.abs(u) - 2);
  return { cards, zEnd, eTop, pathX, base, ground, ridge };
}

type Deco = { k: "pine" | "tree" | "bush" | "rock" | "stone" | "tuft" | "flower" | "snow" | "fence" | "cairn" | "boulder"; z: number; u: number; s: number; c: number };

function makeDeco(w: ReturnType<typeof makeWorld>, sides: number[]) {
  const r = seeded(91);
  const out: Deco[] = [];
  const near = (z: number, u: number) => w.cards.some((cz, i) => Math.abs(z - cz) < 2.6 && Math.sign(u) === sides[i] && Math.abs(u) < 5.5);
  for (let z = 1.5; z < w.zEnd - 1; z += 0.45) {
    const a = w.base(z) / w.eTop; // altura relativa 0..1
    const tries = 3;
    for (let t = 0; t < tries; t++) {
      const side = r() < 0.5 ? -1 : 1;
      const d = ROAD + 0.9 + Math.pow(r(), 1.8) * 44;
      const u = side * d;
      if (near(z, u)) continue;
      const q = r();
      let k: Deco["k"] | null = null;
      if (a < 0.3) k = d < 4 ? (q < 0.45 ? "flower" : q < 0.85 ? "tuft" : "stone") : q < 0.12 ? "tree" : q < 0.3 ? "bush" : q < 0.62 ? "flower" : q < 0.9 ? "tuft" : "rock";
      else if (a < 0.62) k = d < 3.5 ? (q < 0.5 ? "tuft" : q < 0.75 ? "stone" : "flower") : q < 0.42 ? "pine" : q < 0.5 ? "tree" : q < 0.62 ? "bush" : q < 0.82 ? "tuft" : "rock";
      else if (a < 0.86) k = d < 3.5 ? (q < 0.55 ? "stone" : "tuft") : q < 0.2 ? "pine" : q < 0.5 ? "rock" : q < 0.62 ? "boulder" : q < 0.68 ? "cairn" : q < 0.88 ? "stone" : "tuft";
      else k = d < 3.5 ? (q < 0.6 ? "stone" : "snow") : q < 0.45 ? "snow" : q < 0.75 ? "rock" : q < 0.82 ? "cairn" : "boulder";
      if (k === "pine" && r() < 0.35 && a > 0.3) {
        // bosquecito
        for (let m = 0; m < 3; m++) out.push({ k: "pine", z: z + r() * 3, u: u + (r() - 0.5) * 6, s: 0.7 + r() * 0.7, c: r() });
      }
      out.push({ k, z: z + r() * 0.4, u, s: 0.6 + r() * 0.8, c: r() });
    }
  }
  // cerca de madera en la pradera, de un lado del camino
  for (let z = 3; z < w.zEnd * 0.32; z += 2.6) if (!near(z, -2.2)) out.push({ k: "fence", z, u: -(ROAD + 1.0), s: 1, c: 0 });
  return out.sort((a, b) => b.z - a.z);
}

// ------------------------------------------------------------------ componente

export function TrailWalk({ subjects }: { subjects: Subject[] }) {
  const topics = useApp((s) => s.topics);
  const scene = (useApp((s) => s.scene) ?? "mediodia") as SceneName;
  const rain = useApp((s) => s.rain) ?? false;
  const anim = useApp((s) => s.animations) ?? true;
  const P = PAL[scene];
  const n = subjects.length;
  const sides = useMemo(() => subjects.map((_, i) => (i % 2 === 0 ? 1 : -1)), [subjects]);
  const W0 = useMemo(() => makeWorld(n), [n]);
  const deco = useMemo(() => makeDeco(W0, sides), [W0, sides]);
  const stars = useMemo(() => {
    const r = seeded(5);
    return Array.from({ length: 110 }, () => ({ x: r(), y: r() * 0.45, s: 0.5 + r() * 1.3, d: -r() * 4 }));
  }, []);

  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [prog, setProg] = useState(0);
  const [intro, setIntro] = useState(anim ? 1 : 0);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  // el avance sale del scroll de la página
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current, st = stage.current;
      if (!el || !st) return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - st.offsetHeight;
      setProg(Math.max(0, Math.min(1, -r.top / Math.max(1, span))));
    };
    const on = () => (raf ||= requestAnimationFrame(read));
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  // entrada: llegas caminando al comienzo del sendero (2,2 s)
  useEffect(() => {
    if (!anim) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 2200);
      setIntro(1 - (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anim]);

  // paradas: inicio, cada materia y la cima; entre paradas el paso se acelera y frena
  const stops = [0, ...W0.cards.map((z) => z - 6.2), W0.zEnd - 1.5];
  const seg = prog * (stops.length - 1);
  const k = Math.min(stops.length - 2, Math.floor(seg));
  const u = seg - k;
  const eased = u < 0.12 ? 0 : u > 0.88 ? 1 : smooth((u - 0.12) / 0.76);
  const camZ = stops[k] + (stops[k + 1] - stops[k]) * eased - intro * 16;
  const here = Math.round(seg);

  const { w, h } = size;
  const f = h * 0.95;
  const yh = h * 0.44;
  const bob = 0.035 * Math.sin(camZ * 2.3);
  const camX = W0.pathX(camZ);
  const camE = W0.base(camZ) + 1.62 + bob;
  const yaw = (W0.pathX(camZ + 9) - camX) / 9;
  const pitch = Math.max(0, (W0.base(camZ + 12) - W0.base(camZ)) / 12) * 0.7;

  const proj = (x: number, yUp: number, z: number) => {
    const dz = z - camZ;
    return {
      x: w / 2 + (f * (x - camX - dz * yaw)) / dz,
      y: yh - (f * (yUp - camE - dz * pitch)) / dz,
      s: f / dz,
      dz,
    };
  };
  const at = (z: number, u: number, up = 0) => proj(W0.pathX(z) + u, W0.ground(z, u) + up, z);
  const fog = (dz: number) => Math.pow(Math.max(0, Math.min(1, (dz - 8) / (FAR - 8))), 0.75) * 0.88;
  const biome = (z: number) => {
    const a = W0.base(z) / W0.eTop;
    if (a < 0.3) return mix(P.meadow, P.forest, smooth(a / 0.3) * 0.35);
    if (a < 0.62) return mix(P.meadow, P.forest, 0.35 + smooth((a - 0.3) / 0.32) * 0.65);
    if (a < 0.86) return mix(P.forest, P.rock, smooth((a - 0.62) / 0.24));
    return mix(P.rock, P.snow, smooth((a - 0.86) / 0.1));
  };

  // ---------------------------------------------- terreno en franjas (de lejos a cerca)
  const LAT = [-80, -40, -18, -7, -(ROAD + 0.7), -ROAD, -0.42, 0.42, ROAD, ROAD + 0.7, 7, 18, 40, 80];
  const zs: number[] = [];
  for (let d = 0.35; d < FAR; d *= 1.075) zs.push(camZ + d);
  const bands: ReactElement[] = [];
  let farY = yh;
  if (w > 0) {
    for (let i = zs.length - 2; i >= 0; i--) {
      const z0 = zs[i], z1 = zs[i + 1];
      if (z0 > W0.zEnd + 30) continue;
      const A = LAT.map((uu) => at(z0, uu));
      const B = LAT.map((uu) => at(z1, uu));
      if (i === zs.length - 2) farY = B[7].y;
      const fz = fog(z1 - camZ);
      const stripe = Math.floor(z0 / 1.4) % 2 ? 0.035 : 0;
      const col = mix(mix(biome(z0), "#000000", stripe), P.fog, fz);
      const poly = (a: typeof A, b: typeof A, from: number, to: number) =>
        [...a.slice(from, to + 1).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`), ...b.slice(from, to + 1).reverse().map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)].join(" ");
      bands.push(<polygon key={`g${i}`} points={poly(A, B, 0, LAT.length - 1)} fill={col} stroke={col} strokeWidth={0.6} />);
      if (z0 < W0.zEnd + 1) {
        const edge = mix(P.roadEdge, P.fog, fz);
        const roadC = mix(mix(P.road, "#000000", Math.floor(z0 / 0.9) % 2 ? 0.022 : 0), P.fog, fz);
        bands.push(<polygon key={`e${i}`} points={poly(A, B, 4, 9)} fill={edge} />);
        bands.push(<polygon key={`r${i}`} points={poly(A, B, 5, 8)} fill={roadC} />);
        // huella más clara al centro, gastada por los pasos
        bands.push(<polygon key={`c${i}`} points={poly(A, B, 6, 7)} fill={mix(mix(P.road, "#ffffff", 0.1), P.fog, fz)} />);
      }
    }
  }

  // ---------------------------------------------- cosas a los lados
  const items: ReactElement[] = [];
  if (w > 0) {
    for (const d of deco) {
      const dz = d.z - camZ;
      if (dz < 0.6 || dz > FAR * 0.8) continue;
      if ((d.k === "flower" || d.k === "tuft") && dz > 26) continue;
      if (d.k === "stone" && dz > 50) continue;
      const p = at(d.z, d.u);
      if (p.x < -200 || p.x > w + 200) continue;
      const m = p.s; // píxeles por metro
      const fz = fog(dz);
      const C = (c: string) => mix(c, P.fog, fz);
      const key = `${d.k}${d.z.toFixed(2)}${d.u.toFixed(2)}`;
      const sh = <ellipse cx={p.x} cy={p.y} rx={0.6 * m * d.s} ry={0.12 * m * d.s} fill="#000" opacity={0.18 * (1 - fz)} />;
      switch (d.k) {
        case "pine": {
          const H = (5 + d.c * 4) * d.s * m;
          const Wd = H * 0.42;
          items.push(
            <g key={key}>
              <ellipse cx={p.x} cy={p.y} rx={Wd * 0.5} ry={Wd * 0.1} fill="#000" opacity={0.2 * (1 - fz)} />
              <rect x={p.x - H * 0.025} y={p.y - H * 0.16} width={H * 0.05} height={H * 0.16} fill={C(P.trunk)} />
              {[0, 1, 2, 3].map((t) => {
                const y0 = p.y - H * (0.12 + t * 0.21);
                const ww = Wd * (1 - t * 0.2);
                return (
                  <g key={t}>
                    <path d={`M${p.x} ${y0 - H * 0.34} L${p.x + ww / 2} ${y0} Q${p.x} ${y0 + H * 0.04} ${p.x - ww / 2} ${y0} Z`} fill={C(P.pine)} />
                    <path d={`M${p.x} ${y0 - H * 0.34} L${p.x + ww / 2} ${y0} Q${p.x + ww * 0.15} ${y0 + H * 0.03} ${p.x} ${y0 + H * 0.02} Z`} fill={C(P.pineDark)} />
                    {W0.base(d.z) / W0.eTop > 0.72 && <path d={`M${p.x} ${y0 - H * 0.34} L${p.x + ww * 0.18} ${y0 - H * 0.24} L${p.x - ww * 0.18} ${y0 - H * 0.24} Z`} fill={C(P.snow)} />}
                  </g>
                );
              })}
            </g>,
          );
          break;
        }
        case "tree": {
          const H = (4 + d.c * 2.5) * d.s * m;
          items.push(
            <g key={key}>
              {sh}
              <path d={`M${p.x - H * 0.04} ${p.y} L${p.x - H * 0.02} ${p.y - H * 0.5} L${p.x + H * 0.02} ${p.y - H * 0.5} L${p.x + H * 0.04} ${p.y} Z`} fill={C(P.trunk)} />
              <circle cx={p.x - H * 0.16} cy={p.y - H * 0.6} r={H * 0.22} fill={C(P.leaf)} />
              <circle cx={p.x + H * 0.15} cy={p.y - H * 0.62} r={H * 0.2} fill={C(mix(P.leaf, "#000000", 0.12))} />
              <circle cx={p.x} cy={p.y - H * 0.78} r={H * 0.24} fill={C(mix(P.leaf, "#ffffff", 0.08))} />
            </g>,
          );
          break;
        }
        case "bush": {
          const r0 = 0.55 * d.s * m;
          items.push(
            <g key={key}>
              {sh}
              <ellipse cx={p.x - r0 * 0.5} cy={p.y - r0 * 0.45} rx={r0 * 0.7} ry={r0 * 0.55} fill={C(mix(P.leaf, "#000000", 0.15))} />
              <ellipse cx={p.x + r0 * 0.45} cy={p.y - r0 * 0.5} rx={r0 * 0.65} ry={r0 * 0.55} fill={C(P.leaf)} />
              <ellipse cx={p.x} cy={p.y - r0 * 0.85} rx={r0 * 0.6} ry={r0 * 0.5} fill={C(mix(P.leaf, "#ffffff", 0.1))} />
            </g>,
          );
          break;
        }
        case "rock":
        case "boulder": {
          const r0 = (d.k === "boulder" ? 1.5 : 0.6) * d.s * m;
          items.push(
            <g key={key}>
              {sh}
              <path d={`M${p.x - r0} ${p.y} L${p.x - r0 * 0.7} ${p.y - r0 * 0.75} L${p.x - r0 * 0.1} ${p.y - r0 * 1.05} L${p.x + r0 * 0.6} ${p.y - r0 * 0.8} L${p.x + r0} ${p.y} Z`} fill={C(P.stone)} />
              <path d={`M${p.x - r0 * 0.1} ${p.y - r0 * 1.05} L${p.x + r0 * 0.6} ${p.y - r0 * 0.8} L${p.x + r0} ${p.y} L${p.x + r0 * 0.1} ${p.y} Z`} fill="#000" opacity={0.18 * (1 - fz)} />
              <path d={`M${p.x - r0 * 0.7} ${p.y - r0 * 0.75} L${p.x - r0 * 0.1} ${p.y - r0 * 1.05} L${p.x - r0 * 0.2} ${p.y - r0 * 0.7} Z`} fill="#fff" opacity={0.18 * (1 - fz)} />
              {W0.base(d.z) / W0.eTop > 0.8 && <path d={`M${p.x - r0 * 0.6} ${p.y - r0 * 0.8} L${p.x - r0 * 0.1} ${p.y - r0 * 1.05} L${p.x + r0 * 0.5} ${p.y - r0 * 0.82} Q${p.x} ${p.y - r0 * 0.7} ${p.x - r0 * 0.6} ${p.y - r0 * 0.8} Z`} fill={C(P.snow)} />}
            </g>,
          );
          break;
        }
        case "stone": {
          const r0 = 0.14 * d.s * m;
          items.push(<ellipse key={key} cx={p.x} cy={p.y - r0 * 0.3} rx={r0} ry={r0 * 0.55} fill={C(mix(P.stone, d.c < 0.5 ? "#ffffff" : "#000000", 0.12))} />);
          break;
        }
        case "tuft": {
          const hh = 0.3 * d.s * m;
          const col = C(mix(biome(d.z), d.c < 0.5 ? "#000000" : "#ffffff", 0.18));
          items.push(
            <path
              key={key}
              d={`M${p.x - hh * 0.3} ${p.y} q${hh * 0.05} ${-hh * 0.6} ${-hh * 0.25} ${-hh} M${p.x} ${p.y} q0 ${-hh * 0.7} ${hh * 0.08} ${-hh * 1.2} M${p.x + hh * 0.3} ${p.y} q0 ${-hh * 0.6} ${hh * 0.3} ${-hh * 0.9}`}
              stroke={col}
              strokeWidth={Math.max(0.6, hh * 0.08)}
              fill="none"
              strokeLinecap="round"
            />,
          );
          break;
        }
        case "flower": {
          const hh = 0.28 * d.s * m;
          const fc = P.flowers[Math.floor(d.c * P.flowers.length)];
          items.push(
            <g key={key}>
              <path d={`M${p.x} ${p.y} V${p.y - hh}`} stroke={C(P.forest)} strokeWidth={Math.max(0.5, hh * 0.06)} />
              <circle cx={p.x} cy={p.y - hh} r={Math.max(0.8, hh * 0.16)} fill={C(fc)} />
              <circle cx={p.x} cy={p.y - hh} r={Math.max(0.4, hh * 0.06)} fill={C("#FFF3B0")} />
            </g>,
          );
          break;
        }
        case "snow": {
          const r0 = 0.9 * d.s * m;
          items.push(<ellipse key={key} cx={p.x} cy={p.y} rx={r0} ry={r0 * 0.18} fill={C(P.snow)} opacity={0.9} />);
          break;
        }
        case "cairn": {
          const r0 = 0.3 * d.s * m;
          items.push(
            <g key={key}>
              {sh}
              {[0, 1, 2, 3].map((t) => (
                <ellipse key={t} cx={p.x + (t % 2 ? r0 * 0.1 : -r0 * 0.08)} cy={p.y - r0 * (0.3 + t * 0.55)} rx={r0 * (1 - t * 0.18)} ry={r0 * 0.32} fill={C(mix(P.stone, "#000000", t * 0.06))} />
              ))}
            </g>,
          );
          break;
        }
        case "fence": {
          const q = at(d.z + 2.6, d.u);
          const hh = 1.0 * m;
          items.push(
            <g key={key}>
              <rect x={p.x - 0.05 * m} y={p.y - hh} width={0.1 * m} height={hh} fill={C(P.trunk)} />
              {q.dz > 0.6 && (
                <>
                  <line x1={p.x} y1={p.y - hh * 0.8} x2={q.x} y2={q.y - q.s * 0.8} stroke={C(mix(P.trunk, "#ffffff", 0.1))} strokeWidth={Math.max(0.6, 0.06 * m)} />
                  <line x1={p.x} y1={p.y - hh * 0.45} x2={q.x} y2={q.y - q.s * 0.45} stroke={C(P.trunk)} strokeWidth={Math.max(0.6, 0.06 * m)} />
                </>
              )}
            </g>,
          );
          break;
        }
      }
    }
  }

  // ---------------------------------------------- carteles de las materias y cima
  const cardW = 300;
  const posts = subjects.map((s, i) => {
    const z = W0.cards[i];
    const uu = sides[i] * (ROAD + 1.6);
    const base = at(z, uu);
    const top = at(z, uu, 1.25);
    return { s, i, z, base, top, dz: z - camZ, scale: (base.s * 2.9) / cardW };
  });
  const summitP = at(W0.zEnd + 5, 0.8);
  const summitTop = at(W0.zEnd + 5, 0.8, 3.2);
  const altitude = Math.round(1200 + (W0.base(Math.max(0, camZ)) / W0.eTop) * 3400);

  const goTo = (stop: number) => {
    const el = wrap.current, st = stage.current;
    if (!el || !st) return;
    const span = el.offsetHeight - st.offsetHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (stop / (stops.length - 1)) * span, behavior: "smooth" });
  };

  return (
    <div ref={wrap} className="relative ml-[calc(50%-50vw)] w-screen" style={{ height: `calc(${(stops.length - 1) * 85}vh + 100dvh)` }}>
      <div ref={stage} className="sticky top-0 h-[calc(100dvh-4.5rem)] overflow-hidden md:top-14 md:h-[calc(100dvh-3.5rem)]">
        {w > 0 && (
          <svg width={w} height={h} className="absolute inset-0 block" aria-hidden>
            <defs>
              <linearGradient id="tw-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={P.sky[0]} />
                <stop offset="0.55" stopColor={P.sky[1]} />
                <stop offset="1" stopColor={P.sky[2]} />
              </linearGradient>
              <radialGradient id="tw-sun">
                <stop offset="0" stopColor={P.sun.c} stopOpacity="0.95" />
                <stop offset="0.25" stopColor={P.sun.c} stopOpacity="0.35" />
                <stop offset="1" stopColor={P.sun.c} stopOpacity="0" />
              </radialGradient>
              <filter id="tw-soft" x="-30%" y="-60%" width="160%" height="220%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
              <linearGradient id="tw-haze" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={P.fog} stopOpacity="0" />
                <stop offset="1" stopColor={P.fog} stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <rect width={w} height={h} fill="url(#tw-sky)" />
            {P.night && stars.map((s, i) => <circle key={i} className="sc-tw" cx={s.x * w} cy={s.y * h} r={s.s} fill="#fff" style={{ animationDelay: `${s.d}s` }} />)}
            <circle cx={P.sun.x * w - yaw * 60} cy={P.sun.y * h} r={P.sun.r * 6} fill="url(#tw-sun)" />
            <circle cx={P.sun.x * w - yaw * 60} cy={P.sun.y * h} r={P.sun.r} fill={P.sun.moon ? "#F4F2E6" : P.sun.c} />
            {/* nubes */}
            <g className="sc-clouds" opacity={P.night ? 0.4 : 0.85}>
              {[
                [0.15, 0.12, 90],
                [0.55, 0.22, 70],
                [0.85, 0.08, 60],
                [0.35, 0.3, 50],
              ].map(([x, y, s], i) => (
                <g key={i} filter="url(#tw-soft)" fill={P.cloud}>
                  <ellipse cx={x * w - yaw * 30} cy={y * h} rx={s} ry={s * 0.3} />
                  <ellipse cx={x * w - yaw * 30 - s * 0.3} cy={y * h - s * 0.15} rx={s * 0.42} ry={s * 0.3} />
                  <ellipse cx={x * w - yaw * 30 + s * 0.25} cy={y * h - s * 0.2} rx={s * 0.36} ry={s * 0.3} />
                </g>
              ))}
            </g>
            {/* cordillera lejana */}
            {[0, 1].map((L) => {
              const base = farY + 4;
              const amp = h * (0.17 - L * 0.06);
              const pts: string[] = [];
              const r = seeded(40 + L);
              for (let x = -40; x <= w + 40; x += 40) pts.push(`${x - yaw * (20 + L * 20)},${base - amp * (0.35 + 0.65 * Math.abs(Math.sin(x * 0.006 + L * 2)) * (0.6 + r() * 0.4))}`);
              return <polygon key={L} points={`${-60},${base + 2} ${pts.join(" ")} ${w + 60},${base + 2}`} fill={P.range[L]} opacity={0.85} />;
            })}
            <rect x={0} y={farY - h * 0.08} width={w} height={h * 0.1} fill="url(#tw-haze)" />
            {bands}
            {/* bandera de la cima */}
            {summitP.dz > 0.8 && (
              <g>
                <line x1={summitP.x} y1={summitP.y} x2={summitTop.x} y2={summitTop.y} stroke="#4E3A2A" strokeWidth={Math.max(1, summitP.s * 0.06)} />
                <path d={`M${summitTop.x} ${summitTop.y} l${summitP.s * 1.1} ${summitP.s * 0.3} l${-summitP.s * 1.1} ${summitP.s * 0.3} Z`} fill="#C8553D" className="ex-swing" style={{ transformOrigin: `${summitTop.x}px ${summitTop.y}px` }} />
              </g>
            )}
            {items}
            {/* postes de los carteles */}
            {posts.map((pp) =>
              pp.dz > 0.8 && pp.dz < FAR ? (
                <g key={pp.s.id}>
                  <ellipse cx={pp.base.x} cy={pp.base.y} rx={pp.base.s * 0.35} ry={pp.base.s * 0.08} fill="#000" opacity={0.2} />
                  <rect x={pp.base.x - pp.base.s * 0.07} y={pp.top.y} width={pp.base.s * 0.14} height={pp.base.y - pp.top.y} fill={mix(P.trunk, P.fog, fog(pp.dz))} />
                </g>
              ) : null,
            )}
          </svg>
        )}
        {rain && <div className="sky-rain pointer-events-none absolute inset-0" />}

        {/* carteles: la tarjeta de cada materia, como antes */}
        {w > 0 &&
          [...posts]
            .sort((a, b) => b.dz - a.dz)
            .map((pp) => {
              if (pp.dz < 1.1 || pp.dz > 90) return null;
              const s = pp.s;
              const prg = subjectProgress(s, topics);
              const done = seenCount(s, topics);
              const op = Math.min(1, (90 - pp.dz) / 25) * Math.min(1, (pp.dz - 1.1) / 1.2);
              return (
                <div
                  key={s.id}
                  className="absolute"
                  style={{ left: pp.top.x, top: pp.top.y, width: cardW, transform: `translate(-50%, -100%) scale(${pp.scale})`, transformOrigin: "50% 100%", opacity: op, pointerEvents: pp.scale > 0.35 ? "auto" : "none", zIndex: Math.round(1000 - pp.dz) }}
                >
                <motion.div
                  initial={anim ? { y: -60, opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2 + pp.i * 0.15, type: "spring", stiffness: 120, damping: 12 }}
                >
                  <Link href={`/materias/${s.id}`} className="card group relative block overflow-hidden p-5 shadow-2xl transition hover:border-accent/40" style={{ background: "rgb(var(--surface) / 0.94)" }}>
                    <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-2xl transition group-hover:opacity-40" style={{ background: s.accent }} />
                    <div className="relative flex items-start gap-4">
                      <SubjectIcon subject={s} size={52} />
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-2xl leading-tight">{s.name}</p>
                        <p className="text-sm text-parchment-dim">{s.tagline}</p>
                      </div>
                      <ProgressRing value={prg} color={s.accent}>
                        {pct(prg)}
                      </ProgressRing>
                    </div>
                    <div className="relative mt-4 flex gap-1">
                      {s.topics.map((t) => (
                        <span key={t.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-parchment/10">
                          <span className="block h-full rounded-full" style={{ width: pct(topicProgress(t, topics[t.id])), background: s.accent }} />
                        </span>
                      ))}
                    </div>
                    <p className="relative mt-2 text-xs text-parchment-faint">
                      {done}/{s.topics.length} temas vistos
                    </p>
                  </Link>
                </motion.div>
                </div>
              );
            })}

        {/* la cima */}
        {w > 0 && summitP.dz > 1 && summitP.dz < 60 && (
          <div
            className="absolute"
            style={{ left: summitTop.x, top: summitTop.y, transform: `translate(-50%, -115%) scale(${Math.min(1.4, (summitP.s * 2.2) / 240)})`, transformOrigin: "50% 100%", opacity: Math.min(1, (60 - summitP.dz) / 15) }}
          >
            <div className="flex w-[240px] flex-col items-center rounded-2xl bg-surface/90 px-4 py-3 text-center shadow-2xl backdrop-blur">
              <Flag className="text-terra" size={22} />
              <p className="mt-1 font-serif text-xl">Cima</p>
              <p className="text-xs text-parchment-dim">
                Semestre completo al {Math.round((subjects.reduce((a, s) => a + subjectProgress(s, topics), 0) / Math.max(1, n)) * 100)}%
              </p>
            </div>
          </div>
        )}

        {/* altitud y paradas */}
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2 rounded-full bg-surface/70 px-1.5 py-2 shadow backdrop-blur">
          {stops.map((_, i) => {
            const subj = subjects[i - 1];
            const label = i === 0 ? "Inicio" : i === stops.length - 1 ? "Cima" : subj?.name;
            return (
              <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Ir a ${label}`} title={label} className="grid h-5 w-5 place-items-center">
                <span
                  className="block rounded-full transition-all"
                  style={{
                    width: here === i ? 14 : 8,
                    height: here === i ? 14 : 8,
                    background: i === stops.length - 1 ? "rgb(var(--terra))" : subj ? subj.accent : "rgb(var(--parchment-faint))",
                    boxShadow: here === i ? "0 0 0 3px rgb(var(--surface)), 0 0 0 5px currentColor" : undefined,
                  }}
                />
              </button>
            );
          })}
        </div>
        <div className="absolute left-3 top-3 rounded-full bg-surface/75 px-3 py-1 text-xs text-parchment-dim shadow backdrop-blur">
          Altitud <span className="font-semibold tabular-nums text-parchment">{altitude.toLocaleString("es")} m</span>
        </div>
        {prog < 0.02 && (
          <motion.div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center text-xs text-parchment" animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <span className="scene-ink rounded-full bg-surface/60 px-3 py-1 backdrop-blur">Desliza para subir</span>
            <ChevronDown size={18} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
