/** Escenas del diccionario visual de inglés (solo los datos que necesitan las rutas y el índice). */
export type SceneId = "colegio" | "universidad" | "fruteria" | "centro-comercial" | "comida" | "casa" | "ropa";

export interface SceneMeta {
  id: SceneId;
  title: string;
  en: string;
  desc: string;
  color: string;
}

export const SCENES: SceneMeta[] = [
  { id: "colegio", title: "El colegio", en: "At school", desc: "El salón de clase: pizarra, pupitres, útiles escolares.", color: "#3E7D6B" },
  { id: "universidad", title: "La universidad", en: "At university", desc: "Un auditorio: proyector, atril, portátil y más.", color: "#3F6B93" },
  { id: "fruteria", title: "La frutería", en: "At the fruit shop", desc: "Frutas, cajas, balanza y el vendedor.", color: "#A97C24" },
  { id: "centro-comercial", title: "El centro comercial", en: "At the mall", desc: "Tiendas, escalera eléctrica, fuente y cajero.", color: "#6157A0" },
  { id: "comida", title: "La tienda de comida", en: "At the fast-food restaurant", desc: "Menú, bandeja, hamburguesa y postres.", color: "#A85F4C" },
  { id: "casa", title: "La casa de familia", en: "At home with the family", desc: "La sala, los muebles y cada miembro de la familia.", color: "#3E7F9A" },
  { id: "ropa", title: "La tienda de ropa", en: "At the clothing store", desc: "Prendas, calzado, accesorios y el probador.", color: "#9C455E" },
];

export function getScene(id: string) {
  return SCENES.find((s) => s.id === id);
}
