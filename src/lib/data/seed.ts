import type { Exam, JournalEntry, Note, PostIt, ExamNote, SubjectId } from "@/lib/types";
import type { TopicState } from "@/lib/store";
import { getSubject } from "./subjects";
import { addDays, toKey } from "@/lib/dates";

const uid = (p: string, i: number) => `${p}-demo-${i}`;

/** Textos de ejemplo por materia (post-its y notas de examen). */
const SUBJECT_NOTES: Record<SubjectId, { postits: string[]; examTitle: string; examBody: string; examNote2?: [string, string] }> = {
  calculo: {
    postits: ["Repasar regla de la cadena antes del jueves: sen(3x) → 3cos(3x)", "Pedirle al profe la tabla de integrales que usó en clase"],
    examTitle: "Parcial 1 de Cálculo",
    examBody: "Entra: límites, derivada por definición y reglas de derivación. Se permite un formulario de una hoja (a mano).",
    examNote2: ["Materiales para el parcial", "Llevar calculadora científica NO programable y lápiz pasta."],
  },
  fisica: {
    postits: ["Grupo de estudio de Física: biblioteca, sala 3, 17:00", "Siempre hacer el diagrama de cuerpo libre ANTES de escribir ecuaciones"],
    examTitle: "Parcial de Física I",
    examBody: "Cinemática y leyes de Newton. 4 problemas de desarrollo, 2 horas.",
  },
  quimica: {
    postits: ["Masa molar del agua = 18 g/mol (lo olvido siempre)", "Traer la tabla periódica impresa al laboratorio"],
    examTitle: "Examen de Química General",
    examBody: "Estructura atómica, tabla periódica y estequiometría. Dan tabla periódica.",
  },
  programacion: {
    postits: ["Practicar bucles con 5 ejercicios de la guía", "range(1, 5) NO incluye el 5"],
    examTitle: "Prueba práctica de Programación",
    examBody: "En computador. Variables, condicionales, bucles y funciones en Python.",
  },
  dibujo: {
    postits: ["Llevar compás, escuadra 30-60 y portaminas 0.3 / 0.5", "Sistema europeo: planta DEBAJO del alzado"],
    examTitle: "Lámina evaluada: vistas ortogonales",
    examBody: "Alzado, planta y perfil de una pieza + acotación completa. Formato A4, rotulado según norma.",
    examNote2: ["Checklist antes de entregar", "Revisar que las líneas ocultas sean discontinuas y los ejes de trazo y punto."],
  },
  ingles: {
    postits: ["Falso amigo: actually = en realidad", "Leer un datasheet por semana"],
    examTitle: "Reading test de Inglés técnico",
    examBody: "Comprensión de un manual técnico + voz pasiva.",
  },
  circuitos: {
    postits: ["En paralelo la R equivalente siempre es MENOR que la menor", "Ohm: V = I·R (triángulo V arriba)"],
    examTitle: "Control de Circuitos",
    examBody: "Ley de Ohm, serie y paralelo. Ejercicios numéricos con unidades en mA y kΩ.",
  },
};

const COLORS: PostIt["color"][] = ["accent", "cream", "green", "rose", "sky"];

const JOURNAL: (Omit<JournalEntry, "id" | "date" | "createdAt" | "subjectIds" | "kind"> & { prefer: SubjectId | null; daysAgo: number })[] = [
  {
    title: "Por fin entendí la derivada",
    body: "Con la animación de la secante acercándose a la tangente me hizo clic. Antes solo memorizaba 2x. Me costó la regla de la cadena; mañana hago más ejercicios de esa.",
    mood: "orgulloso",
    minutes: 75,
    prefer: "calculo",
    daysAgo: 1,
  },
  {
    title: "Sesión corta, día pesado",
    body: "Solo pude hacer dos pomodoros. Repasé tipos de línea en el Flash y acerté casi todo. Necesito dormir mejor antes del parcial.",
    mood: "cansado",
    minutes: 50,
    prefer: "dibujo",
    daysAgo: 2,
  },
  {
    title: "Estequiometría me está costando",
    body: "Confundo cuándo dividir y cuándo multiplicar por la masa molar. Lo que me sirvió: escribir siempre g → mol → mol → g. Mañana le pregunto al ayudante.",
    mood: "frustrado",
    minutes: 60,
    prefer: "quimica",
    daysAgo: 4,
  },
  {
    title: "Buena racha",
    body: "Varios días seguidos estudiando. Usar Pomodoro de 25/5 me ayuda a no dispersarme; el Repaso Flash antes de empezar me pone en ritmo.",
    mood: "motivado",
    minutes: 90,
    prefer: null,
    daysAgo: 5,
  },
];

