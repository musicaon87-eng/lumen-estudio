"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AccentName, SceneName, ToneName, AmbientKind, Avatar, Exam, LearningProfile, Note, SubjectId, ThemeMode } from "./types";
import { buildDemoData } from "./data/seed";
import { getSubject } from "./data/subjects";
import type { SavedPlan } from "./plan";
import { todayKey } from "./dates";

export interface User {
  name: string;
  email: string;
  provider: "email" | "google";
}

export interface TopicState {
  theoryRead?: boolean;
  exercises: Record<string, boolean>; // exerciseId → resuelto correctamente
  completed?: boolean;
}

interface AppState {
  user: User | null;
  profile: LearningProfile | null;
  subjects: SubjectId[];
  topics: Record<string, TopicState>;
  /** Leitner box por pregunta flash (0 = nueva/fallada, 5 = dominada). */
  flashBoxes: Record<string, number>;
  flashSessions: number;
  studyLog: Record<string, number>; // yyyy-mm-dd → minutos
  exams: Exam[];
  deepByDefault: boolean;
  /** Temas marcados para repasar (por ejemplo, tras una reflexión con poca seguridad). */
  toReview: string[];
  setReview: (topicId: string, on: boolean) => void;
  pomodoro: { focus: number; rest: number };
  notes: Note[];
  demoSeeded: boolean;
  /** Modo enfoque: oculta navegación y menús. */
  focusMode: boolean;
  /** Plantas del jardín (pomodoros completados) por día. */
  garden: Record<string, number>;
  // Personalización
  themeMode: ThemeMode;
  accentName: AccentName;
  tone: ToneName;
  /** Escena elegida (amanecer, mediodía, atardecer o noche): imagen del inicio y paleta de la app. */
  scene: SceneName;
  /** Lluvia opcional sobre la escena. */
  rain: boolean;
  /** Animaciones de entrada y de la escena (no depende de «reducir movimiento» del sistema). */
  animations: boolean;
  /** Ya vio el recorrido de bienvenida con Remi. */
  tourDone?: boolean;
  avatar: Avatar;
  soundsOn: boolean;
  ambient: { kind: AmbientKind; volume: number };
  reminders: { enabled: boolean; days: number[]; notify: boolean };
  /** Recordatorios ya mostrados: «examId:díasAntes» → fecha en que se mostró. */
  remindersShown: Record<string, string>;
  /** Plan de estudio: SOLO existe si el alumno lo pidió («Plan de estudio» + cuestionario). */
  studyPlan: SavedPlan | null;
  /** Temas que el alumno dice que ya domina (no es lo mismo que «visto»). */
  mastered: string[];

  register: (user: User) => void;
  setProfile: (p: LearningProfile) => void;
  setSubjects: (ids: SubjectId[]) => void;
  markTheory: (topicId: string) => void;
  recordExercise: (topicId: string, exerciseId: string, correct: boolean) => void;
  toggleTopicComplete: (topicId: string) => void;
  recordFlash: (results: { id: string; correct: boolean }[]) => void;
  logStudy: (minutes: number) => void;
  addExam: (e: Exam) => void;
  setStudyPlan: (p: SavedPlan | null) => void;
  setMastered: (ids: string[]) => void;
  removeExam: (id: string) => void;
  setDeepByDefault: (v: boolean) => void;
  setPomodoro: (p: { focus: number; rest: number }) => void;
  setFocusMode: (v: boolean) => void;
  setThemeMode: (m: ThemeMode) => void;
  setAccentName: (a: AccentName) => void;
  setTone: (t: ToneName) => void;
  setScene: (s: SceneName) => void;
  setRain: (r: boolean) => void;
  setAnimations: (a: boolean) => void;
  setTourDone: (d: boolean) => void;
  setAvatar: (a: Avatar) => void;
  setUserName: (name: string) => void;
  setSoundsOn: (v: boolean) => void;
  setAmbient: (a: Partial<{ kind: AmbientKind; volume: number }>) => void;
  setReminders: (r: Partial<{ enabled: boolean; days: number[]; notify: boolean }>) => void;
  markReminderShown: (key: string) => void;
  addPlant: () => void;
  addNote: (n: Note) => void;
  updateNote: (id: string, patch: Partial<Note>) => void;
  removeNote: (id: string) => void;
  /** Carga datos de ejemplo realistas (progreso, exámenes, notas, diario) una sola vez. */
  seedDemo: (subjects: SubjectId[]) => void;
  reset: () => void;
}

