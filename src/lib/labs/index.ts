import type { TopicLab } from "./types";
import { CALCULO_LABS } from "./calculo";
import { FISICA_LABS } from "./fisica";
import { QUIMICA_LABS } from "./quimica";
import { CIRCUITOS_LABS } from "./circuitos";
import { DIBUJO_LABS, INGLES_LABS, PROGRAMACION_LABS } from "./otros";
import { NUEVOS_LABS } from "./nuevos";

/** Laboratorio interactivo de cada tema (clave = id del tema). */
export const TOPIC_LABS: Record<string, TopicLab> = { ...CALCULO_LABS, ...FISICA_LABS, ...QUIMICA_LABS, ...PROGRAMACION_LABS, ...DIBUJO_LABS, ...INGLES_LABS, ...CIRCUITOS_LABS, ...NUEVOS_LABS };
