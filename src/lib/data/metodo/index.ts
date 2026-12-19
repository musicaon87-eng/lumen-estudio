import { METODO_CALCULO } from "./calculo";
import { METODO_CIRCUITOS } from "./circuitos";
import { METODO_DIBUJO } from "./dibujo";
import { METODO_FISICA } from "./fisica";
import { METODO_INGLES } from "./ingles";
import { METODO_PROGRAMACION } from "./programacion";
import { METODO_QUIMICA } from "./quimica";
import type { TopicMethod } from "./tipos";

export type { TopicMethod };

/** Contenido del método de estudio por tema, escrito a mano para cada materia. */
const ALL: Record<string, TopicMethod> = {
  ...METODO_CALCULO,
  ...METODO_FISICA,
  ...METODO_QUIMICA,
  ...METODO_PROGRAMACION,
  ...METODO_DIBUJO,
  ...METODO_INGLES,
  ...METODO_CIRCUITOS,
};

export function getTopicMethod(topicId: string): TopicMethod | undefined {
  return ALL[topicId];
}
