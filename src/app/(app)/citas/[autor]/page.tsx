import { ArrowLeft, Lightbulb, MapPin, Quote as QuoteIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUTORES, getAutor } from "@/lib/data/autores";
import { quotesBy } from "@/lib/data/quotes";
import { Portrait } from "../Portrait";

export function generateStaticParams() {
  return AUTORES.map((a) => ({ autor: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ autor: string }> }) {
  const a = getAutor((await params).autor);
  return { title: a ? `${a.name} · Lumen` : "Autor · Lumen" };
}

export default async function AutorPage({ params }: { params: Promise<{ autor: string }> }) {
  const a = getAutor((await params).autor);
  if (!a) notFound();
  const quotes = quotesBy(a.id);
  const i = AUTORES.findIndex((x) => x.id === a.id);
  const next = AUTORES[(i + 1) % AUTORES.length];

  return (
    <article className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-3 text-sm">
        <Link href="/inicio" className="inline-flex items-center gap-1.5 text-parchment-dim hover:text-accent-deep">
          <ArrowLeft size={16} /> Volver
        </Link>
        <Link href="/citas" className="text-parchment-dim hover:text-accent-deep">
          Todas las personas
        </Link>
      </div>

      <header className="card relative overflow-hidden" style={{ background: "linear-gradient(115deg, rgb(var(--quote-a)) 0%, rgb(var(--quote-b)) 60%, rgb(var(--quote-c)) 100%)" }}>
        <div className="flex items-stretch">
          <div className="flex-1 p-5 md:p-7">
            <p className="eyebrow">{a.field}</p>
            <h1 className="mt-1 font-serif text-3xl leading-tight md:text-4xl">{a.name}</h1>
            <p className="mt-2 text-sm text-parchment-dim">{a.dates}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-parchment-dim">
              <MapPin size={14} /> {a.origin}
            </p>
          </div>
          <Portrait
            id={a.id}
            name={a.name}
            className="w-[38%] max-w-[13rem] mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,black_35%)] dark:mix-blend-normal"
          />
        </div>
      </header>

      <section className="card p-5 md:p-6">
        <h2 className="font-serif text-xl">Su vida, en breve</h2>
        <div className="mt-3 space-y-3 text-[1.02rem] leading-relaxed text-parchment/90">
          {a.bio.map((p, k) => (
            <p key={k}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-serif text-xl">
          <Sparkles size={18} className="text-accent-deep" /> Lo que aportó
        </h2>
        <ol className="space-y-2">
          {a.contributions.map((c, k) => (
            <li key={k} className="card flex gap-3 p-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">{k + 1}</span>
              <span className="pt-0.5">{c}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-accent/30 bg-accent-soft p-5">
        <h2 className="flex items-center gap-2 font-semibold text-accent-deep">
          <Lightbulb size={18} /> ¿Y esto qué tiene que ver contigo?
        </h2>
        <p className="mt-2 leading-relaxed">{a.forYou}</p>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-serif text-xl">
          <QuoteIcon size={18} className="text-accent-deep" /> {quotes.length === 1 ? "Su cita en Lumen" : `Sus ${quotes.length} citas en Lumen`}
        </h2>
        <div className="space-y-3">
          {quotes.map((q) => (
            <figure key={q.text} className="card p-5">
              <blockquote className="font-serif text-lg italic leading-snug">
                <span className="text-accent">“</span>
                {q.text}
                <span className="text-accent">”</span>
              </blockquote>
              <figcaption className="mt-2 text-xs text-parchment-dim">{q.source}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Link href={`/citas/${next.id}`} className="card group flex items-center gap-3 p-3 transition hover:border-accent/50">
        <Portrait id={next.id} name={next.name} className="h-12 w-12 rounded-lg" />
        <span className="flex-1 text-sm">
          <span className="block text-parchment-dim">Siguiente persona</span>
          <span className="font-serif text-base">{next.name}</span>
        </span>
      </Link>
    </article>
  );
}
