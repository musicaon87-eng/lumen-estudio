import { SUBJECTS } from "@/lib/data/subjects";

/** Todas las combinaciones materia/tema, para la exportación estática. */
export function generateStaticParams() {
  return SUBJECTS.flatMap((s) => s.topics.map((t) => ({ id: s.id, topicId: t.id })));
}

export default function TemaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
