/** Ejercicios propuestos al final de cada lección: del más fácil al tipo parcial/final universitario. */
export type Nivel = 1 | 2 | 3; // 1 básico · 2 intermedio · 3 tipo parcial / final

export interface Ejercicio {
  nivel: Nivel;
  /** Enunciado en texto plano (se permiten símbolos Unicode: x², √, π, ∫, Δ, Ω, →…). Saltos de línea con \n. */
  enunciado: string;
  /** Respuesta final corta para autoevaluarse (no la resolución completa). */
  respuesta: string;
}

/** Ejercicios de una materia, por id de tema. Cada tema: al menos 10 de cada nivel, ordenados 1 → 2 → 3. */
export type EjerciciosMateria = Record<string, Ejercicio[]>;
