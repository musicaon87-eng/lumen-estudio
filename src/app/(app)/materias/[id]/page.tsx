"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ChevronRight, Flame, History, PenTool, Zap, Library, Cpu } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { SubjectIcon } from "@/components/SubjectIcon";
import { Chip, Difficulty, LinkButton, ProgressBar, ProgressRing } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { OPEN_BOOKS } from "@/lib/data/books";
import { currentTopicIndex, pct, STATUS_LABEL, subjectProgress, topicProgress, topicStatus } from "@/lib/progress";
import { useApp } from "@/lib/store";

export default function MateriaPage() {
  const { id } = useParams<{ id: string }>();
  const subject = getSubject(id);
  const topics = useApp((s) => s.topics);
  const active = useApp((s) => s.subjects);

  if (!subject) notFound();
  const isActive = active.includes(subject.id);
  const progress = subjectProgress(subject, topics);
  const current = currentTopicIndex(subject, topics);

  return (
    <div>
      <Link href="/materias" className="mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> Materias
      </Link>

      <header className="relative mb-6 overflow-hidden rounded-xl2 border border-line p-5" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${subject.accent} 25%, transparent), rgb(var(--surface) / 0.8) 60%)` }}>
        <div className="flex items-center gap-4">
          <SubjectIcon subject={subject} size={60} />
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-3xl leading-tight">{subject.name}</h1>
            <p className="text-parchment-dim">{subject.tagline}</p>
          </div>
          <ProgressRing value={progress} size={64} color={subject.accent}>
            {pct(progress)}
          </ProgressRing>
        </div>
      </header>

      {!isActive && (
        <p className="mb-6 rounded-xl bg-terra/25 p-4 text-sm">
          Esta materia no está activa.{" "}
          <Link href="/materias/seleccion" className="underline">
            Actívala
          </Link>{" "}
          para seguir tu progreso en el inicio.
        </p>
      )}

      {/* Repasos Flash: opcional */}
      {/* Sin «Ahora no»: si no presiona «Hacer repaso», no pasa nada y la tarjeta se queda. */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="card-raised mb-8 overflow-hidden p-5"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lavender/30 text-lavender-deep">
                <Zap size={20} />
              </span>
              <div className="flex-1">
                <p className="eyebrow !text-lavender-deep">Opcional · 2 min</p>
                <h2 className="mt-1 font-serif text-xl">¿Calentamiento mental antes de estudiar?</h2>
                <p className="mt-1 text-sm text-parchment-dim">
                  Preguntas cortas y rápidas{subject.id === "calculo" ? ", empezando con aritmética" : ""}.
                  {current > 0 && (
                    <>
                      {" "}
                      <History size={13} className="inline" /> Incluye repaso de {current} {current === 1 ? "tema anterior" : "temas anteriores"}.
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="mt-4 flex">
              <LinkButton href={`/materias/${subject.id}/flash`} className="whitespace-nowrap !px-5">
                <Zap size={16} /> Hacer repaso
              </LinkButton>
            </div>
          </motion.section>

      {(subject.id === "dibujo" || subject.id === "circuitos") && (
        <Link
          href={subject.id === "dibujo" ? "/materias/dibujo/mesa" : "/materias/circuitos/taller"}
          className="card mb-4 flex items-center gap-4 border-accent/40 p-4 transition hover:border-accent"
          style={{ background: `linear-gradient(120deg, color-mix(in srgb, ${subject.accent} 22%, rgb(var(--surface))), rgb(var(--surface)) 70%)` }}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface text-accent-deep shadow-soft">
            {subject.id === "dibujo" ? <PenTool size={22} /> : <Cpu size={22} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-lg leading-tight">{subject.id === "dibujo" ? "Mesa de dibujo" : "Taller de componentes"}</span>
            <span className="block text-sm text-parchment-dim">
              {subject.id === "dibujo" ? "Dibuja con regla, escuadra, compás y cotas, con ejercicios guiados paso a paso." : "Componentes reales, cómo leerlos y su símbolo en el diagrama, con circuitos interactivos."}
            </span>
          </span>
          <ChevronRight className="shrink-0 text-parchment-faint" size={18} />
        </Link>
      )}

      <Link href={`/biblioteca#${subject.id}`} className="card mb-8 flex items-center gap-4 p-4 transition hover:border-accent/50">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
          <Library size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-medium">Libros y PDF de {subject.name}</span>
          <span className="block text-sm text-parchment-dim">
            Sube tus libros y apuntes{OPEN_BOOKS[subject.id]?.length ? ` · ${OPEN_BOOKS[subject.id]!.length} libros gratuitos recomendados` : ""}
          </span>
        </span>
        <ChevronRight className="shrink-0 text-parchment-faint" size={18} />
      </Link>

      <h2 className="mb-4 font-serif text-2xl">Temas</h2>
      <ol className="relative space-y-3">
        {subject.topics.map((t, i) => {
          const p = topicProgress(t, topics[t.id]);
          const status = topicStatus(t, topics[t.id]);
          const done = status === "visto";
          const isCurrent = i === current && !done;
          return (
            <motion.li key={t.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
              <Link
                href={`/materias/${subject.id}/${t.id}`}
                className={clsx("card flex items-center gap-4 p-4 transition hover:border-accent/40", isCurrent && "!border-accent/50 shadow-glow")}
              >
                <span
                  className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-full border font-serif text-lg", done ? "border-transparent text-parchment" : "border-line")}
                  style={{ background: done ? subject.accent : undefined }}
                >
                  {done ? <Check size={18} strokeWidth={3} /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-serif text-lg leading-tight">{t.title}</p>
                    {t.hard && (
                      <Chip color="rgb(var(--terra-deep))">
                        <Flame size={11} /> Difícil
                      </Chip>
                    )}
                    {t.drawing && (
                      <Chip color="rgb(var(--accent-deep))">
                        <PenTool size={11} /> Dibujo
                      </Chip>
                    )}
                    {isCurrent && <Chip color="rgb(var(--accent-deep))">Siguiente</Chip>}
                    {status !== "nuevo" && (
                      <Chip color={done ? "rgb(var(--accent-deep))" : "rgb(var(--sky-deep))"}>{STATUS_LABEL[status]}</Chip>
                    )}
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-sm text-parchment-dim">{t.summary}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-parchment-faint">
                    <Difficulty level={t.difficulty} />
                    <span>{t.minutes} min</span>
                    <span>{t.exercises.length} {t.exercises.length === 1 ? "ejercicio" : "ejercicios"}</span>
                    <span className="ml-auto font-mono">{pct(p)}</span>
                  </div>
                  <ProgressBar value={p} color={subject.accent} height={4} className="mt-2" />
                </div>
                <ChevronRight className="shrink-0 text-parchment-faint" size={18} />
              </Link>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
