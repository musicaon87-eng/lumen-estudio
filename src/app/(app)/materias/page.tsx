"use client";

import { motion } from "framer-motion";
import { Library, Settings2 } from "lucide-react";
import Link from "next/link";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ProgressRing, SectionTitle } from "@/components/ui";
import { SUBJECTS } from "@/lib/data/subjects";
import { pct, subjectProgress, topicProgress } from "@/lib/progress";
import { useApp } from "@/lib/store";

export default function Materias() {
  const active = useApp((s) => s.subjects);
  const topics = useApp((s) => s.topics);
  const subjects = SUBJECTS.filter((s) => active.includes(s.id));
  const inactive = SUBJECTS.filter((s) => !active.includes(s.id));

  return (
    <div>
      <SectionTitle
        eyebrow="Este semestre"
        title="Mis materias"
        action={
          <span className="flex items-center gap-4">
            <Link href="/biblioteca" className="inline-flex items-center gap-1.5 text-sm text-accent-deep">
              <Library size={16} /> Biblioteca
            </Link>
            <Link href="/materias/seleccion" className="inline-flex items-center gap-1.5 text-sm text-accent-deep">
              <Settings2 size={16} /> Editar
            </Link>
          </span>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {subjects.map((s, i) => {
          const p = subjectProgress(s, topics);
          const done = s.topics.filter((t) => topicProgress(t, topics[t.id]) >= 1).length;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Link
                href={`/materias/${s.id}`}
                className="card group relative block overflow-hidden p-5 transition hover:border-accent/40"
              >
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-2xl transition group-hover:opacity-40"
                  style={{ background: s.accent }}
                />
                <div className="relative flex items-start gap-4">
                  <SubjectIcon subject={s} size={52} />
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-2xl leading-tight">{s.name}</p>
                    <p className="text-sm text-parchment-dim">{s.tagline}</p>
                  </div>
                  <ProgressRing value={p} color={s.accent}>
                    {pct(p)}
                  </ProgressRing>
                </div>
                <div className="relative mt-4 flex gap-1">
                  {s.topics.map((t) => (
                    <span key={t.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-parchment/10">
                      <span className="block h-full rounded-full" style={{ width: pct(topicProgress(t, topics[t.id])), background: s.accent }} />
                    </span>
                  ))}
                </div>
                <p className="relative mt-2 text-xs text-parchment-faint">
                  {done}/{s.topics.length} temas completados
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {inactive.length > 0 && (
        <p className="mt-8 text-sm text-parchment-faint">
          No activas: {inactive.map((s) => s.name).join(", ")}.{" "}
          <Link href="/materias/seleccion" className="text-accent-deep underline-offset-2 hover:underline">
            Activar
          </Link>
        </p>
      )}
    </div>
  );
}
