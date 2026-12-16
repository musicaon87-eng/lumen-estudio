import type { SceneId } from "@/lib/data/ingles/escenas";
import { casa } from "./casa";
import { colegio } from "./colegio";
import { comida } from "./comida";
import { centroComercial } from "./centro-comercial";
import { fruteria } from "./fruteria";
import { ropa } from "./ropa";
import type { SceneArt } from "./types";
import { universidad } from "./universidad";

export const SCENE_ART: Record<SceneId, SceneArt> = {
  colegio,
  universidad,
  fruteria,
  "centro-comercial": centroComercial,
  comida,
  casa,
  ropa,
};
