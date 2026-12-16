import type { TopicLab } from "./types";
import { CALCULO_LABS } from "./calculo";
import { FISICA_LABS } from "./fisica";
import { QUIMICA_LABS } from "./quimica";
import { CIRCUITOS_LABS } from "./circuitos";
import { DIBUJO_LABS, INGLES_LABS, PROGRAMACION_LABS } from "./otros";
import { NUEVOS_LABS } from "./nuevos";
import { LAB_GUIDES } from "./guides";

const BASE: Record<string, TopicLab> = { ...CALCULO_LABS, ...FISICA_LABS, ...QUIMICA_LABS, ...PROGRAMACION_LABS, ...DIBUJO_LABS, ...INGLES_LABS, ...CIRCUITOS_LABS, ...NUEVOS_LABS };

/** Une cada laboratorio con su guía (colores por variable, marcadores, retos y «Lo importante»). */
const withGuide = (id: string, lab: TopicLab): TopicLab => {
  const g = LAB_GUIDES[id];
  if (!g) return lab;
  return {
    ...lab,
    vars: lab.vars.map((x) => ({ ...x, c: x.c ?? g.colors?.[x.key] })),
    look: lab.look ?? g.look,
    challenges: lab.challenges ?? g.challenges,
    key: lab.key ?? g.key,
  };
};

/** Laboratorio interactivo de cada tema (clave = id del tema). */
export const TOPIC_LABS: Record<string, TopicLab> = Object.fromEntries(Object.entries(BASE).map(([id, lab]) => [id, withGuide(id, lab)]));
