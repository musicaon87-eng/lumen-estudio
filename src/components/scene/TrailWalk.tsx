"use client";

import { motion } from "framer-motion";
import { ChevronDown, Flag } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ProgressRing } from "@/components/ui";
import { pct, seenCount, subjectProgress, topicProgress } from "@/lib/progress";
import { seeded } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName, Subject } from "@/lib/types";

/*
 * Materias: el sendero a la cima visto en primera persona, dibujado en un <canvas> (rápido).
 * Desde el primer paso se sube: a un lado la ladera, al otro el valle, y al frente la cumbre.
 * La pradera da paso al bosque, a las rocas y a la nieve. Cada materia elegida es un cartel en su poste;
 * el sendero se alarga o se acorta según cuántas materias haya, pero siempre termina en la cima.
 */

// ------------------------------------------------------------------ paleta
type Pal = {
  sky: [string, string, string, string];
  sun: { x: number; y: number; c: string; r: number; moon?: boolean };
  range: [string, string, string];
  rangeSnow: string;
  meadow: string;
  meadow2: string;
  forest: string;
  rock: string;
  snow: string;
  road: string;
  roadEdge: string;
  pine: string;
  pineLit: string;
  leaf: string;
  leafLit: string;
  leafDark: string;
  trunk: string;
  stone: string;
  stoneLit: string;
  flowers: string[];
  fog: string;
  cloud: string;
  cloudShade: string;
  night?: boolean;
};

const PAL: Record<SceneName, Pal> = {
  amanecer: {
    sky: ["#7E82C2", "#B9A6D4", "#EDB8B0", "#FCDCC2"],
    sun: { x: 0.2, y: 0.36, c: "#FFD9A6", r: 26 },
    range: ["#C6B4D2", "#AE9EC4", "#9585B0"],
    rangeSnow: "#F6EAF0",
    meadow: "#97BA7A",
    meadow2: "#7FA86A",
    forest: "#5E8A66",
    rock: "#A8949C",
    snow: "#F6ECEA",
    road: "#CFAE8A",
    roadEdge: "#9A7C60",
    pine: "#3E6454",
    pineLit: "#5E8A6E",
    leaf: "#6E9A5C",
    leafLit: "#A6C68A",
    leafDark: "#4A7046",
    trunk: "#6A4A36",
    stone: "#A39C9C",
    stoneLit: "#D4CACA",
    flowers: ["#F2A6A0", "#FFE08A", "#E7C3F0", "#FFFFFF"],
    fog: "#EEC9C0",
    cloud: "#FFF0E6",
    cloudShade: "#D9B6C6",
  },
  mediodia: {
    sky: ["#3F78C0", "#6FA4DE", "#A9CDEE", "#E2EEF4"],
    sun: { x: 0.78, y: 0.13, c: "#FFF8DC", r: 24 },
    range: ["#BCCBDE", "#9EB3CF", "#8099BC"],
    rangeSnow: "#FFFFFF",
    meadow: "#92C46A",
    meadow2: "#78AE58",
    forest: "#4E8A50",
    rock: "#A2A0AA",
    snow: "#FFFFFF",
    road: "#D9BC8E",
    roadEdge: "#A4835E",
    pine: "#2E6044",
    pineLit: "#4E8A5C",
    leaf: "#5E9E4A",
    leafLit: "#9CCC74",
    leafDark: "#3E7238",
    trunk: "#6A4630",
    stone: "#A8A4A0",
    stoneLit: "#DCD8D2",
    flowers: ["#F28B8B", "#FFE07A", "#FFFFFF", "#C9A6F0"],
    fog: "#D2E4F0",
    cloud: "#FFFFFF",
    cloudShade: "#C9D8EA",
  },
  atardecer: {
    sky: ["#4E4C8E", "#9C6E9A", "#E8907A", "#F9C88C"],
    sun: { x: 0.22, y: 0.4, c: "#FFB46E", r: 30 },
    range: ["#C08A90", "#A06E84", "#80587A"],
    rangeSnow: "#FAD6BE",
    meadow: "#A6A462",
    meadow2: "#8E8E52",
    forest: "#62704A",
    rock: "#9C7478",
    snow: "#F8D2B6",
    road: "#CDA078",
    roadEdge: "#93684A",
    pine: "#3E4A36",
    pineLit: "#6E7A4A",
    leaf: "#7E8A48",
    leafLit: "#C2B068",
    leafDark: "#56603A",
    trunk: "#5A3A28",
    stone: "#9C8682",
    stoneLit: "#E2BFA8",
    flowers: ["#F28B6A", "#FFD27A", "#F0B6C6", "#FFF0D0"],
    fog: "#F2B48E",
    cloud: "#FFDCB8",
    cloudShade: "#C98A8E",
  },
  noche: {
    sky: ["#070B26", "#111A4A", "#1E2862", "#2E3474"],
    sun: { x: 0.76, y: 0.14, c: "#E6EAFF", r: 20, moon: true },
    range: ["#2A3164", "#20275A", "#181E4C"],
    rangeSnow: "#7C84BC",
    meadow: "#2A4450",
    meadow2: "#223A46",
    forest: "#1C3242",
    rock: "#3E4474",
    snow: "#8890C2",
    road: "#525884",
    roadEdge: "#363A66",
    pine: "#14243A",
    pineLit: "#24405A",
    leaf: "#22404C",
    leafLit: "#3A6272",
    leafDark: "#16303C",
    trunk: "#2A2230",
    stone: "#4E5280",
    stoneLit: "#7A80B0",
    flowers: ["#9AA6E6", "#E8D98A", "#C6B6F0", "#DDE2FF"],
    fog: "#262E6A",
    cloud: "#4A5290",
    cloudShade: "#262C60",
    night: true,
  },
};

