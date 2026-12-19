import type { SceneName } from "./types";
import LAYERS from "./sceneLayers.json";

/**
 * Identidad «Cumbre · Mirador»: la escena elegida define la imagen del inicio y la paleta de la app.
 * Las imágenes (public/escena) están pintadas en un lienzo de 860 × 430; la copa del árbol va en
 * una capa aparte para mecerse con el viento. El árbol crece con los pomodoros completados.
 */
export const SCENE_W = 860;
export const SCENE_H = 430;

export type TreeStage = 0 | 1 | 2;

export interface SceneInfo {
  id: SceneName;
  label: string;
  hint: string;
  /** Sol o luna, en coordenadas del lienzo. */
  light: { x: number; y: number };
  /** Color de los destellos (agua, gotas con luz). */
  glint: string;
  /** Color de las gotas de lluvia. */
  drop: string;
  /** Nubes de lluvia (sombra y luz). */
  rainCloud: [string, string];
  swatches: string[];
  dark: boolean;
}

export const SCENES: Record<SceneName, SceneInfo> = {
  amanecer: {
    id: "amanecer",
    label: "Amanecer",
    hint: "Alba índigo y durazno, cumbres rosadas",
    light: { x: 520, y: 150 },
    glint: "#FFE6B8",
    drop: "#D8D2EA",
    rainCloud: ["#6C6890", "#8E88AE"],
    swatches: ["#2E4F8E", "#9A90C2", "#F2A98E", "#FBD8A0"],
    dark: false,
  },
  mediodia: {
    id: "mediodia",
    label: "Mediodía",
    hint: "Cielo azul, horizonte cálido",
    light: { x: 520, y: 104 },
    glint: "#FFFFFF",
    drop: "#E2E8F2",
    rainCloud: ["#687890", "#8A98AE"],
    swatches: ["#2C5A9C", "#86A6D8", "#BCC6DC", "#EAD6C2"],
    dark: false,
  },
  atardecer: {
    id: "atardecer",
    label: "Atardecer",
    hint: "Naranja y coral, montañas a contraluz",
    light: { x: 520, y: 152 },
    glint: "#FFC36E",
    drop: "#F2D2C4",
    rainCloud: ["#7A5C6C", "#9A7682"],
    swatches: ["#3A3060", "#C45E6C", "#F2874C", "#FDC066"],
    dark: false,
  },
  noche: {
    id: "noche",
    label: "Noche",
    hint: "Índigo, luna llena y faroles encendidos",
    light: { x: 498, y: 76 },
    glint: "#E4E8FF",
    drop: "#AEB6E0",
    rainCloud: ["#161A38", "#2A3058"],
    swatches: ["#060A1E", "#1E2C62", "#D8DEF6", "#FFD27A"],
    dark: true,
  },
};

export const SCENE_ORDER: SceneName[] = ["amanecer", "mediodia", "atardecer", "noche"];

/** Pivote de la copa (arriba del tronco) para el balanceo con el viento. */
export const CROWN_PIVOT: Record<1 | 2, { x: number; y: number }> = {
  1: { x: 752, y: 347 },
  2: { x: 752, y: 248 },
};

/** Faroles del árbol completo (centro de la luz). */
export const LANTERNS = [
  { x: 612, y: 240 },
  { x: 842, y: 238 },
  { x: 800, y: 266 },
];

/** El árbol crece con los pomodoros completados: colina sola → arbolito → árbol con faroles. */
export function treeStage(pomodoros: number): TreeStage {
  if (pomodoros >= 40) return 2;
  if (pomodoros >= 1) return 1;
  return 0;
}

export const sceneSrc = (scene: SceneName, stage: TreeStage, layer: "bg" | "copa" | "pasto" | "nubes" = "bg") =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/escena/${scene}-${stage}${layer === "bg" ? "" : `-${layer}`}.webp`;

type Rect = [number, number, number, number];
/** Capas animadas de cada escena y etapa (recorte x0, y0, x1, y1 en el lienzo): copa, pasto del frente y nubes. */
export function sceneLayer(scene: SceneName, stage: TreeStage): { copa?: Rect; pasto?: Rect; nubes?: Rect } {
  return ((LAYERS as Record<string, { copa?: number[]; pasto?: number[]; nubes?: number[] }>)[`${scene}-${stage}`] ?? {}) as { copa?: Rect; pasto?: Rect; nubes?: Rect };
}

/** Curso del río (igual que en la ilustración): centro, y y medio ancho. */
export function riverPoints(n = 64) {
  const pts: { x: number; y: number; w: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push({
      x: 408 + 42 * Math.sin(t * Math.PI * 2.5 + 0.2) * (0.3 + t) - 34 * t,
      y: 338 + t * 96,
      w: 6 + 34 * t ** 1.25 + 22 * Math.exp(-t * 14),
    });
  }
  return pts;
}

export function inRiver(x: number, y: number, pad = 2, pts = riverPoints()) {
  if (y < pts[0].y - 1) return false;
  const step = pts[1].y - pts[0].y;
  const p = pts.find((q) => Math.abs(q.y - y) <= step / 2 + 0.01);
  return !!p && Math.abs(x - p.x) < p.w + pad;
}

/** Aleatorio con semilla: las escenas se ven igual en cada visita. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