export function buildDemoData(subjects: SubjectId[]) {
  const today = new Date();
  const now = today.toISOString();
  const topics: Record<string, TopicState> = {};
  const exams: Exam[] = [];
  const notes: Note[] = [];
  const studyLog: Record<string, number> = {};

  // Racha de 5 días + algunos días sueltos en las últimas 3 semanas.
  [1, 2, 3, 4, 5].forEach((d, i) => (studyLog[toKey(addDays(today, -d))] = [45, 60, 30, 90, 50][i]));
  [8, 9, 11, 14, 17, 18].forEach((d, i) => (studyLog[toKey(addDays(today, -d))] = [40, 25, 70, 55, 35, 60][i]));

  subjects.forEach((sid, si) => {
    const subject = getSubject(sid);
    if (!subject) return;
    // Progreso: primer tema completo, segundo a medias (y un poco más en las primeras materias).
    const [t1, t2, t3] = subject.topics;
    if (t1) topics[t1.id] = { theoryRead: true, exercises: Object.fromEntries(t1.exercises.map((e) => [e.id, true])), completed: true };
    if (t2) topics[t2.id] = { theoryRead: true, exercises: t2.exercises[0] ? { [t2.exercises[0].id]: true } : {} };
    if (t3 && si === 0) topics[t3.id] = { theoryRead: true, exercises: {} };

    const text = SUBJECT_NOTES[sid];
    text.postits.forEach((body, i) =>
      notes.push({
        id: uid(`p-${sid}`, i),
        kind: "postit",
        subjectId: sid,
        body,
        color: COLORS[(si * 2 + i) % COLORS.length],
        pinned: i === 0 && si === 0,
        date: toKey(addDays(today, -(si + i * 3))),
        createdAt: now,
      }),
    );

    // Exámenes para las dos primeras materias.
    if (si < 2) {
      const date = toKey(addDays(today, si === 0 ? 7 : 16));
      exams.push({ id: uid(`e-${sid}`, 0), subjectId: sid, topicIds: subject.topics.slice(0, 3).map((t) => t.id), date, title: text.examTitle });
      const examNote: ExamNote = { id: uid(`n-${sid}`, 0), kind: "exam", subjectId: sid, title: text.examTitle, body: text.examBody, important: true, date, createdAt: now };
      notes.push(examNote);
      if (text.examNote2) notes.push({ id: uid(`n-${sid}`, 1), kind: "exam", subjectId: sid, title: text.examNote2[0], body: text.examNote2[1], date, createdAt: now });
    }
  });

  notes.push({ id: uid("p-general", 0), kind: "postit", subjectId: null, body: "Agua, snack y celular en otra habitación durante los pomodoros", color: "green", date: toKey(today), createdAt: now });

  JOURNAL.filter((j) => j.prefer === null || subjects.includes(j.prefer)).forEach(({ prefer, daysAgo, ...j }, i) =>
    notes.push({
      ...j,
      id: uid("j", i),
      kind: "journal",
      subjectIds: prefer ? [prefer] : subjects.slice(0, 2),
      date: toKey(addDays(today, -daysAgo)),
      createdAt: now,
    }),
  );

  return { topics, exams, notes, studyLog };
}
