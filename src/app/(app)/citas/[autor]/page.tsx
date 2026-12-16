import { ArrowLeft, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUTORES, getAutor } from "@/lib/data/autores";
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
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 font-semibold text-accent-deep">Nació</dt>
                <dd>
                  {a.born}
                  <span className="mt-0.5 flex items-center gap-1 text-parchment-dim">
                    <MapPin size={13} /> {a.origin}
                  </span>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 font-semibold text-accent-deep">Murió</dt>
                <dd>
                  {a.died}
                  <span className="mt-0.5 flex items-center gap-1 text-parchment-dim">
                    <MapPin size={13} /> {a.diedPlace}
                  </span>
                </dd>
              </div>
            </dl>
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

    </article>
  );
}
