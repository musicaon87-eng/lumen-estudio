import type { TopicExtras } from "@/lib/types";
import { CALCULO } from "./calculo";
import { FISICA } from "./fisica";
import { QUIMICA } from "./quimica";
import { PROGRAMACION } from "./programacion";
import { DIBUJO } from "./dibujo";
import { INGLES, CIRCUITOS } from "./ingles-circuitos";
import { NUEVOS } from "./nuevos";
import { INGLES_EXTRA } from "./ingles-extra";
import { DIBUJO_EXTRA } from "./dibujo-extra";

/** Ejemplo práctico + lección animada para cada tema (clave = id del tema). */
export const TOPIC_EXTRAS: Record<string, TopicExtras> = { ...CALCULO, ...FISICA, ...QUIMICA, ...PROGRAMACION, ...DIBUJO, ...INGLES, ...CIRCUITOS, ...NUEVOS, ...INGLES_EXTRA, ...DIBUJO_EXTRA };
