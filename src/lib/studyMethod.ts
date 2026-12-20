import { getTopicMethod } from "./data/metodo";
import type { Intelligence, LearningProfile, Topic, VarkStyle } from "./types";

/*
 * El método de estudio de cada persona sale de su test (estilo VARK dominante y fortalezas de Gardner)
 * y cambia en cuanto lo cambia en Ajustes. Aquí está qué hace cada estilo en las clases.
 */

export type Extra =
  | "mapa" // visual / espacial: mapa de ideas con colores
  | "dialogo" // auditivo: lección en diálogo entre un alumno y el profe, cada uno con su voz
  | "voz" // auditivo: «explícalo en voz alta» (te grabas y te escuchas)
  | "resumenHablado" // auditivo: resumen hablado de unos 2 minutos
  | "glosario" // lectura: definiciones clave
  | "completa" // lectura: resumen para completar
  | "tusPalabras" // lectura: «escríbelo con tus palabras» (se guarda en el Cuaderno)
  | "pausas" // práctica: pausas para moverte
  | "cuerpo" // práctica: actividad con el cuerpo u objetos a mano
  | "dibuja" // visual: dibuja el esquema o lee la gráfica
  | "porque" // lógica: la fórmula paso a paso, «¿por qué funciona?»
  | "problemaPrimero" // lógica: el problema antes de la teoría
  | "ensena" // interpersonal: enséñaselo a un compañero
  | "reto" // interpersonal: reto para compartir
  | "reflexion" // intrapersonal: qué entendiste y qué tan seguro te sientes
  | "ritmo"; // musical: los conceptos con ritmo, rima y metrónomo

export interface MethodInfo {
  title: string;
  /** Cómo son las clases con este estilo (lo que se lee al mantener presionado en Ajustes). */
  clases: string[];
  extras: Extra[];
}

export const STYLE_METHOD: Record<VarkStyle, MethodInfo> = {
  V: {
    title: "Visual",
    clases: [
      "La lección empieza con el laboratorio animado y el esquema.",
      "El texto va al final, con un mapa de ideas de colores: un color por idea.",
      "Los ejercicios te piden dibujar o leer gráficas.",
    ],
    extras: ["mapa", "dibuja"],
  },
  A: {
    title: "Auditivo",
    clases: [
      "La lección se escucha como un diálogo entre un alumno y el profe, cada uno con su propia voz.",
      "Tienes el botón «Explícalo en voz alta»: te grabas y te escuchas.",
      "Al final, un resumen hablado de unos 2 minutos.",
    ],
    extras: ["dialogo", "voz", "resumenHablado"],
  },
  R: {
    title: "Lectura y escritura",
    clases: [
      "La teoría va primero, bien ordenada, con las definiciones clave en un glosario.",
      "Hay un resumen para completar y tarjetas flash.",
      "La caja «Escríbelo con tus palabras» se guarda en tu Cuaderno.",
    ],
    extras: ["glosario", "completa", "tusPalabras"],
  },
  K: {
    title: "Práctica",
    clases: [
      "Empiezas tocando: el laboratorio, la Mesa de dibujo o el Taller.",
      "La teoría llega después, para explicar lo que viste; se suma la pieza de la vida real.",
      "Cada tema trae una actividad para hacer con las manos o con objetos que tienes cerca.",
      "Sesiones cortas, con avisos para pararte y moverte.",
    ],
    extras: ["cuerpo", "pausas"],
  },
};

export const STRENGTH_METHOD: Record<Intelligence, MethodInfo> = {
  espacial: { title: "Visual-espacial", clases: ["Cada tema suma un mapa de ideas con colores y el esquema va antes que el texto.", "Un ejercicio para dibujar el esquema o leer la gráfica."], extras: ["mapa", "dibuja"] },
  logica: {
    title: "Lógico-matemática",
    clases: ["La fórmula se construye paso a paso con «¿Por qué funciona?».", "A veces el problema va primero y la teoría después, para que descubras la regla."],
    extras: ["porque", "problemaPrimero"],
  },
  linguistica: { title: "Lingüística", clases: ["Glosario de definiciones y la caja «Escríbelo con tus palabras» en cada tema."], extras: ["glosario", "tusPalabras"] },
  musical: {
    title: "Musical",
    clases: ["«Ponle ritmo»: los conceptos clave en versos cortos para repetir al compás de un metrónomo.", "Una regla nemotécnica con las iniciales de los conceptos, y el resumen hablado para repasar escuchando."],
    extras: ["ritmo", "resumenHablado"],
  },
  corporal: { title: "Corporal-kinestésica", clases: ["Una actividad con las manos en cada tema y pausas para moverte entre bloques."], extras: ["cuerpo", "pausas"] },
  interpersonal: {
    title: "Interpersonal",
    clases: ["«Enséñaselo a un compañero»: tú explicas el tema y te hace preguntas sobre lo que te faltó.", "Retos para compartir con tus compañeros."],
    extras: ["ensena", "reto"],
  },
  intrapersonal: {
    title: "Intrapersonal",
    clases: ["Al final de cada tema te pregunta qué entendiste y qué tan seguro te sientes.", "Eso va a tu diario y decide qué repasar."],
    extras: ["reflexion"],
  },
};

