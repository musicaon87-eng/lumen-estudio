/** Una línea de la conversación entre el alumno y el profe (se lee y se escucha con voz). */
export interface DialogueLine {
  who: "alumno" | "profe";
  text: string;
}
