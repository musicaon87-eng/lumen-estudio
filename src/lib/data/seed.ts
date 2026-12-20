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
  // Cuenta nueva: solo UN ejemplo de cada cosa (un post-it, un examen con su nota y una entrada del diario),
  // para que se vea cómo funciona sin llenar la app de datos que la persona no escribió. Sin racha inventada.
  const today = new Date();
  const now = today.toISOString();
  const topics: Record<string, TopicState> = {};
  const exams: Exam[] = [];
  const notes: Note[] = [];
  const studyLog: Record<string, number> = {};

  const sid = subjects[0];
  const subject = sid ? getSubject(sid) : undefined;
  if (subject && sid) {
    const text = SUBJECT_NOTES[sid];
    notes.push({ id: uid(`p-${sid}`, 0), kind: "postit", subjectId: sid, body: `Ejemplo: ${text.postits[0]}`, color: COLORS[0], pinned: true, date: toKey(today), createdAt: now });
    const date = toKey(addDays(today, 14));
    exams.push({ id: uid(`e-${sid}`, 0), subjectId: sid, topicIds: subject.topics.slice(0, 2).map((t) => t.id), date, title: `${text.examTitle} (ejemplo)` });
    const examNote: ExamNote = { id: uid(`n-${sid}`, 0), kind: "exam", subjectId: sid, title: `${text.examTitle} (ejemplo)`, body: text.examBody, important: true, date, createdAt: now };
    notes.push(examNote);
  }

  const j = JOURNAL.find((x) => x.prefer === null || subjects.includes(x.prefer));
  if (j) {
    const { prefer, daysAgo: _d, ...rest } = j;
    notes.push({ ...rest, title: `Ejemplo: ${rest.title}`, id: uid("j", 0), kind: "journal", subjectIds: prefer ? [prefer] : subjects.slice(0, 1), date: toKey(today), createdAt: now });
  }

  return { topics, exams, notes, studyLog };
}
