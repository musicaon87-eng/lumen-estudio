import type { Intelligence, VarkStyle } from "@/lib/types";

export interface QuizOption {
  text: string;
  vark?: VarkStyle;
  gardner?: Intelligence[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  emoji: string;
  options: QuizOption[];
}

/** 11 preguntas: VARK (estilo sensorial) + 7 inteligencias de Gardner (sin la naturalista). */
export const QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    emoji: "🧭",
    prompt: "Necesitas llegar a un edificio del campus que no conoces. ¿Qué haces?",
    options: [
      { text: "Miro el mapa y ubico la ruta", vark: "V", gardner: ["espacial"] },
      { text: "Le pregunto a alguien que me explique", vark: "A", gardner: ["interpersonal"] },
      { text: "Leo las indicaciones escritas paso a paso", vark: "R", gardner: ["linguistica"] },
      { text: "Empiezo a caminar y me oriento sobre la marcha", vark: "K", gardner: ["corporal"] },
    ],
  },
  {
    id: "q2",
    emoji: "🔧",
    prompt: "Compraste un mueble para armar. Lo primero que haces es…",
    options: [
      { text: "Mirar los diagramas del manual", vark: "V", gardner: ["espacial"] },
      { text: "Buscar un video donde alguien lo explique", vark: "A" },
      { text: "Leer todas las instrucciones antes de empezar", vark: "R", gardner: ["linguistica"] },
      { text: "Probar a encajar las piezas directamente", vark: "K", gardner: ["corporal"] },
    ],
  },
  {
    id: "q3",
    emoji: "📐",
    prompt: "Para entender un teorema nuevo prefieres…",
    options: [
      { text: "Un gráfico o una animación que lo muestre", vark: "V", gardner: ["espacial"] },
      { text: "Que el profesor lo explique en voz alta", vark: "A" },
      { text: "La demostración escrita, línea por línea", vark: "R", gardner: ["logica"] },
      { text: "Resolver un ejemplo con mis propias manos", vark: "K", gardner: ["logica"] },
    ],
  },
  {
    id: "q4",
    emoji: "🧠",
    prompt: "Cuando recuerdas una clase, ¿qué recuerdas mejor?",
    options: [
      { text: "Los dibujos y esquemas de la pizarra", vark: "V", gardner: ["espacial"] },
      { text: "Las palabras y ejemplos que dijo el profesor", vark: "A" },
      { text: "Mis apuntes escritos", vark: "R", gardner: ["linguistica"] },
      { text: "Lo que hicimos en el laboratorio o la práctica", vark: "K", gardner: ["corporal"] },
    ],
  },
  {
    id: "q5",
    emoji: "📚",
    prompt: "Antes de un examen, tu forma favorita de repasar es…",
    options: [
      { text: "Hacer mapas mentales con colores", vark: "V", gardner: ["espacial"] },
      { text: "Explicarle el tema a alguien o grabarme", vark: "A", gardner: ["interpersonal"] },
      { text: "Reescribir resúmenes y definiciones", vark: "R", gardner: ["linguistica", "intrapersonal"] },
      { text: "Resolver muchos ejercicios de práctica", vark: "K", gardner: ["logica"] },
    ],
  },
  {
    id: "q6",
    emoji: "🧩",
    prompt: "¿Qué tipo de reto disfrutas más?",
    options: [
      { text: "Rompecabezas visuales o de piezas en 3D", gardner: ["espacial"] },
      { text: "Acertijos de lógica o patrones numéricos", gardner: ["logica"] },
      { text: "Debates o juegos de palabras", gardner: ["linguistica", "interpersonal"] },
      { text: "Sacar una canción de oído o seguir un ritmo", gardner: ["musical"] },
      { text: "Construir o reparar algo físico", gardner: ["corporal"] },
    ],
  },
  {
    id: "q7",
    emoji: "🏗️",
    prompt: "Imagina un objeto girando en el aire. ¿Qué tan fácil te resulta?",
    options: [
      { text: "Muy fácil, lo veo con claridad desde varios ángulos", gardner: ["espacial", "espacial"] },
      { text: "Puedo, si tengo un dibujo de referencia", gardner: ["espacial"] },
      { text: "Me cuesta, prefiero describirlo con números o coordenadas", gardner: ["logica"] },
      { text: "Necesito tenerlo en la mano", gardner: ["corporal"] },
    ],
  },
  {
    id: "q8",
    emoji: "🔢",
    prompt: "Al ver un problema con datos y números, tu primera reacción es…",
    options: [
      { text: "Buscar el patrón o la regla que los conecta", gardner: ["logica", "logica"] },
      { text: "Dibujar un esquema para visualizarlo", vark: "V", gardner: ["espacial"] },
      { text: "Leerlo dos veces y subrayar los datos", vark: "R" },
      { text: "Probar con valores hasta que algo funcione", vark: "K" },
    ],
  },
  {
    id: "q9",
    emoji: "🎧",
    prompt: "Estudiando solo, ¿qué ambiente prefieres?",
    options: [
      { text: "Escritorio ordenado, con colores y post-its", vark: "V" },
      { text: "Leyendo en voz alta o con música suave", vark: "A", gardner: ["musical"] },
      { text: "Silencio total con mis libros y apuntes", vark: "R", gardner: ["intrapersonal"] },
      { text: "Moviéndome, caminando, haciendo pausas activas", vark: "K", gardner: ["corporal"] },
    ],
  },
  {
    id: "q10",
    emoji: "💡",
    prompt: "¿Cuándo sientes que «por fin entendiste» algo?",
    options: [
      { text: "Cuando lo veo representado en un diagrama", vark: "V", gardner: ["espacial"] },
      { text: "Cuando puedo explicarlo con mis palabras", vark: "A", gardner: ["linguistica"] },
      { text: "Cuando entiendo de dónde sale cada paso", vark: "R", gardner: ["logica"] },
      { text: "Cuando lo aplico y funciona", vark: "K", gardner: ["logica", "corporal"] },
    ],
  },
  {
    id: "q11",
    emoji: "🎵",
    prompt: "Tienes que memorizar una lista de pasos o una fórmula. ¿Qué te funciona mejor?",
    options: [
      { text: "Inventarle un ritmo, una rima o una canción", gardner: ["musical", "musical"] },
      { text: "Hacer un esquema con flechas y colores", gardner: ["espacial"] },
      { text: "Entender por qué va cada paso en ese orden", gardner: ["logica"] },
      { text: "Repasarla con alguien que me pregunte", gardner: ["interpersonal"] },
    ],
  },
];