const initial = {
  user: null,
  profile: null,
  subjects: [] as SubjectId[],
  topics: {} as Record<string, TopicState>,
  flashBoxes: {} as Record<string, number>,
  flashSessions: 0,
  studyLog: {} as Record<string, number>,
  exams: [] as Exam[],
  deepByDefault: true,
  toReview: [] as string[],
  pomodoro: { focus: 25, rest: 5 },
  notes: [] as Note[],
  demoSeeded: false,
  focusMode: false,
  garden: {} as Record<string, number>,
  themeMode: "light" as ThemeMode,
  accentName: "verde" as AccentName,
  tone: "calida" as ToneName,
  scene: "mediodia" as SceneName,
  rain: false,
  animations: true,
  avatar: { kind: "animal", id: "zorro" } as Avatar,
  soundsOn: true,
  ambient: { kind: "off" as AmbientKind, volume: 0.5 },
  reminders: { enabled: true, days: [7, 3, 1, 0], notify: false },
  remindersShown: {} as Record<string, string>,
  studyPlan: null as SavedPlan | null,
  mastered: [] as string[],
};

const touch = (log: Record<string, number>, minutes = 0) => {
  const k = todayKey();
  return { ...log, [k]: (log[k] ?? 0) + minutes };
};

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      ...initial,
      register: (user) => set({ user }),
      setProfile: (profile) => set({ profile }),
      setSubjects: (subjects) => set({ subjects }),
      markTheory: (topicId) =>
        set((s) => ({
          topics: { ...s.topics, [topicId]: { ...(s.topics[topicId] ?? { exercises: {} }), theoryRead: true } },
        })),
      recordExercise: (topicId, exerciseId, correct) =>
        set((s) => {
          const prev = s.topics[topicId] ?? { exercises: {} };
          return {
            topics: {
              ...s.topics,
              [topicId]: { ...prev, exercises: { ...prev.exercises, [exerciseId]: prev.exercises[exerciseId] || correct } },
            },
            studyLog: touch(s.studyLog, 1),
          };
        }),
      toggleTopicComplete: (topicId) =>
        set((s) => {
          const prev = s.topics[topicId] ?? { exercises: {} };
          return { topics: { ...s.topics, [topicId]: { ...prev, completed: !prev.completed } }, studyLog: touch(s.studyLog) };
        }),
      recordFlash: (results) =>
        set((s) => {
          const boxes = { ...s.flashBoxes };
          for (const r of results) boxes[r.id] = r.correct ? Math.min(5, (boxes[r.id] ?? 0) + 1) : 0;
          return { flashBoxes: boxes, flashSessions: s.flashSessions + 1, studyLog: touch(s.studyLog, 2) };
        }),
      logStudy: (minutes) => set((s) => ({ studyLog: touch(s.studyLog, minutes) })),
      addExam: (e) => set((s) => ({ exams: [...s.exams, e].sort((a, b) => a.date.localeCompare(b.date)) })),
      removeExam: (id) =>
        set((s) => {
          const plan = s.studyPlan;
          if (!plan || !plan.prefs.examIds.includes(id)) return { exams: s.exams.filter((e) => e.id !== id) };
          const examIds = plan.prefs.examIds.filter((x) => x !== id);
          const days = plan.days
            .map((d) => ({ ...d, items: d.items.filter((it) => it.examId !== id) }))
            .filter((d) => (d.kind === "exam" ? s.exams.some((e) => e.id !== id && e.date === d.date && examIds.includes(e.id)) : d.items.length > 0));
          return { exams: s.exams.filter((e) => e.id !== id), studyPlan: examIds.length ? { ...plan, prefs: { ...plan.prefs, examIds }, days } : null };
        }),
      setStudyPlan: (studyPlan) => set({ studyPlan }),
      setMastered: (mastered) => set({ mastered }),
      setDeepByDefault: (deepByDefault) => set({ deepByDefault }),
      setPomodoro: (pomodoro) => set({ pomodoro }),
      setFocusMode: (focusMode) => set({ focusMode }),
      setThemeMode: (themeMode) => set({ themeMode }),
      setAccentName: (accentName) => set({ accentName }),
      setTone: (tone) => set({ tone }),
      setScene: (scene) => set({ scene }),
      setRain: (rain) => set({ rain }),
      setAnimations: (animations) => set({ animations }),
      setTourDone: (tourDone) => set({ tourDone }),
      setAvatar: (avatar) => set({ avatar }),
      setUserName: (name) => set((s) => (s.user ? { user: { ...s.user, name } } : {})),
      setSoundsOn: (soundsOn) => set({ soundsOn }),
      setAmbient: (a) => set((s) => ({ ambient: { ...s.ambient, ...a } })),
      setReminders: (r) => set((s) => ({ reminders: { ...s.reminders, ...r } })),
      markReminderShown: (key) => set((s) => ({ remindersShown: { ...s.remindersShown, [key]: todayKey() } })),
      addPlant: () => set((s) => ({ garden: { ...s.garden, [todayKey()]: (s.garden[todayKey()] ?? 0) + 1 } })),
      addNote: (n) => set((s) => ({ notes: [n, ...s.notes] })),
      setReview: (topicId, on) => set((s) => ({ toReview: on ? [...new Set([...(s.toReview ?? []), topicId])] : (s.toReview ?? []).filter((t) => t !== topicId) })),
      updateNote: (id, patch) => set((s) => ({ notes: s.notes.map((n) => (n.id === id ? ({ ...n, ...patch } as Note) : n)) })),
      removeNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      seedDemo: (subjects) =>
        set((s) => {
          if (s.demoSeeded) return {};
          const d = buildDemoData(subjects);
          return {
            demoSeeded: true,
            exams: [...s.exams, ...d.exams].sort((a, b) => a.date.localeCompare(b.date)),
            notes: [...s.notes, ...d.notes],
            studyLog: { ...d.studyLog, ...s.studyLog },
          };
        }),
      reset: () => set({ ...initial }),
    }),
    {
      name: "lumen",
      version: 1,
      // v0 → v1: el modo demo marcaba temas como vistos/en progreso sin que el alumno los hiciera.
      // Se borran esos estados de ejemplo (solo si coinciden exactamente con los que puso la demo).
      migrate: (persisted, version) => {
        const st = (persisted ?? {}) as Partial<AppState>;
        if (version < 1 && st.demoSeeded && st.topics) {
          const topics = { ...st.topics };
          const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
          (st.subjects ?? []).forEach((sid, si) => {
            const subject = getSubject(sid);
            if (!subject) return;
            const [t1, t2, t3] = subject.topics;
            const demo: [typeof t1 | undefined, TopicState][] = [
              [t1, { theoryRead: true, exercises: Object.fromEntries((t1?.exercises ?? []).map((e) => [e.id, true])), completed: true }],
              [t2, { theoryRead: true, exercises: t2?.exercises[0] ? { [t2.exercises[0].id]: true } : {} }],
              [si === 0 ? t3 : undefined, { theoryRead: true, exercises: {} }],
            ];
            for (const [t, shape] of demo) if (t && topics[t.id] && same(topics[t.id], shape)) delete topics[t.id];
          });
          st.topics = topics;
        }
        return { ...initial, ...st, studyPlan: st.studyPlan ?? null, mastered: st.mastered ?? [] } as AppState;
      },
    },
  ),
);
