"use client";

import { ArrowLeft, Brain, History, Keyboard, ListChecks, Zap } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { FlashSession } from "@/components/flash/FlashSession";
import { Button, LinkButton } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { currentTopicIndex } from "@/lib/progress";
import { useApp } from "@/lib/store";

const MODE_TEXT: Record<string, { icon: typeof Keyboard; text: string }> = {
  calculo: { icon: Keyboard, text: "Empezamos con sumas, restas, multiplicaciones y divisiones (respuesta escrita) y luego conceptos básicos." },
  dibujo: { icon: ListChecks, text: "Selección múltiple: reglas básicas, tipos de líneas, áreas y fórmulas sencillas." },
  fisica: { icon: Brain, text: "Fórmulas básicas, unidades y conceptos cortos." },
  quimica: { icon: Brain, text: "Fórmulas básicas, unidades y conceptos cortos." },
};

export default function FlashPage() {
  const { id } = useParams<{ id: string }>();
  const subject = getSubject(id);
  const topics = useApp((s) => s.topics);
  const [started, setStarted] = useState(false);
  if (!subject) notFound();

  const idx = currentTopicIndex(subject, topics);
  const mode = MODE_TEXT[subject.id] ?? { icon: Brain, text: "Preguntas cortas de conceptos clave." };

  return (
    <div className="mx-auto max-w-xl">
      <Link href={`/materias/${subject.id}`} className="mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> {subject.name}
      </Link>
      <p className="eyebrow">Repasos Flash · {subject.name}</p>
      <h1 className="mb-6 mt-1 font-serif text-3xl">Calentamiento mental</h1>

      {started ? (
        <FlashSession subject={subject} />
      ) : (
        <div className="card space-y-5 p-6">
          <div className="flex gap-3">
            <Zap className="mt-0.5 shrink-0 text-accent-deep" />
            <p className="text-parchment/90">8 preguntas rápidas y fáciles para activar la memoria antes de estudiar. Sin presión: no cuentan como nota.</p>
          </div>
          <div className="flex gap-3">
            <mode.icon className="mt-0.5 shrink-0 text-sky-deep" />
            <p className="text-parchment/90">{mode.text}</p>
          </div>
          <div className="flex gap-3">
            <History className="mt-0.5 shrink-0 text-lavender-deep" />
            <p className="text-parchment/90">
              {idx === 0
                ? "Estás en el primer tema. Cuando avances, mezclaremos preguntas de temas anteriores (repetición espaciada)."
                : `Vas en el tema ${idx + 1} («${subject.topics[idx].title}»): mezclaremos preguntas de los ${idx} anteriores, priorizando las que fallaste.`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <LinkButton variant="ghost" href={`/materias/${subject.id}`}>
              Saltar
            </LinkButton>
            <Button onClick={() => setStarted(true)}>Empezar</Button>
          </div>
        </div>
      )}
    </div>
  );
}
