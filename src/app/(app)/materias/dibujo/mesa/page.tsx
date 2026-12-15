"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Mesa } from "@/components/mesa/Mesa";

export default function MesaDeDibujoPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Link href="/materias/dibujo" className="inline-flex items-center gap-1.5 text-sm text-parchment-dim hover:text-parchment">
          <ArrowLeft size={16} /> Dibujo Técnico
        </Link>
        <h1 className="font-serif text-xl leading-tight md:text-2xl">Mesa de dibujo</h1>
      </div>
      <Mesa />
    </div>
  );
}