export const VARK_INFO: Record<VarkStyle, { name: string; short: string; description: string; tips: string[]; color: string }> = {
  V: {
    name: "Visual",
    short: "Aprendes viendo",
    description: "Entiendes mejor con diagramas, gráficos, colores y animaciones. Las ideas se te quedan como imágenes.",
    tips: ["Empieza cada tema por el diagrama o la animación", "Haz mapas mentales con colores por concepto", "Dibuja el problema antes de resolverlo"],
    color: "rgb(var(--accent))",
  },
  A: {
    name: "Auditivo",
    short: "Aprendes escuchando",
    description: "Te quedas con lo que oyes y explicas. Las explicaciones en voz alta y los debates te ayudan a fijar ideas.",
    tips: ["Mira primero los videos del tema", "Explica en voz alta lo que entendiste", "Graba resúmenes de 1 minuto"],
    color: "rgb(var(--sky))",
  },
  R: {
    name: "Lectura-Escritura",
    short: "Aprendes leyendo y escribiendo",
    description: "Prefieres textos, definiciones y listas. Escribir con tus propias palabras es tu forma de entender.",
    tips: ["Lee la teoría antes que nada", "Reescribe cada fórmula con su significado", "Haz listas de pasos para cada tipo de problema"],
    color: "rgb(var(--lavender))",
  },
  K: {
    name: "Kinestésico",
    short: "Aprendes haciendo",
    description: "Necesitas practicar, manipular y experimentar. Entiendes cuando lo aplicas.",
    tips: ["Empieza por un ejercicio y luego lee la teoría", "Usa los simuladores interactivos", "Estudia en bloques cortos con pausas activas"],
    color: "rgb(var(--accent))",
  },
};

export const GARDNER_INFO: Record<Intelligence, { name: string; description: string }> = {
  espacial: { name: "Visual-espacial", description: "Visualizas formas, rotaciones y relaciones en el espacio. Ideal para Dibujo Técnico y geometría." },
  logica: { name: "Lógico-matemática", description: "Detectas patrones y razonas paso a paso. Gran base para Cálculo, Circuitos y Programación." },
  linguistica: { name: "Lingüística", description: "Te expresas bien con palabras. Útil para informes, inglés técnico y explicar a otros." },
  musical: { name: "Musical", description: "Recuerdas con ritmo, sonidos y melodías. Las rimas, las canciones y el ritmo te ayudan a memorizar fórmulas y pasos." },
  corporal: { name: "Corporal-kinestésica", description: "Aprendes manipulando. Brillas en laboratorios y prototipos." },
  interpersonal: { name: "Interpersonal", description: "Aprendes con otros. Los grupos de estudio son tu superpoder." },
  intrapersonal: { name: "Intrapersonal", description: "Te conoces bien y te autorregulas. Planificar tu estudio te resulta natural." },
};
