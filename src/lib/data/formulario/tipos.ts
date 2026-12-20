/** Formulario de cada tema: lo que hace falta tener a mano para resolver sus ejercicios. */
export interface TopicFormulario {
  /** Fórmulas (o, en inglés, estructuras de las oraciones). */
  formulas: {
    /** La fórmula en texto plano, por ejemplo «v = d / t» o «Sujeto + have/has + participio». */
    f: string;
    /** Qué calcula o para qué sirve, en pocas palabras. */
    name: string;
    /** Qué significa cada letra, con su unidad: «v: velocidad (m/s) · d: distancia (m) · t: tiempo (s)». En inglés, un ejemplo con su traducción. */
    vars?: string;
  }[];
  /** Constantes y valores que se usan (g, R, NA, e…). En inglés, palabras clave con su significado. */
  constants?: { name: string; value: string }[];
  /** Unidades y conversiones que se necesitan. */
  units?: { mag: string; unit: string; note?: string }[];
  /** Consejos cortos para elegir la fórmula correcta o evitar errores típicos. */
  tips?: string[];
  /** Títulos propios de cada parte (por ejemplo en inglés: «Estructuras», «Palabras clave»). */
  titles?: { formulas?: string; constants?: string; units?: string };
}