/**
 * Lo que se activa para esta persona. Es estricto: solo aparece lo que corresponde a cómo aprende.
 * - Su estilo principal (V, A, R o K).
 * - El segundo estilo solo si empató con el principal en el test.
 * - Las inteligencias que salieron al menos dos veces en sus respuestas (o que eligió en Ajustes), máximo dos.
 *   Así una sola respuesta suelta no le agrega, por ejemplo, actividades kinestésicas a quien no lo es.
 */
export function strongIntelligences(profile: LearningProfile): Intelligence[] {
  const g = profile.gardner ?? ({} as Record<Intelligence, number>);
  return profile.strengths.filter((s) => (g[s] ?? 0) >= 2).slice(0, 2);
}

export function secondaryStyle(profile: LearningProfile): VarkStyle | undefined {
  const s = profile.secondary;
  if (!s || s === profile.dominant) return undefined;
  const v = profile.vark ?? ({} as Record<VarkStyle, number>);
  return (v[s] ?? 0) >= (v[profile.dominant] ?? 0) ? s : undefined;
}

export function methodFor(profile: LearningProfile): { extras: Set<Extra>; reasons: string[] } {
  const extras = new Set<Extra>(STYLE_METHOD[profile.dominant].extras);
  const reasons = [`estilo ${STYLE_METHOD[profile.dominant].title.toLowerCase()}`];
  const second = secondaryStyle(profile);
  if (second) {
    STYLE_METHOD[second].extras.forEach((e) => extras.add(e));
    reasons.push(`también ${STYLE_METHOD[second].title.toLowerCase()}`);
  }
  for (const s of strongIntelligences(profile)) {
    STRENGTH_METHOD[s].extras.forEach((e) => extras.add(e));
    reasons.push(STRENGTH_METHOD[s].title.toLowerCase());
  }
  return { extras, reasons };
}

// ------------------------------------------------------------------ texto del tema

const STOP = new Set(
  "para como cuando donde entre sobre desde hasta porque entonces tambien también mientras siempre puede pueden tiene tienen hacer hace esto este esta estos estas ese esos esas cada otro otra otros otras todos todas menos ademas además según segun cual cuál cuales cuáles valor valores parte forma manera mismo misma solo sólo sino aunque durante dentro fuera antes después despues muchos muchas mucho poco tanto tanta tenemos podemos significa".split(
    " ",
  ),
);

/** Palabras clave del tema: las palabras largas que más se repiten en la teoría y el resumen. */
export function keywords(topic: Topic, n = 6): string[] {
  const m = getTopicMethod(topic.id);
  if (m?.keys.length) return m.keys.slice(0, n);
  const text = [topic.summary, ...topic.theory].join(" ").toLowerCase();
  const count = new Map<string, number>();
  for (const w of text.match(/[a-záéíóúñü]{6,}/g) ?? []) if (!STOP.has(w)) count.set(w, (count.get(w) ?? 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, n)
    .map(([w]) => w);
}

export const sentences = (t: string) => t.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()) ?? [t];

/** Definiciones del tema: frases con «X es…», «se llama…», «se define…». */
export function glossary(topic: Topic): { term: string; def: string }[] {
  const m = getTopicMethod(topic.id);
  if (m?.terms.length) return m.terms;
  const out: { term: string; def: string }[] = [];
  for (const p of topic.theory)
    for (const s of sentences(p)) {
      const m = s.match(/^(?:(?:El|La|Los|Las|Un|Una)\s+)?([^,.;:]{3,40}?)\s+(?:es|son|se llama|se define como|mide|significa)\s+(.{12,})$/i);
      if (m && out.length < 8 && !out.some((o) => o.term.toLowerCase() === m[1].toLowerCase())) out.push({ term: m[1].trim(), def: s });
    }
  return out;
}
