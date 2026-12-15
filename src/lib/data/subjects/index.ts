import type { Subject, SubjectId, Topic } from "@/lib/types";
import { calculo } from "./calculo";
import { fisica } from "./fisica";
import { quimica } from "./quimica";
import { programacion } from "./programacion";
import { dibujo } from "./dibujo";
import { ingles, circuitos } from "./ingles-circuitos";

export const SUBJECTS: Subject[] = [calculo, fisica, quimica, programacion, dibujo, ingles, circuitos];

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getTopic(subjectId: string, topicId: string): Topic | undefined {
  return getSubject(subjectId)?.topics.find((t) => t.id === topicId);
}

export function findTopic(topicId: string): { subject: Subject; topic: Topic } | undefined {
  for (const subject of SUBJECTS) {
    const topic = subject.topics.find((t) => t.id === topicId);
    if (topic) return { subject, topic };
  }
}

export const SUBJECT_IDS = SUBJECTS.map((s) => s.id) as SubjectId[];