// ------------------------------------------------------------------ utilidades de color
type RGB = [number, number, number];
const rgbOf = (c: string): RGB => {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const lerp = (a: RGB, b: RGB, t: number): RGB => {
  const k = t < 0 ? 0 : t > 1 ? 1 : t;
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
const css = (c: RGB) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const smooth = (t: number) => {
  const x = t < 0 ? 0 : t > 1 ? 1 : t;
  return x * x * x * (x * (x * 6 - 15) + 10);
};

// ------------------------------------------------------------------ el mundo
const GAP = 34; // metros entre materias
const FIRST = 22;
const ROAD = 0.95; // media anchura del camino (sendero angosto)
const LAT = [-95, -48, -24, -11, -5, -(ROAD + 0.45), -ROAD, -0.3, 0.3, ROAD, ROAD + 0.45, 5, 11, 24, 48, 95];
const R0 = 5, R1 = 10; // índices de LAT: del borde izquierdo al derecho del camino

function makeWorld(n: number) {
  const cards = Array.from({ length: n }, (_, i) => FIRST + i * GAP);
  const zEnd = (cards[n - 1] ?? FIRST) + 48;
  const eTop = Math.max(42, zEnd * 0.3);
  const pathX = (z: number) => 6 * Math.sin(z * 0.04) + 2.6 * Math.sin(z * 0.105 + 1);
  // se sube desde el primer paso; la cuesta se suaviza al llegar a la cumbre
  const E = (z: number) => {
    const t = Math.max(0, Math.min(1, z / zEnd));
    const e = eTop * (0.3 * t + 0.7 * (1 - Math.pow(1 - t, 1.9))) + 0.7 * Math.sin(z * 0.09) * (1 - t);
    return z <= zEnd ? e : eTop - 1.5 * (z - zEnd);
  };
  // a la derecha la ladera sube, a la izquierda baja al valle; cerca de la cima todo cae hacia los lados
  const ground = (z: number, u: number) => {
    const t = Math.max(0, Math.min(1, z / zEnd));
    const narrow = 0.04 + 0.55 * smooth((t - 0.55) / 0.45);
    const off = Math.max(0, Math.abs(u) - ROAD - 0.8);
    return E(z) + 0.17 * u * (1 - 0.75 * t) - narrow * Math.pow(off, 1.12) * (z > zEnd ? 1.6 : 1);
  };
  return { cards, zEnd, eTop, pathX, E, ground };
}
type World = ReturnType<typeof makeWorld>;

type Kind = "pine" | "tree" | "bush" | "rock" | "boulder" | "stone" | "clump" | "flower" | "snow" | "fence" | "cairn";
type Deco = { k: Kind; z: number; u: number; s: number; c: number };
const MIN_U: Record<Kind, number> = { pine: 3.6, tree: 4, boulder: 3.4, rock: 1.9, bush: 1.7, cairn: 2.2, snow: 2, clump: 0.55, flower: 0.6, stone: 0.4, fence: 0 };

function makeDeco(w: World, sides: number[]) {
  const r = seeded(91);
  const out: Deco[] = [];
  const nearPost = (z: number, u: number) => w.cards.some((cz, i) => Math.abs(z - cz) < 3 && Math.sign(u) === sides[i] && Math.abs(u) < 6.5);
  const push = (k: Kind, z: number, u: number, s: number) => {
    if (Math.abs(u) < ROAD + MIN_U[k] * s || nearPost(z, u) || z > w.zEnd - 2) return;
    out.push({ k, z, u, s, c: r() });
  };
  for (let z = 1.2; z < w.zEnd; z += 0.85) {
    const a = w.E(z) / w.eTop;
    for (let t = 0; t < 2; t++) {
      const side = r() < 0.5 ? -1 : 1;
      const d = ROAD + 0.6 + Math.pow(r(), 1.7) * 46;
      const u = side * d;
      const q = r();
      const s = 0.65 + r() * 0.7;
      let k: Kind;
      if (a < 0.28) k = q < 0.1 ? "tree" : q < 0.26 ? "bush" : q < 0.5 ? "flower" : q < 0.92 ? "clump" : "rock";
      else if (a < 0.6) k = q < 0.45 ? "pine" : q < 0.52 ? "tree" : q < 0.62 ? "bush" : q < 0.85 ? "clump" : "rock";
      else if (a < 0.84) k = q < 0.2 ? "pine" : q < 0.5 ? "rock" : q < 0.6 ? "boulder" : q < 0.66 ? "cairn" : q < 0.86 ? "stone" : "clump";
      else k = q < 0.42 ? "snow" : q < 0.74 ? "rock" : q < 0.8 ? "cairn" : q < 0.9 ? "boulder" : "stone";
      if (k === "pine" && r() < 0.4) for (let m = 0; m < 3; m++) push("pine", z + r() * 3, u + (r() - 0.5) * 7, 0.7 + r() * 0.6);
      push(k, z + r() * 0.5, u, s);
    }
    // matas de pasto y piedritas junto al camino, solo se dibujan de cerca
    if (a < 0.8) push("clump", z + r() * 0.8, (r() < 0.5 ? -1 : 1) * (ROAD + 0.7 + r() * 3), 0.6 + r() * 0.6);
    if (r() < 0.5) push("stone", z + r() * 0.8, (r() < 0.5 ? -1 : 1) * (ROAD + 0.45 + r() * 0.8), 0.6 + r() * 0.7);
  }
  // cerca de madera en la pradera
  for (let z = 3; z < w.zEnd * 0.3; z += 2.7) if (!nearPost(z, -2.3)) out.push({ k: "fence", z, u: -(ROAD + 1.1), s: 1, c: 0 });
  return out.sort((a, b) => b.z - a.z);
}

// ------------------------------------------------------------------ capas que no cambian (cielo y cordillera)
function makeSky(w: number, h: number, P: Pal) {
  const cv = document.createElement("canvas");
  cv.width = w + 240;
  cv.height = h;
  const g = cv.getContext("2d")!;
  const W = cv.width;
  const r = seeded(3);
  // degradado del cielo con un resplandor cálido sobre el horizonte
  const gr = g.createLinearGradient(0, 0, 0, h * 0.78);
  P.sky.forEach((c, i) => gr.addColorStop(i / 3, c));
  g.fillStyle = gr;
  g.fillRect(0, 0, W, h);
  const hz = g.createLinearGradient(0, h * 0.25, 0, h * 0.62);
  hz.addColorStop(0, P.fog + "00");
  hz.addColorStop(1, P.fog + (P.night ? "55" : "aa"));
  g.fillStyle = hz;
  g.fillRect(0, 0, W, h);
  const sx = P.sun.x * w + 120, sy = P.sun.y * h;

  if (P.night) {
    // vía láctea tenue en diagonal y estrellas de varios tamaños y colores
    g.save();
    g.translate(W * 0.5, h * 0.22);
    g.rotate(-0.42);
    const mw = g.createLinearGradient(0, -60, 0, 60);
    mw.addColorStop(0, "rgba(160,170,255,0)");
    mw.addColorStop(0.5, "rgba(170,180,255,0.13)");
    mw.addColorStop(1, "rgba(160,170,255,0)");
    g.fillStyle = mw;
    g.fillRect(-W, -60, W * 2, 120);
    g.restore();
    for (let i = 0; i < 420; i++) {
      const x = r() * W, y = r() * h * 0.6;
      const band = Math.abs((y - h * 0.22) - (x - W * 0.5) * -0.45) < 60;
      if (!band && r() < 0.35) continue;
      const big = r() < 0.06;
      g.globalAlpha = 0.25 + r() * 0.75;
      g.fillStyle = r() < 0.12 ? "#FFE6C4" : r() < 0.2 ? "#CFE0FF" : "#FFFFFF";
      g.beginPath();
      g.arc(x, y, big ? 1.6 : 0.4 + r() * 0.8, 0, 7);
      g.fill();
      if (big) {
        g.globalAlpha *= 0.35;
        g.fillRect(x - 4, y - 0.3, 8, 0.6);
        g.fillRect(x - 0.3, y - 4, 0.6, 8);
      }
    }
    g.globalAlpha = 1;
  }

  // sol o luna con su halo; al amanecer y atardecer, rayos suaves
  const halo = g.createRadialGradient(sx, sy, 0, sx, sy, P.sun.r * 11);
  halo.addColorStop(0, P.sun.c + "ee");
  halo.addColorStop(0.12, P.sun.c + "88");
  halo.addColorStop(0.4, P.sun.c + "22");
  halo.addColorStop(1, P.sun.c + "00");
  g.fillStyle = halo;
  g.fillRect(0, 0, W, h);
  if (!P.night && P.sun.y > 0.25) {
    g.save();
    g.translate(sx, sy);
    for (let k = 0; k < 9; k++) {
      const a = -Math.PI * 0.95 + (k / 8) * Math.PI * 0.9 + (r() - 0.5) * 0.1;
      const len = h * (0.6 + r() * 0.5);
      const ray = g.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
      ray.addColorStop(0, P.sun.c + "40");
      ray.addColorStop(1, P.sun.c + "00");
      g.fillStyle = ray;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(a - 0.04) * len, Math.sin(a - 0.04) * len);
      g.lineTo(Math.cos(a + 0.04) * len, Math.sin(a + 0.04) * len);
      g.closePath();
      g.fill();
    }
    g.restore();
  }
  g.fillStyle = P.sun.moon ? "#F4F2E6" : P.sun.c;
  g.beginPath();
  g.arc(sx, sy, P.sun.r, 0, 7);
  g.fill();
  if (P.sun.moon) {
    g.fillStyle = "rgba(190,186,170,.45)";
    [[-6, -4, 4], [7, 5, 3], [2, -9, 2.2], [-9, 7, 2.6]].forEach(([dx, dy, rr]) => {
      g.beginPath();
      g.arc(sx + dx, sy + dy, rr, 0, 7);
      g.fill();
    });
  }

  // cirros: velos altos y delgados
  g.save();
  g.filter = "blur(1.5px)";
  for (let i = 0; i < 6; i++) {
    const x0 = r() * W, y0 = h * (0.04 + r() * 0.16), len = 120 + r() * 220;
    g.strokeStyle = P.cloud;
    g.globalAlpha = P.night ? 0.12 : 0.32;
    for (let k = 0; k < 5; k++) {
      g.lineWidth = 1 + r() * 3;
      g.beginPath();
      g.moveTo(x0, y0 + k * 4);
      g.quadraticCurveTo(x0 + len * 0.5, y0 - 10 + k * 3 + r() * 6, x0 + len, y0 + 6 + k * 4);
      g.stroke();
    }
  }
  g.restore();

  // cúmulos con volumen: base plana en sombra, cuerpo y bordes iluminados del lado del sol
  const shade = rgbOf(P.cloudShade), light = rgbOf(P.cloud);
  const cumulus = (cx: number, cy: number, s: number, far: number) => {
    const puffs: [number, number, number][] = [];
    const n = 9 + Math.floor(r() * 6);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const px = cx + (t - 0.5) * s * 2.2 + (r() - 0.5) * s * 0.2;
      const top = Math.sin(t * Math.PI);
      const pr = s * (0.24 + top * 0.32 + r() * 0.12);
      puffs.push([px, cy - top * s * 0.32 - pr * 0.35, pr]);
    }
    const fade = (c: RGB) => css(lerp(c, rgbOf(P.fog), far * 0.55));
    g.save();
    g.globalAlpha = P.night ? 0.5 : 1;
    // sombra de la base
    g.filter = "blur(3px)";
    g.fillStyle = fade(shade);
    for (const [x, y, pr] of puffs) {
      g.beginPath();
      g.arc(x, y + pr * 0.25, pr, 0, 7);
      g.fill();
    }
    // cuerpo
    g.filter = "blur(1.2px)";
    for (const [x, y, pr] of puffs) {
      const lx = Math.sign(sx - x) * pr * 0.35;
      const cg = g.createRadialGradient(x + lx, y - pr * 0.45, pr * 0.1, x, y, pr);
      cg.addColorStop(0, fade(lerp(light, [255, 255, 255], 0.5)));
      cg.addColorStop(0.55, fade(light));
      cg.addColorStop(1, fade(lerp(light, shade, 0.55)));
      g.fillStyle = cg;
      g.beginPath();
      g.arc(x, y, pr, 0, 7);
      g.fill();
    }
    // base plana
    g.filter = "blur(2px)";
    g.fillStyle = fade(lerp(light, shade, 0.7));
    g.beginPath();
    g.ellipse(cx, cy + s * 0.02, s * 1.15, s * 0.1, 0, 0, 7);
    g.fill();
    g.restore();
  };
  for (let i = 0; i < 4; i++) cumulus(r() * W, h * (0.32 + r() * 0.08), 26 + r() * 22, 0.8); // lejanos, cerca del horizonte
  for (let i = 0; i < 4; i++) cumulus(r() * W, h * (0.12 + r() * 0.14), 50 + r() * 45, 0); // cercanos
  g.filter = "none";
  return cv;
}

