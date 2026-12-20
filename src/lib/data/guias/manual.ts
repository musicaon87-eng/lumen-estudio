import type { Guide } from "./types";

/** Manual de Lumen: cada parte de la app explicada con calma (Remi lo recomienda al final del recorrido de bienvenida). */
export const MANUAL: Guide = {
  id: "manual-lumen",
  title: "Manual de Lumen",
  subtitle: "Cada parte de la app, explicada con calma por Remi",
  icon: "brain",
  minutes: 8,
  color: "#C9A24A",
  sections: [
    {
      id: "remi",
      title: "Hola, soy Remi",
      blocks: [
        { t: "p", text: "Soy Remi, tu animador de estudio personal. Vivo junto al árbol del mirador: cuando no hay árbol juego con una mariposa, cuando está creciendo lo riego y cuando ya está grande me columpio en él. El árbol crece con tus pomodoros, así que cada vez que estudias me das una alegría." },
        { t: "tip", text: "Si alguna vez quieres repetir el recorrido de bienvenida, ve a Ajustes, busca «Recorrido con Remi» y toca «Verlo de nuevo»." },
      ],
    },
    {
      id: "inicio",
      title: "Inicio: tu mirador",
      blocks: [
        { t: "p", text: "Inicio es tu escritorio del día: la escena del mirador con la cita del día, tu racha, tus próximos exámenes, el calendario y tus materias con su avance." },
        {
          t: "list",
          items: [
            "La cita del día: toca «Conoce su historia» para leer sobre la persona que la dijo.",
            "La luz de la escena (amanecer, mediodía, atardecer o noche) cambia los colores de toda la app.",
            "La tarjeta del árbol te dice cuántos pomodoros faltan para la siguiente etapa: 1 para que nazca y 40 para que esté completo.",
          ],
        },
      ],
    },
    {
      id: "materias",
      title: "Materias y temas",
      blocks: [
        { t: "p", text: "En Materias caminas un sendero hasta la cima; cada cartel es una materia. Dentro de cada materia están sus temas, y cada tema sigue siempre el mismo orden:" },
        {
          t: "table",
          head: ["Parte", "Para qué sirve"],
          rows: [
            ["Lección animada", "La idea con dibujos que se mueven y voz."],
            ["Fórmulas, constantes y unidades", "Todo lo que necesitas tener a mano para el tema."],
            ["Teoría", "La explicación completa; márcala como leída al terminar."],
            ["Laboratorio", "Mueves los valores y ves qué pasa. Está para todos los estilos."],
            ["Ejemplo práctico", "El tema aplicado a un caso real de ingeniería."],
            ["Tu clase personalizada", "Actividades elegidas según cómo aprendes."],
            ["Videos y ejercicios", "Para practicar; cada ejercicio trae la solución paso a paso."],
          ],
        },
        { t: "tip", text: "Un tema cuenta como «visto» cuando leíste la teoría y resolviste bien sus ejercicios. Al final de cada tema hay 30 ejercicios propuestos para imprimir." },
      ],
    },
    {
      id: "personalizada",
      title: "Tu clase personalizada",
      blocks: [
        { t: "p", text: "El test del inicio detecta tu estilo de aprendizaje (visual, auditivo, lector o práctico) y tus inteligencias más fuertes. Con eso armo tu clase: si eres auditivo, por ejemplo, te aparece el diálogo con voces; si eres práctico, actividades con las manos." },
        { t: "list", items: ["Cada actividad dice «Qué hacer» y «Para qué te sirve».", "Puedes cambiar tu estilo y tus fortalezas en Ajustes: las clases cambian contigo.", "En Perfil ves tus 7 inteligencias con sus barras."] },
      ],
    },
    {
      id: "estudiar",
      title: "Estudiar con pomodoros",
      blocks: [
        { t: "svg", id: "pomodoro", caption: "25 minutos de foco y 5 de descanso; cada 4 bloques, un descanso largo." },
        { t: "p", text: "En Estudiar eliges una meta pequeña, inicias el temporizador y te concentras. Cada pomodoro completado suma a tu racha y hace crecer el árbol." },
      ],
    },
    {
      id: "organizar",
      title: "Cuaderno, Exámenes y Exposición",
      blocks: [
        {
          t: "list",
          items: [
            "Cuaderno: post-its, notas de examen y un diario de estudio. Se guarda en tu dispositivo.",
            "Exámenes: anota cada examen y cuelga del árbol; el calendario te muestra cuánto falta.",
            "Exposición: arma tu presentación (inicio, desarrollo y cierre), calcula el tiempo, ensaya grabándote y calma los nervios con una respiración guiada.",
          ],
        },
      ],
    },
    {
      id: "biblioteca",
      title: "Biblioteca",
      blocks: [
        { t: "p", text: "La Biblioteca tiene guías «Antes de empezar» para repasar lo básico (álgebra, unidades, trigonometría, gráficas…), libros gratuitos recomendados por materia e inglés por situaciones de la vida diaria." },
      ],
    },
    {
      id: "ajustes",
      title: "Ajustes que te ayudan",
      blocks: [
        {
          t: "list",
          items: [
            "Animaciones: si prefieres una app quieta, apágalas.",
            "Modo fácil: en los temas que lo tienen, te muestra primero la idea en palabras simples.",
            "Modo enfoque: esconde todo lo que distrae mientras lees un tema.",
            "Lluvia: una llovizna suave para estudiar con ambiente.",
          ],
        },
      ],
    },
  ],
  cheat: [
    ["Árbol", "Crece con tus pomodoros: 1 para nacer, 40 para estar completo."],
    ["Orden del tema", "Lección → fórmulas → teoría → laboratorio → ejemplo → tu clase → videos y ejercicios."],
    ["Tema visto", "Teoría leída + ejercicios resueltos."],
    ["Tu clase", "Se arma con tu estilo y tus inteligencias; cámbialos en Ajustes."],
    ["Remi", "Tu animador de estudio: repite el recorrido desde Ajustes («Recorrido con Remi»)."],
  ],
  quiz: [
    { id: "m1", kind: "choice", q: "¿Qué hace crecer el árbol del mirador?", options: ["Leer las citas del día", "Completar pomodoros", "Abrir la Biblioteca"], correct: 1, why: "Cada pomodoro completado lo riega: con 1 nace y con 40 está completo." },
    { id: "m2", kind: "choice", q: "¿Cuándo cuenta un tema como «visto»?", options: ["Al ver la lección animada", "Al leer la teoría y resolver bien sus ejercicios", "Al abrir el tema"], correct: 1, why: "Se pide entender (teoría) y practicar (ejercicios), no solo pasar por el tema." },
    { id: "m3", kind: "choice", q: "¿Dónde cambias tu estilo de aprendizaje?", options: ["En Ajustes", "En Exámenes", "En el Cuaderno"], correct: 0, why: "En Ajustes eliges estilo y fortalezas, y las clases se adaptan." },
  ],
};
