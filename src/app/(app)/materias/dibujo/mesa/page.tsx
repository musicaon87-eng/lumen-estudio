"use client";

import { ArrowLeft, PencilRuler } from "lucide-react";
import Link from "next/link";
import { Mesa } from "@/components/mesa/Mesa";

export default function MesaDeDibujoPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/materias/dibujo" className="mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> Dibujo Técnico
      </Link>
      <header className="mb-5 flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-terra-soft text-terra-deep">
          <PencilRuler size={22} />
        </span>
        <div>
          <h1 className="font-serif text-3xl leading-tight md:text-4xl">Mesa de dibujo</h1>
          <p className="mt-1 text-parchment-dim">Regla, escuadra, compás y cotas en tu pantalla. Sigue un ejercicio guiado o dibuja libre, y luego mira tu dibujo paso a paso.</p>
        </div>
      </header>
      <Mesa />
    </div>
  );
}
