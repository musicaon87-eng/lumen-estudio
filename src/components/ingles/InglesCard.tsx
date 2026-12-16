"use client";

import { BookA, ChevronRight } from "lucide-react";
import Link from "next/link";
import { DICTIONARY } from "@/lib/data/ingles/diccionario";
import { SCENES } from "@/lib/data/ingles/escenas";
import { SceneThumb } from "./SceneThumb";

/** Sección «Inglés: diccionario y escenas» dentro de la Biblioteca. */
export function InglesCard() {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl">Inglés: diccionario y escenas</h2>
          <p className="text-sm text-parchment-dim">Un diccionario completo y {SCENES.length} láminas ilustradas con el vocabulario de cada lugar.</p>
        </div>
        <Link href="/biblioteca/ingles" className="inline-flex shrink-0 items-center gap-0.5 text-sm font-semibold text-accent-deep">
          Ver todo <ChevronRight size={16} />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
        <Link href="/biblioteca/ingles/diccionario" className="card flex items-center gap-4 p-4 transition hover:border-accent/50 sm:flex-col sm:items-start sm:justify-center">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
            <BookA size={24} />
          </span>
          <span>
            <span className="block font-serif text-xl">Diccionario</span>
            <span className="block text-sm text-parchment-dim">{DICTIONARY.length} palabras, de la A a la Z</span>
          </span>
        </Link>
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {SCENES.map((s) => (
            <Link key={s.id} href={`/biblioteca/ingles/${s.id}`} className="card w-40 shrink-0 overflow-hidden transition hover:border-accent/50">
              <SceneThumb id={s.id} className="block h-auto w-full" />
              <span className="block truncate px-3 py-2 text-sm font-medium">{s.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
