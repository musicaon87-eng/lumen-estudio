import type { DialogueLine } from "./tipos";
import { DIALOGOS_CALCULO } from "./calculo";
import { DIALOGOS_FISICA } from "./fisica";
import { DIALOGOS_QUIMICA } from "./quimica";
import { DIALOGOS_PROGRAMACION } from "./programacion";
import { DIALOGOS_DIBUJO } from "./dibujo";
import { DIALOGOS_INGLES } from "./ingles";
import { DIALOGOS_CIRCUITOS } from "./circuitos";

export type { DialogueLine };

const ALL: Record<string, DialogueLine[]> = {
  ...DIALOGOS_CALCULO,
  ...DIALOGOS_FISICA,
  ...DIALOGOS_QUIMICA,
  ...DIALOGOS_PROGRAMACION,
  ...DIALOGOS_DIBUJO,
  ...DIALOGOS_INGLES,
  ...DIALOGOS_CIRCUITOS,
};

/** Conversación alumno–profe escrita a mano para el tema (se entiende solo escuchando). */
export function getDialogue(topicId: string): DialogueLine[] | undefined {
  return ALL[topicId];
}
