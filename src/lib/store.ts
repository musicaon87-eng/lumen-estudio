"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AccentName, ToneName, AmbientKind, Avatar, Exam, LearningProfile, Note, SubjectId, ThemeMode } from "./types";
import { buildDemoData } from "./data/seed";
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
  avatar: Avatar;
  soundsOn: boolean;
  ambient: { kind: AmbientKind; volume: number };
  reminders: { enabled: boolean; days: number[]; notify: boolean };
  /** Recordatorios ya mostrados: «examId:díasAntes» → fecha en que se mostró. */
  remindersShown: Record<string, string>;

  register: (user: User) => void;
  setProfile: (p: LearningProfile) => void;
  setSubjects: (ids: SubjectId[]) => void;
  markTheory: (topicId: string) => void;
  recordExercise: (topicId: string, exerciseId: string, correct: boolean) => void;
  toggleTopicComplete: (topicId: string) => void;
  recordFlash: (results: { id: string; correct: boolean }[]) => void;
  logStudy: (minutes: number) => void;
  addExam: (e: Exam) => void;
  removeExam: (id: string) => void;
  setDeepByDefault: (v: boolean) => void;
  setPomodoro: (p: { focus: number; rest: number }) => void;
  setFocusMode: (v: boolean) => void;
  setThemeMode: (m: ThemeMode) => void;
  setAccentName: (a: AccentName) => void;
  setTone: (t: ToneName) => void;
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
  pomodoro: { focus: 25, rest: 5 },
  notes: [] as Note[],
  demoSeeded: false,
  focusMode: false,
  garden: {} as Record<string, number>,
  themeMode: "light" as ThemeMode,
  accentName: "verde" as AccentName,
  tone: "calida" as ToneName,
  avatar: { kind: "animal", id: "zorro" } as Avatar,
  soundsOn: true,
  ambient: { kind: "off" as AmbientKind, volume: 0.5 },
  reminders: { enabled: true, days: [7, 3, 1, 0], notify: false },
  remindersShown: {} as Record<string, string>,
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
      removeExam: (id) => set((s) => ({ exams: s.exams.filter((e) => e.id !== id) })),
      setDeepByDefault: (deepByDefault) => set({ deepByDefault }),
      setPomodoro: (pomodoro) => set({ pomodoro }),
      setFocusMode: (focusMode) => set({ focusMode }),
      setThemeMode: (themeMode) => set({ themeMode }),
      setAccentName: (accentName) => set({ accentName }),
      setTone: (tone) => set({ tone }),
      setAvatar: (avatar) => set({ avatar }),
      setUserName: (name) => set((s) => (s.user ? { user: { ...s.user, name } } : {})),
      setSoundsOn: (soundsOn) => set({ soundsOn }),
      setAmbient: (a) => set((s) => ({ ambient: { ...s.ambient, ...a } })),
      setReminders: (r) => set((s) => ({ reminders: { ...s.reminders, ...r } })),
      markReminderShown: (key) => set((s) => ({ remindersShown: { ...s.remindersShown, [key]: todayKey() } })),
      addPlant: () => set((s) => ({ garden: { ...s.garden, [todayKey()]: (s.garden[todayKey()] ?? 0) + 1 } })),
      addNote: (n) => set((s) => ({ notes: [n, ...s.notes] })),
      updateNote: (id, patch) => set((s) => ({ notes: s.notes.map((n) => (n.id === id ? ({ ...n, ...patch } as Note) : n)) })),
      removeNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      seedDemo: (subjects) =>
        set((s) => {
          if (s.demoSeeded) return {};
          const d = buildDemoData(subjects);
          return {
            demoSeeded: true,
            topics: { ...d.topics, ...s.topics },
            exams: [...s.exams, ...d.exams].sort((a, b) => a.date.localeCompare(b.date)),
            notes: [...s.notes, ...d.notes],
            studyLog: { ...d.studyLog, ...s.studyLog },
          };
        }),
      reset: () => set({ ...initial }),
    }),
    { name: "lumen" },
  ),
);