function makeRange(w: number, h: number, P: Pal) {
  const cv = document.createElement("canvas");
  const H = Math.round(h * 0.42);
  cv.width = w + 400;
  cv.height = H;
  const g = cv.getContext("2d")!;
  const r = seeded(17);
  for (let L = 0; L < 3; L++) {
    const amp = H * (0.95 - L * 0.24);
    const pts: [number, number][] = [];
    let y = H * 0.5;
    for (let x = -20; x <= cv.width + 20; x += 14) {
      y += (r() - 0.5) * 22 + Math.sin(x * 0.012 + L * 3) * 3;
      y = Math.max(H - amp, Math.min(H * 0.92, y));
      pts.push([x, y]);
    }
    g.fillStyle = P.range[L];
    g.beginPath();
    g.moveTo(-20, H);
    pts.forEach(([x, yy]) => g.lineTo(x, yy));
    g.lineTo(cv.width + 20, H);
    g.fill();
    // nieve en las crestas más altas
    if (L < 2) {
      g.fillStyle = P.rangeSnow;
      g.globalAlpha = L === 0 ? 0.85 : 0.5;
      for (let i = 1; i < pts.length - 1; i++) {
        const [x, yy] = pts[i];
        if (yy < H - amp * 0.7 && pts[i - 1][1] > yy && pts[i + 1][1] > yy) {
          g.beginPath();
          g.moveTo(x, yy);
          g.lineTo(x + 16, yy + 12);
          g.lineTo(x + 7, yy + 10);
          g.lineTo(x + 2, yy + 16);
          g.lineTo(x - 6, yy + 9);
          g.lineTo(x - 14, yy + 12);
          g.closePath();
          g.fill();
        }
      }
      g.globalAlpha = 1;
    }
    const hz = g.createLinearGradient(0, H * 0.4, 0, H);
    hz.addColorStop(0, P.fog + "00");
    hz.addColorStop(1, P.fog + (L === 2 ? "cc" : "88"));
    g.fillStyle = hz;
    g.fillRect(0, 0, cv.width, H);
  }
  return cv;
}

