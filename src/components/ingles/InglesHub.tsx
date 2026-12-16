"use client";

import { ArrowLeft, BookA, ChevronRight, Trophy } from "lucide-react";
import Link from "next/link";
import { DICTIONARY } from "@/lib/data/ingles/diccionario";
import { SCENES } from "@/lib/data/ingles/escenas";
import { useSceneScores } from "./progress";
import { SCENE_ART } from "./scenes";
import { SceneThumb } from "./SceneThumb";

/** Página de inicio de Inglés en la Biblioteca: diccionario + diccionario visual. */
export function InglesHub() {
  const scores = useSceneScores();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-3">
        <Link href="/biblioteca" className="inline-flex items-center gap-1.5 text-sm text-parchment-dim hover:text-parchment">
          <ArrowLeft size={16} /> Biblioteca
        </Link>
        <div>
          <p className="text-sm font-semibold text-accent-deep">Biblioteca · Inglés</p>
          <h1 className="font-serif text-4xl">Inglés: diccionario y escenas</h1>
          <p className="text-parchment-dim">Busca palabras como en un diccionario, o aprende el vocabulario de cada lugar mirando un dibujo con números.</p>
        </div>
      </header>

      <Link href="/biblioteca/ingles/diccionario" className="card flex items-center gap-4 p-5 transition hover:border-accent/50">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
          <BookA size={28} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-2xl">Diccionario</span>
          <span className="block text-sm text-parchment-dim">{DICTIONARY.length} palabras con pronunciación, traducción y ejemplo · índice de la A a la Z · favoritas</span>
        </span>
        <ChevronRight className="shrink-0 text-parchment-faint" />
      </Link>

      <section>
        <h2 className="font-serif text-2xl">Diccionario visual</h2>
        <p className="mb-3 text-sm text-parchment-dim">Cada lámina tiene objetos numerados. Toca un número para ver y escuchar la palabra, y luego ponte a prueba en «Practicar».</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {SCENES.map((s) => (
            <Link key={s.id} href={`/biblioteca/ingles/${s.id}`} className="card group overflow-hidden transition hover:border-accent/50">
              <SceneThumb id={s.id} className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
              <div className="flex items-center gap-3 border-t border-line p-4">
                <span className="h-10 w-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl leading-tight">{s.title}</span>
                  <span className="block text-sm italic text-parchment-dim">{s.en}</span>
                  <span className="mt-0.5 block text-xs text-parchment-faint">{SCENE_ART[s.id].items.length} palabras · {s.desc}</span>
                </span>
                {scores[s.id] !== undefined && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-deep">
                    <Trophy size={12} /> {Math.round(scores[s.id] * 100)} %
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
