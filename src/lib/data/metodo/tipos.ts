/** Contenido del método de estudio de cada tema (escrito a mano, en español). */
export interface TopicMethod {
  /** 4 a 6 definiciones clave, cortas y correctas (glosario de lectura y escritura). */
  terms: { term: string; def: string }[];
  /** 5 o 6 conceptos clave en minúsculas, que aparecen tal cual en el resumen o la teoría del tema (para «Completa el resumen» y «Enséñaselo a un compañero»). */
  keys: string[];
  /** 4 preguntas que haría un alumno curioso en el diálogo con el profe, en el orden de la teoría. */
  questions: string[];
  /** Solo si el tema no trae «deep»: de dónde sale, por qué funciona y para qué sirve. */
  why?: { origin: string; why: string; useFor: string };
  /** Reto corto para compartir con compañeros, con su respuesta. */
  challenge: string;
  challengeAnswer: string;
  /** Actividad práctica de 1 a 2 minutos con el cuerpo o con objetos a mano (estilo práctico). */
  move: string;
  /** Ejercicio visual: dibujar un esquema o leer un gráfico (estilo visual). */
  draw: string;
}
