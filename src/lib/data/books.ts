import type { SubjectId } from "@/lib/types";

export interface OpenBook {
  title: string;
  author: string;
  note: string;
  /** Búsqueda para encontrar el PDF en el sitio oficial del editor. */
  query: string;
}

/**
 * Libros abiertos y gratuitos recomendados por materia.
 * Se enlazan como búsqueda (no como URL fija) para no apuntar a enlaces rotos:
 * el estudiante descarga el PDF desde el sitio oficial y lo sube a su biblioteca.
 */
export const OPEN_BOOKS: Partial<Record<SubjectId, OpenBook[]>> = {
  calculo: [
    { title: "Cálculo, volumen 1", author: "Gilbert Strang, Edwin Herman · OpenStax", note: "Límites, derivadas e integrales. Gratuito, en español.", query: "OpenStax Cálculo volumen 1 PDF" },
    { title: "Cálculo, volumen 2", author: "Gilbert Strang, Edwin Herman · OpenStax", note: "Técnicas de integración, series y ecuaciones paramétricas.", query: "OpenStax Cálculo volumen 2 PDF" },
  ],
  fisica: [{ title: "Física universitaria, volumen 1", author: "Ling, Sanny, Moebs · OpenStax", note: "Mecánica, energía y ondas. Gratuito, en español.", query: "OpenStax Física universitaria volumen 1 PDF" }],
  quimica: [{ title: "Química 2ed", author: "Flowers, Theopold, Langley, Robinson · OpenStax", note: "Química general completa. Gratuito, en español.", query: "OpenStax Química 2ed PDF español" }],
  circuitos: [{ title: "Física universitaria, volumen 2", author: "Ling, Sanny, Moebs · OpenStax", note: "Electricidad, circuitos y magnetismo.", query: "OpenStax Física universitaria volumen 2 PDF" }],
  programacion: [
    { title: "El tutorial de Python (en español)", author: "Python Software Foundation", note: "Documentación oficial, traducida. Se puede descargar en PDF.", query: "tutorial de Python documentación oficial español" },
    { title: "Piensa en Python", author: "Allen B. Downey (traducción al español)", note: "Introducción a la programación con Python. Libre.", query: "Piensa en Python Allen Downey español PDF" },
  ],
};