function makeGrain() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 96;
  const g = cv.getContext("2d")!;
  const r = seeded(12);
  for (let i = 0; i < 700; i++) {
    g.fillStyle = r() < 0.5 ? "rgba(0,0,0,.5)" : "rgba(255,255,255,.5)";
    g.fillRect(r() * 96, r() * 96, 1 + (r() < 0.2 ? 1 : 0), 1);
  }
  return cv;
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
  const stopCount = n + 2;

  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const summitEl = useRef<HTMLDivElement>(null);
  const altEl = useRef<HTMLSpanElement>(null);
  const hintEl = useRef<HTMLDivElement>(null);
  const layers = useRef<{ sky?: HTMLCanvasElement; range?: HTMLCanvasElement; grain?: CanvasPattern | null; w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const intro = useRef(anim ? 1 : 0);
  const lastCam = useRef(0);
  const stride = useRef(0);
  const walking = useRef<number>(0); // rAF de la caminata automática (0 = quieto)
  const [here, setHere] = useState(0);
  const hereRef = useRef(0);

  const draw = useCallback(() => {
    const cv = canvas.current, el = wrap.current, st = stage.current;
    const L = layers.current;
    if (!cv || !el || !st || !L.sky || !L.range) return;
    const { w, h, dpr } = L;
    const g = cv.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    // en pantallas angostas el cartel se mira desde más atrás y es más grande, para que quepa entero
    const narrow = w < 640;
    const f = Math.min(h * 0.9, w * 1.15); // en vertical el campo de visión se abre
    const cardWorld = narrow ? 3.5 : 2.9;
    const stopDist = Math.max(6.4, Math.min(9, (f * 2.6) / (w / 2)));
    const stops = [0, ...W0.cards.map((z) => z - stopDist), W0.zEnd - 8.5];
    // avance según el scroll, con pausa en cada parada
    const span = el.offsetHeight - st.offsetHeight;
    const prog = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / Math.max(1, span)));
    const seg = prog * (stops.length - 1);
    const k = Math.min(stops.length - 2, Math.floor(seg));
    const uu = seg - k;
    const eased = uu < 0.12 ? 0 : uu > 0.88 ? 1 : smooth((uu - 0.12) / 0.76);
    const camZ = stops[k] + (stops[k + 1] - stops[k]) * eased - intro.current * 14;
    const hereNow = Math.round(seg);
    if (hereNow !== hereRef.current) {
      hereRef.current = hereNow;
      setHere(hereNow);
    }

    const yh = h * (narrow ? 0.42 : 0.47);
    const camX = W0.pathX(camZ);
    // al caminar la cabeza sube y baja con cada paso y se mece un poco de lado a lado
    const v = Math.min(1, Math.abs(camZ - lastCam.current) * 2.2);
    lastCam.current = camZ;
    stride.current = stride.current * 0.85 + v * 0.15;
    const step = stride.current;
    const camE = W0.E(camZ) + 1.62 + (0.03 + 0.07 * step) * Math.sin(camZ * 2.3);
    const roll = 0.008 * step * Math.sin(camZ * 1.15);
    g.translate(w / 2, h / 2);
    g.rotate(roll);
    g.scale(1 + Math.abs(roll) * 1.6, 1 + Math.abs(roll) * 1.6);
    g.translate(-w / 2, -h / 2);
    const yaw = (W0.pathX(camZ + 9) - camX) / 9;
    const pitch = Math.max(0, Math.min(0.32, ((W0.E(camZ + 14) - W0.E(camZ)) / 14) * 0.6));
    const FAR = Math.min(W0.zEnd + 40 - camZ, 340);
    const fogRGB = rgbOf(P.fog);
    const fogAt = (dz: number) => Math.pow(Math.max(0, Math.min(1, (dz - 6) / 300)), 0.7) * 0.9;
    const P2 = { x: 0, y: 0, s: 0 };
    const proj = (z: number, u: number, up = 0) => {
      const dz = z - camZ;
      const X = W0.pathX(z) + u;
      P2.x = w / 2 + (f * (X - camX - dz * yaw)) / dz;
      P2.y = yh - (f * (W0.ground(z, u) + up - camE - dz * pitch)) / dz;
      P2.s = f / dz;
      return P2;
    };

    // ---- cielo, mar de nubes y cordillera
    g.drawImage(L.sky, -120 - yaw * 60, 0, w + 240, h);
    const farZ = camZ + FAR;
    const fy = yh - (f * (W0.E(farZ) - camE - FAR * pitch)) / FAR;
    const rangeH = L.range.height;
    g.drawImage(L.range, -200 - yaw * 90, Math.min(h * 0.6, fy) - rangeH + 8, w + 400, rangeH);
    const altFrac = W0.E(camZ) / W0.eTop;
    if (altFrac > 0.45) {
      // al subir, las nubes quedan abajo
      const cy = yh + (f * (camE - W0.eTop * 0.42)) / 320 - pitch * f * 0.3;
      g.globalAlpha = Math.min(1, (altFrac - 0.45) / 0.3) * (P.night ? 0.5 : 0.85);
      const r = seeded(8);
      for (let i = 0; i < 26; i++) {
        const x = r() * (w + 200) - 100 - yaw * 70;
        const rr = 40 + r() * 70;
        const cg = g.createRadialGradient(x, cy, 0, x, cy, rr);
        cg.addColorStop(0, P.cloud);
        cg.addColorStop(1, P.cloud + "00");
        g.fillStyle = cg;
        g.beginPath();
        g.ellipse(x, cy + (r() - 0.5) * 16, rr * 1.6, rr * 0.45, 0, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }

    // ---- terreno en franjas de lejos a cerca, con las cosas de cada franja
    const zs: number[] = [];
    for (let d = 0.4; d < FAR; d *= 1.065) zs.push(camZ + d);
    zs.push(camZ + FAR);
    const A: { x: number; y: number }[] = LAT.map(() => ({ x: 0, y: 0 }));
    const B: { x: number; y: number }[] = LAT.map(() => ({ x: 0, y: 0 }));
    const meadow = rgbOf(P.meadow), meadow2 = rgbOf(P.meadow2), forest = rgbOf(P.forest), rock = rgbOf(P.rock), snow = rgbOf(P.snow);
    const road = rgbOf(P.road), edge = rgbOf(P.roadEdge), worn = lerp(road, [255, 255, 255], 0.12);
    const biome = (e: number, stripe: boolean): RGB => {
      const a = e / W0.eTop;
      let c: RGB;
      if (a < 0.28) c = lerp(meadow, meadow2, smooth(a / 0.28));
      else if (a < 0.6) c = lerp(meadow2, forest, smooth((a - 0.28) / 0.32));
      else if (a < 0.84) c = lerp(forest, rock, smooth((a - 0.6) / 0.24));
      else c = lerp(rock, snow, smooth((a - 0.84) / 0.1));
      return stripe ? lerp(c, [0, 0, 0], 0.03) : c;
    };
    let di = 0; // índice en deco (ordenado de lejos a cerca)
    while (di < deco.length && deco[di].z > farZ) di++;
    for (let i = zs.length - 2; i >= 0; i--) {
      const z0 = zs[i], z1 = zs[i + 1];
      for (let j = 0; j < LAT.length; j++) {
        proj(z0, LAT[j]);
        A[j].x = P2.x;
        A[j].y = P2.y;
        proj(z1, LAT[j]);
        B[j].x = P2.x;
        B[j].y = P2.y;
      }
      const fz = fogAt(z1 - camZ);
      const stripe = Math.floor(z0 / 1.6) % 2 === 0;
      for (let j = 0; j < LAT.length - 1; j++) {
        const onRoad = j >= R0 && j < R1 && z0 < W0.zEnd + 1;
        let c: RGB;
        if (onRoad) c = j === R0 || j === R1 - 1 ? edge : j === 7 ? worn : lerp(road, [0, 0, 0], Math.floor(z0 / 0.8) % 2 ? 0.025 : 0);
        else c = biome(W0.ground(z0, (LAT[j] + LAT[j + 1]) / 2), stripe);
        const col = css(lerp(c, fogRGB, fz));
        g.fillStyle = col;
        g.strokeStyle = col;
        g.lineWidth = 0.8;
        g.beginPath();
        g.moveTo(A[j].x, A[j].y);
        g.lineTo(A[j + 1].x, A[j + 1].y);
        g.lineTo(B[j + 1].x, B[j + 1].y);
        g.lineTo(B[j].x, B[j].y);
        g.closePath();
        g.fill();
        g.stroke();
      }
      // textura cercana: briznas de pasto y piedritas en el camino, ancladas al mundo (no parpadean)
      if (z0 - camZ < 16 && z1 > z0) {
        const rowStep = 0.32;
        for (let zr = Math.ceil(z0 / rowStep) * rowStep; zr < z1; zr += rowStep) {
          const seed = Math.floor(zr / rowStep);
          const hash = (k: number) => {
            const v = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
            return v - Math.floor(v);
          };
          const a = W0.E(zr) / W0.eTop;
          const blade = css(lerp(biome(W0.E(zr), false), [0, 0, 0], 0.22));
          const bladeLit = css(lerp(biome(W0.E(zr), false), [255, 255, 255], 0.18));
          if (a < 0.86) {
            g.lineWidth = 1;
            for (let k = 0; k < 12; k++) {
              const side = hash(k) < 0.5 ? -1 : 1;
              const u = side * (ROAD + 0.5 + hash(k + 40) * 6);
              const q = proj(zr, u);
              const hh = Math.max(2, q.s * 0.09);
              if (q.x < -10 || q.x > w + 10) continue;
              g.strokeStyle = k % 3 ? blade : bladeLit;
              g.beginPath();
              g.moveTo(q.x, q.y);
              g.lineTo(q.x - hh * 0.25, q.y - hh);
              g.moveTo(q.x, q.y);
              g.lineTo(q.x + hh * 0.3, q.y - hh * 0.85);
              g.stroke();
            }
          }
          if (z0 - camZ < 11) {
            for (let k = 0; k < 3; k++) {
              const u = (hash(k + 80) * 2 - 1) * (ROAD - 0.15);
              const q = proj(zr, u);
              const rr = Math.max(0.8, q.s * 0.025 * (0.6 + hash(k + 90)));
              g.fillStyle = css(lerp(rgbOf(P.road), hash(k + 70) < 0.5 ? [0, 0, 0] : [255, 255, 255], 0.18));
              g.beginPath();
              g.ellipse(q.x, q.y, rr, rr * 0.5, 0, 0, 7);
              g.fill();
            }
          }
        }
      }
      // cosas que están en esta franja
      while (di < deco.length && deco[di].z >= z0) {
        drawDeco(g, deco[di], camZ, proj, P2, fogAt, fogRGB, P, w, W0);
        di++;
      }
      // postes de los carteles
      for (let c = 0; c < n; c++) {
        const cz = W0.cards[c];
        if (cz >= z0 && cz < z1) {
          const uP = sides[c] * (ROAD + 1.7);
          const b = proj(cz, uP);
          const bx = b.x, by = b.y, bs = b.s;
          const t = proj(cz, uP, 1.3);
          g.fillStyle = "rgba(0,0,0,.22)";
          g.beginPath();
          g.ellipse(bx, by, bs * 0.4, bs * 0.08, 0, 0, 7);
          g.fill();
          g.fillStyle = css(lerp(rgbOf(P.trunk), fogRGB, fogAt(cz - camZ)));
          g.fillRect(bx - bs * 0.075, t.y, bs * 0.15, by - t.y);
          g.fillStyle = "rgba(255,255,255,.12)";
          g.fillRect(bx - bs * 0.075, t.y, bs * 0.04, by - t.y);
        }
      }
      // la cima: mojón de piedras, bandera y letrero
      const sz = W0.zEnd - 0.5;
      if (sz >= z0 && sz < z1) drawSummit(g, sz, proj, P2, P, fogAt(sz - camZ), fogRGB);
    }

    // textura de grano sobre el terreno
    if (L.grain) {
      g.globalAlpha = 0.07;
      g.fillStyle = L.grain;
      g.fillRect(0, Math.max(0, fy - 20), w, h);
      g.globalAlpha = 1;
    }

    // ---- carteles (HTML) sobre sus postes
    for (let c = 0; c < n; c++) {
      const elc = cardEls.current[c];
      if (!elc) continue;
      const cz = W0.cards[c];
      const dz = cz - camZ;
      if (dz < 2.6 || dz > 110) {
        elc.style.visibility = "hidden";
        continue;
      }
      const t = proj(cz, sides[c] * (ROAD + 1.7), 1.3);
      const scale = Math.min(narrow ? 1 : 1.25, (t.s * cardWorld) / 300);
      const half = 150 * scale;
      const cx = Math.max(half + 8, Math.min(w - half - 40, t.x));
      elc.style.visibility = "visible";
      elc.style.transform = `translate3d(${cx.toFixed(1)}px, ${t.y.toFixed(1)}px, 0) translate(-50%, -100%) scale(${scale.toFixed(3)})`;
      elc.style.opacity = String(Math.min(1, (110 - dz) / 30) * Math.min(1, (dz - 2.6) / 1.5));
      elc.style.zIndex = String(Math.round(1000 - dz));
      elc.style.pointerEvents = scale > 0.22 ? "auto" : "none";
    }
    const se = summitEl.current;
    if (se) {
      const sz = W0.zEnd - 0.5;
      const dz = sz - camZ;
      if (dz > 1.5 && dz < 40 && hereRef.current !== stopCount - 1) {
        const t = proj(sz, 0, 5.4);
        se.style.visibility = "visible";
        se.style.transform = `translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, 0) translate(-50%, -100%) scale(${Math.min(1.3, Math.max(0.35, (t.s * 2.4) / 240)).toFixed(3)})`;
        se.style.opacity = String(Math.min(1, (40 - dz) / 12));
      } else se.style.visibility = "hidden";
    }
    if (altEl.current) altEl.current.textContent = `${Math.round(1100 + Math.max(0, altFrac) * 3600).toLocaleString("es")} m`;
    if (hintEl.current) hintEl.current.style.opacity = prog < 0.02 ? "1" : "0";
  }, [P, W0, deco, n, sides]);

  // tamaño del lienzo y capas fijas
  useLayoutEffect(() => {
    const st = stage.current, cv = canvas.current;
    if (!st || !cv) return;
    const setup = () => {
      const w = st.clientWidth, h = st.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.5 : 1.75);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      const g = cv.getContext("2d")!;
      layers.current = { w, h, dpr, sky: makeSky(w, h, P), range: makeRange(w, h, P), grain: g.createPattern(makeGrain(), "repeat") };
      draw();
    };
    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(st);
    return () => ro.disconnect();
  }, [P, draw]);

  // redibujar al hacer scroll (una vez por cuadro)
  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          draw();
        });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [draw]);

  // entrada: llegas caminando al comienzo del sendero (2,2 s)
  useEffect(() => {
    if (!anim) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 2200);
      intro.current = Math.pow(1 - t, 3);
      draw();
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anim, draw]);

  /** Camina hasta una parada: el scroll avanza solo, a paso de caminata (1,4 a 3,2 s). */
  const goTo = useCallback(
    (stop: number) => {
      const el = wrap.current, st = stage.current;
      if (!el || !st) return;
      const span = el.offsetHeight - st.offsetHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const from = window.scrollY;
      const to = top + (Math.max(0, Math.min(stopCount - 1, stop)) / (stopCount - 1)) * span;
      cancelAnimationFrame(walking.current);
      const dist = Math.abs(to - from) / Math.max(1, span / (stopCount - 1));
      const dur = Math.min(4300, Math.max(1900, 1200 + dist * 1200));
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = 0.5 - Math.cos(Math.PI * t) / 2;
        window.scrollTo(0, from + (to - from) * e);
        walking.current = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      walking.current = requestAnimationFrame(tick);
    },
    [stopCount],
  );

  // si sueltas el scroll a mitad de camino, terminas de caminar hasta el siguiente cartel
  useEffect(() => {
    let timer = 0;
    let lastY = window.scrollY;
    let dir = 0;
    const stop = () => {
      cancelAnimationFrame(walking.current);
      walking.current = 0;
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) dir = Math.sign(y - lastY);
      lastY = y;
      if (walking.current) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const el = wrap.current, st = stage.current;
        if (!el || !st) return;
        const span = el.offsetHeight - st.offsetHeight;
        const r = -el.getBoundingClientRect().top / Math.max(1, span);
        if (r <= 0 || r >= 1) return;
        const seg = r * (stopCount - 1);
        const frac = seg - Math.floor(seg);
        if (frac < 0.04 || frac > 0.96) return;
        goTo(dir >= 0 ? Math.ceil(seg) : Math.floor(seg));
      }, 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      window.clearTimeout(timer);
      stop();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, [goTo, stopCount]);

  if (n === 0)
    return (
      <div className="card p-8 text-center">
        <p className="font-serif text-xl">Aún no elegiste materias</p>
        <p className="mt-1 text-sm text-parchment-dim">Elige las de este semestre y aparecerán en el sendero a la cima.</p>
        <Link href="/materias/seleccion" className="mt-4 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-ink">
          Elegir materias
        </Link>
      </div>
    );

  const total = subjects.reduce((a, s) => a + subjectProgress(s, topics), 0) / n;
  const seenTotal = subjects.reduce((a, s) => a + seenCount(s, topics), 0);
  const topicsTotal = subjects.reduce((a, s) => a + s.topics.length, 0);

  return (
    <div ref={wrap} className="relative ml-[calc(50%-50vw)] w-screen" style={{ height: `calc(${(stopCount - 1) * 80}vh + 100dvh)` }}>
      <div ref={stage} className="sticky top-0 h-[calc(100dvh-4.5rem)] overflow-hidden md:top-14 md:h-[calc(100dvh-3.5rem)]">
        <canvas ref={canvas} className="absolute inset-0 block cursor-pointer" aria-hidden onClick={() => here < stopCount - 1 && goTo(here + 1)} />
        {rain && <div className="sky-rain pointer-events-none absolute inset-0" />}

        {/* carteles: la tarjeta de cada materia, como antes; su posición la pone el dibujo */}
        {subjects.map((s, i) => {
          const prg = subjectProgress(s, topics);
          const done = seenCount(s, topics);
          return (
            <div key={s.id} ref={(el) => void (cardEls.current[i] = el)} className="absolute left-0 top-0 w-[300px]" style={{ transformOrigin: "50% 100%", visibility: "hidden", willChange: "transform" }}>
              <motion.div initial={anim ? { y: -70, opacity: 0 } : false} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.1 + i * 0.15, type: "spring", stiffness: 120, damping: 12 }}>
                <Link href={`/materias/${s.id}`} className="card group relative block overflow-hidden p-5 shadow-2xl transition hover:border-accent/50" style={{ background: "rgb(var(--surface) / 0.95)" }}>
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

        {here === stopCount - 1 && (
          <motion.div
            className="absolute inset-x-4 bottom-16 z-[1050] mx-auto max-w-sm rounded-3xl bg-surface p-5 text-center shadow-2xl md:bottom-auto md:left-6 md:right-auto md:top-14 md:mx-0 md:w-[22rem]"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 140, damping: 16 }}
          >
            <Flag className="mx-auto text-terra" size={26} />
            <p className="mt-1 font-serif text-2xl">¡Llegaste a la cima!</p>
            <p className="mt-0.5 text-sm text-parchment-dim">Así va tu semestre</p>
            <div className="mx-auto mt-3 w-fit">
              <ProgressRing value={total} color="rgb(var(--terra))">
                {pct(total)}
              </ProgressRing>
            </div>
            <p className="mt-2 text-sm">
              <span className="font-semibold">{seenTotal}</span> de {topicsTotal} temas vistos
            </p>
            <div className="mt-3 space-y-1.5 text-left">
              {subjects.map((s) => {
                const p = subjectProgress(s, topics);
                return (
                  <Link key={s.id} href={`/materias/${s.id}`} className="block rounded-lg px-2 py-1 hover:bg-parchment/5">
                    <span className="flex items-center justify-between text-xs">
                      <span>{s.name}</span>
                      <span className="tabular-nums text-parchment-dim">{pct(p)}</span>
                    </span>
                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-parchment/10">
                      <span className="block h-full rounded-full" style={{ width: pct(p), background: s.accent }} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
        <div ref={summitEl} className="pointer-events-none absolute left-0 top-0" style={{ transformOrigin: "50% 100%", visibility: "hidden" }}>
          <div className="flex w-[240px] flex-col items-center rounded-2xl bg-surface/90 px-4 py-3 text-center shadow-2xl">
            <Flag className="text-terra" size={22} />
            <p className="mt-1 font-serif text-xl">Cima</p>
            <p className="text-xs text-parchment-dim">Semestre completo al {Math.round(total * 100)}%</p>
          </div>
        </div>

        {/* altitud y paradas */}
        <div className="absolute right-3 top-1/2 z-[1100] flex -translate-y-1/2 flex-col items-center gap-2 rounded-full bg-surface/75 px-1.5 py-2 shadow">
          {Array.from({ length: stopCount }, (_, i) => {
            const subj = subjects[i - 1];
            const label = i === 0 ? "Inicio" : i === stopCount - 1 ? "Cima" : subj?.name;
            return (
              <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Ir a ${label}`} title={label} className="grid h-5 w-5 place-items-center">
                <span
                  className="block rounded-full transition-all"
                  style={{
                    width: here === i ? 14 : 8,
                    height: here === i ? 14 : 8,
                    background: i === stopCount - 1 ? "rgb(var(--terra))" : subj ? subj.accent : "rgb(var(--parchment-faint))",
                    boxShadow: here === i ? "0 0 0 3px rgb(var(--surface))" : undefined,
                  }}
                />
              </button>
            );
          })}
        </div>
        <div className="absolute left-3 top-3 z-[1100] rounded-full bg-surface/80 px-3 py-1 text-xs text-parchment-dim shadow">
          Altitud <span ref={altEl} className="font-semibold tabular-nums text-parchment" />
        </div>
        <div className="absolute bottom-4 left-1/2 z-[1100] flex -translate-x-1/2 items-center gap-2">
          {here > 0 && (
            <button type="button" onClick={() => goTo(here - 1)} className="whitespace-nowrap rounded-full bg-surface/85 px-3 py-2 text-xs text-parchment-dim shadow hover:text-parchment">
              ← Volver
            </button>
          )}
          {here < stopCount - 1 && (
            <motion.button
              type="button"
              onClick={() => goTo(here + 1)}
              className="flex max-w-[15rem] items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink shadow-lg"
              animate={here === 0 ? { y: [0, -4, 0] } : undefined}
              transition={{ repeat: Infinity, duration: 1.6 }}
            >
              <span className="truncate">{here === 0 ? "Comenzar a subir" : here === stopCount - 2 ? "Subir a la cima" : `Seguir a ${subjects[here]?.name ?? "la siguiente"}`}</span>
              <ChevronDown size={16} className="-rotate-180" />
            </motion.button>
          )}
        </div>
        <div ref={hintEl} className="hidden" />
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ dibujo de cada cosa

type Proj = (z: number, u: number, up?: number) => { x: number; y: number; s: number };

function drawDeco(g: CanvasRenderingContext2D, d: Deco, camZ: number, proj: Proj, P2: { x: number; y: number; s: number }, fogAt: (dz: number) => number, fogRGB: RGB, P: Pal, w: number, W0: World) {
  const dz = d.z - camZ;
  if (dz < 0.6) return;
  if ((d.k === "clump" || d.k === "flower") && dz > 28) return;
  if (d.k === "stone" && dz > 45) return;
  proj(d.z, d.u);
  const x = P2.x, y = P2.y, m = P2.s;
  if (x < -300 || x > w + 300) return;
  const fz = fogAt(dz);
  const C = (c: string, t = 0, to: RGB = [0, 0, 0]) => css(lerp(lerp(rgbOf(c), to, t), fogRGB, fz));
  const shadow = (rx: number) => {
    g.fillStyle = `rgba(0,0,0,${0.2 * (1 - fz)})`;
    g.beginPath();
    g.ellipse(x + rx * 0.2, y, rx, rx * 0.22, 0, 0, 7);
    g.fill();
  };
  const a = W0.E(d.z) / W0.eTop;
  switch (d.k) {
    case "pine": {
      const H = (6 + d.c * 5) * d.s * m;
      if (H < 2) return;
      const Wd = H * 0.42;
      shadow(Wd * 0.5);
      g.fillStyle = C(P.trunk);
      g.fillRect(x - H * 0.025, y - H * 0.15, H * 0.05, H * 0.15);
      for (let t = 0; t < 4; t++) {
        const y0 = y - H * (0.12 + t * 0.2);
        const ww = Wd * (1 - t * 0.19);
        const top = y0 - H * 0.36;
        // lado en sombra, con el borde dentado de las ramas cuando está cerca
        g.fillStyle = C(P.pine);
        g.beginPath();
        g.moveTo(x, top);
        if (dz < 70) {
          const teeth = 4;
          for (let q = 1; q <= teeth; q++) {
            const f1 = q / teeth;
            g.lineTo(x + (ww / 2) * f1 * 0.82, top + (y0 - top) * f1 - H * 0.012);
            g.lineTo(x + (ww / 2) * f1, top + (y0 - top) * f1 + H * 0.018);
          }
        } else g.lineTo(x + ww / 2, y0);
        g.quadraticCurveTo(x, y0 + H * 0.05, x - ww / 2, y0);
        if (dz < 70) {
          const teeth = 4;
          for (let q = teeth - 1; q >= 1; q--) {
            const f1 = q / teeth;
            g.lineTo(x - (ww / 2) * f1, top + (y0 - top) * f1 + H * 0.018);
            g.lineTo(x - (ww / 2) * f1 * 0.82, top + (y0 - top) * f1 - H * 0.012);
          }
        }
        g.closePath();
        g.fill();
        // lado iluminado
        g.fillStyle = C(P.pineLit);
        g.beginPath();
        g.moveTo(x, top);
        g.lineTo(x - ww / 2, y0);
        g.quadraticCurveTo(x - ww * 0.2, y0 + H * 0.035, x - ww * 0.05, y0 + H * 0.02);
        g.closePath();
        g.fill();
        if (dz < 40) {
          // borde iluminado de cada piso de ramas
          g.strokeStyle = C(P.pineLit, 0.18, [255, 255, 255]);
          g.lineWidth = Math.max(0.6, H * 0.008);
          g.beginPath();
          g.moveTo(x - ww / 2, y0);
          g.quadraticCurveTo(x - ww * 0.2, y0 + H * 0.035, x - ww * 0.05, y0 + H * 0.02);
          g.stroke();
        }
        if (a > 0.66) {
          g.fillStyle = C(P.snow);
          g.beginPath();
          g.moveTo(x, top);
          g.lineTo(x + ww * 0.16, top + H * 0.1);
          g.lineTo(x - ww * 0.16, top + H * 0.1);
          g.closePath();
          g.fill();
        }
      }
      break;
    }
    case "tree": {
      const H = (4.5 + d.c * 2.5) * d.s * m;
      if (H < 2) return;
      shadow(H * 0.3);
      g.fillStyle = C(P.trunk);
      g.beginPath();
      g.moveTo(x - H * 0.045, y);
      g.lineTo(x - H * 0.02, y - H * 0.52);
      g.lineTo(x + H * 0.02, y - H * 0.52);
      g.lineTo(x + H * 0.045, y);
      g.fill();
      const blobs: [number, number, number, string][] = [
        [-0.17, -0.56, 0.2, P.leafDark],
        [0.17, -0.57, 0.19, P.leafDark],
        [-0.08, -0.7, 0.22, P.leaf],
        [0.12, -0.72, 0.2, P.leaf],
        [0, -0.84, 0.19, P.leaf],
        [-0.1, -0.82, 0.11, P.leafLit],
        [0.05, -0.9, 0.09, P.leafLit],
      ];
      for (const [bx, by, br, bc] of blobs) {
        g.fillStyle = C(bc);
        g.beginPath();
        g.arc(x + bx * H, y + by * H, br * H, 0, 7);
        g.fill();
      }
      if (dz < 26) {
        // hojitas sueltas en el borde
        g.fillStyle = C(P.leafLit);
        for (let q = 0; q < 10; q++) {
          const an = (q / 10) * Math.PI * 2 + d.c * 3;
          g.beginPath();
          g.arc(x + Math.cos(an) * H * 0.3, y - H * 0.72 + Math.sin(an) * H * 0.24, H * 0.025, 0, 7);
          g.fill();
        }
      }
      break;
    }
    case "bush": {
      const r0 = 0.6 * d.s * m;
      if (r0 < 1) return;
      shadow(r0);
      g.fillStyle = C(P.leafDark);
      g.beginPath();
      g.ellipse(x - r0 * 0.45, y - r0 * 0.45, r0 * 0.7, r0 * 0.55, 0, 0, 7);
      g.ellipse(x + r0 * 0.45, y - r0 * 0.45, r0 * 0.65, r0 * 0.55, 0, 0, 7);
      g.fill();
      g.fillStyle = C(P.leaf);
      g.beginPath();
      g.ellipse(x, y - r0 * 0.8, r0 * 0.62, r0 * 0.5, 0, 0, 7);
      g.fill();
      g.fillStyle = C(P.leafLit);
      g.beginPath();
      g.ellipse(x - r0 * 0.2, y - r0 * 1.0, r0 * 0.28, r0 * 0.2, 0, 0, 7);
      g.fill();
      break;
    }
    case "rock":
    case "boulder": {
      const r0 = (d.k === "boulder" ? 1.6 : 0.65) * d.s * m;
      if (r0 < 1) return;
      shadow(r0);
      g.fillStyle = C(P.stone);
      g.beginPath();
      g.moveTo(x - r0, y);
      g.lineTo(x - r0 * 0.75, y - r0 * 0.7);
      g.lineTo(x - r0 * 0.15, y - r0 * 1.05);
      g.lineTo(x + r0 * 0.55, y - r0 * 0.85);
      g.lineTo(x + r0, y);
      g.closePath();
      g.fill();
      g.fillStyle = C(P.stoneLit);
      g.beginPath();
      g.moveTo(x - r0 * 0.75, y - r0 * 0.7);
      g.lineTo(x - r0 * 0.15, y - r0 * 1.05);
      g.lineTo(x - r0 * 0.05, y - r0 * 0.55);
      g.lineTo(x - r0 * 0.5, y - r0 * 0.25);
      g.closePath();
      g.fill();
      g.fillStyle = C(P.stone, 0.3);
      g.beginPath();
      g.moveTo(x + r0 * 0.55, y - r0 * 0.85);
      g.lineTo(x + r0, y);
      g.lineTo(x + r0 * 0.15, y);
      g.lineTo(x + r0 * 0.1, y - r0 * 0.5);
      g.closePath();
      g.fill();
      if (a > 0.8) {
        g.fillStyle = C(P.snow);
        g.beginPath();
        g.moveTo(x - r0 * 0.7, y - r0 * 0.72);
        g.lineTo(x - r0 * 0.15, y - r0 * 1.05);
        g.lineTo(x + r0 * 0.5, y - r0 * 0.86);
        g.quadraticCurveTo(x, y - r0 * 0.7, x - r0 * 0.7, y - r0 * 0.72);
        g.fill();
      } else if (dz < 25) {
        // líquenes
        g.fillStyle = C(P.meadow2, 0.1);
        for (let q = 0; q < 4; q++) {
          g.beginPath();
          g.arc(x + (q - 1.5) * r0 * 0.3, y - r0 * (0.3 + (q % 2) * 0.2), r0 * 0.06, 0, 7);
          g.fill();
        }
      }
      break;
    }
    case "stone": {
      const r0 = 0.13 * d.s * m;
      if (r0 < 0.8) return;
      g.fillStyle = C(P.stone, d.c < 0.5 ? 0.15 : 0, d.c < 0.5 ? [255, 255, 255] : [0, 0, 0]);
      g.beginPath();
      g.ellipse(x, y - r0 * 0.3, r0, r0 * 0.55, 0, 0, 7);
      g.fill();
      break;
    }
    case "clump": {
      // mata de pasto: hojas curvas rellenas, en dos tonos
      const hh = 0.4 * d.s * m;
      if (hh < 1.5) return;
      const base = a < 0.6 ? P.meadow2 : P.forest;
      for (let q = 0; q < 7; q++) {
        const lean = (q - 3) * 0.22 + (d.c - 0.5) * 0.4;
        const hq = hh * (0.6 + ((q * 37 + d.c * 100) % 10) / 20);
        g.fillStyle = C(q % 2 ? base : P.leafLit, q % 2 ? 0.1 : 0.05);
        g.beginPath();
        g.moveTo(x + (q - 3) * hh * 0.05 - hh * 0.04, y);
        g.quadraticCurveTo(x + lean * hh * 0.4, y - hq * 0.6, x + lean * hh, y - hq);
        g.quadraticCurveTo(x + lean * hh * 0.35, y - hq * 0.5, x + (q - 3) * hh * 0.05 + hh * 0.04, y);
        g.fill();
      }
      break;
    }
    case "flower": {
      const hh = 0.3 * d.s * m;
      if (hh < 1.5) return;
      g.strokeStyle = C(P.forest);
      g.lineWidth = Math.max(0.6, hh * 0.05);
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + hh * 0.1, y - hh * 0.5, x, y - hh);
      g.stroke();
      const fc = P.flowers[Math.floor(d.c * P.flowers.length)];
      g.fillStyle = C(fc);
      for (let q = 0; q < 5; q++) {
        const an = (q / 5) * Math.PI * 2;
        g.beginPath();
        g.arc(x + Math.cos(an) * hh * 0.1, y - hh + Math.sin(an) * hh * 0.1, hh * 0.08, 0, 7);
        g.fill();
      }
      g.fillStyle = C("#FFE9A0");
      g.beginPath();
      g.arc(x, y - hh, hh * 0.05, 0, 7);
      g.fill();
      break;
    }
    case "snow": {
      const r0 = 1.1 * d.s * m;
      g.fillStyle = C(P.snow);
      g.globalAlpha = 0.9;
      g.beginPath();
      g.ellipse(x, y, r0, r0 * 0.2, 0, 0, 7);
      g.fill();
      g.globalAlpha = 1;
      break;
    }
    case "cairn": {
      const r0 = 0.32 * d.s * m;
      if (r0 < 1) return;
      shadow(r0);
      for (let t = 0; t < 4; t++) {
        g.fillStyle = C(t % 2 ? P.stone : P.stoneLit, t * 0.05);
        g.beginPath();
        g.ellipse(x + (t % 2 ? r0 * 0.1 : -r0 * 0.08), y - r0 * (0.3 + t * 0.55), r0 * (1 - t * 0.18), r0 * 0.32, 0, 0, 7);
        g.fill();
      }
      break;
    }
    case "fence": {
      const hh = 1.0 * m;
      const q = proj(d.z + 2.7, d.u);
      const qx = q.x, qy = q.y, qs = q.s;
      proj(d.z, d.u);
      g.fillStyle = C(P.trunk);
      g.fillRect(x - 0.05 * m, y - hh, 0.1 * m, hh);
      if (d.z + 2.7 - camZ > 0.6) {
        g.strokeStyle = C(P.trunk, 0.1, [255, 255, 255]);
        g.lineWidth = Math.max(0.6, 0.06 * m);
        g.beginPath();
        g.moveTo(x, y - hh * 0.8);
        g.lineTo(qx, qy - qs * 0.8);
        g.moveTo(x, y - hh * 0.45);
        g.lineTo(qx, qy - qs * 0.45);
        g.stroke();
      }
      break;
    }
  }
}

function drawSummit(g: CanvasRenderingContext2D, z: number, proj: Proj, P2: { x: number; y: number; s: number }, P: Pal, fz: number, fogRGB: RGB) {
  const C = (c: string) => css(lerp(rgbOf(c), fogRGB, fz));
  proj(z, 0);
  const x = P2.x, y = P2.y, m = P2.s;
  // nieve alrededor
  g.fillStyle = C(P.snow);
  g.beginPath();
  g.ellipse(x, y, 4 * m, 0.7 * m, 0, 0, 7);
  g.fill();
  // mojón de piedras grande
  for (let t = 0; t < 6; t++) {
    g.fillStyle = C(t % 2 ? P.stone : P.stoneLit);
    g.beginPath();
    g.ellipse(x + (t % 2 ? 0.08 : -0.06) * m, y - (0.25 + t * 0.36) * m, (0.85 - t * 0.11) * m, 0.24 * m, 0, 0, 7);
    g.fill();
  }
  // mástil y bandera
  g.fillStyle = C("#4E3A2A");
  g.fillRect(x - 0.04 * m, y - 4.2 * m, 0.08 * m, 2.2 * m);
  g.fillStyle = C("#C8553D");
  g.beginPath();
  g.moveTo(x + 0.04 * m, y - 4.2 * m);
  g.quadraticCurveTo(x + 0.7 * m, y - 4.05 * m, x + 1.3 * m, y - 3.95 * m);
  g.lineTo(x + 0.04 * m, y - 3.5 * m);
  g.closePath();
  g.fill();
  // cuerda con banderines de colores hacia un poste a un lado
  proj(z + 1, 3.2);
  const px = P2.x, py = P2.y, ps = P2.s;
  g.fillStyle = C("#4E3A2A");
  g.fillRect(px - 0.04 * ps, py - 2.4 * ps, 0.08 * ps, 2.4 * ps);
  const x0 = x, y0 = y - 3.3 * m, x1 = px, y1 = py - 2.3 * ps;
  const cy = Math.max(y0, y1) + 0.4 * m;
  g.strokeStyle = C("#6E5A4A");
  g.lineWidth = Math.max(0.6, 0.02 * m);
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo((x0 + x1) / 2, cy, x1, y1);
  g.stroke();
  const cols = ["#E85D5D", "#F2C14E", "#5DA9E8", "#6FCF7A", "#F5F5F5"];
  for (let i = 1; i < 10; i++) {
    const t = i / 10;
    const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    const sz = 0.22 * (m * (1 - t) + ps * t);
    g.fillStyle = C(cols[i % cols.length]);
    g.beginPath();
    g.moveTo(bx - sz * 0.5, by);
    g.lineTo(bx + sz * 0.5, by);
    g.lineTo(bx, by + sz * 1.1);
    g.closePath();
    g.fill();
  }
  // letrero de madera
  proj(z - 1.5, -2.6);
  const sx = P2.x, sy = P2.y, ss = P2.s;
  g.fillStyle = C(P.trunk);
  g.fillRect(sx - 0.05 * ss, sy - 1.3 * ss, 0.1 * ss, 1.3 * ss);
  g.fillStyle = C("#8A6444");
  g.fillRect(sx - 0.7 * ss, sy - 1.6 * ss, 1.4 * ss, 0.45 * ss);
  if (ss * 0.25 > 6) {
    g.fillStyle = "#F6EEDC";
    g.font = `600 ${Math.round(ss * 0.22)}px Georgia, serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("CIMA", sx, sy - 1.375 * ss);
  }
}
