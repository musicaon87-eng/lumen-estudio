import { FORMULARIO_CALCULO } from "./calculo";
import { FORMULARIO_CIRCUITOS } from "./circuitos";
import { FORMULARIO_DIBUJO } from "./dibujo";
import { FORMULARIO_FISICA } from "./fisica";
import { FORMULARIO_INGLES } from "./ingles";
import { FORMULARIO_PROGRAMACION } from "./programacion";
import { FORMULARIO_QUIMICA } from "./quimica";
import type { TopicFormulario } from "./tipos";

export type { TopicFormulario };

const ALL: Record<string, TopicFormulario> = {
  ...FORMULARIO_CALCULO,
  ...FORMULARIO_FISICA,
  ...FORMULARIO_QUIMICA,
  ...FORMULARIO_PROGRAMACION,
  ...FORMULARIO_DIBUJO,
  ...FORMULARIO_CIRCUITOS,
  ...FORMULARIO_INGLES,
};

/** Fórmulas, constantes y unidades que hacen falta para los ejercicios del tema. */
export function getFormulario(topicId: string): TopicFormulario | undefined {
  return ALL[topicId];
}
