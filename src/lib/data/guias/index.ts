import type { Guide } from "./types";
import { ALGEBRA, LENGUAJE } from "./matematicas";
import { TRIGONOMETRIA, UNIDADES } from "./ciencias";
import { ESTUDIAR, GRAFICAS } from "./habilidades";
import { FACTORIZAR } from "./factorizar";

/** Guías «Antes de empezar», en el orden recomendado de lectura. */
export const GUIDES: Guide[] = [LENGUAJE, ALGEBRA, FACTORIZAR, UNIDADES, TRIGONOMETRIA, GRAFICAS, ESTUDIAR];

export const getGuide = (id: string) => GUIDES.find((g) => g.id === id);
