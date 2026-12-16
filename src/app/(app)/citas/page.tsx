import { ChevronRight, Quote as QuoteIcon } from "lucide-react";
import Link from "next/link";
import { AUTORES } from "@/lib/data/autores";
import { QUOTES } from "@/lib/data/quotes";
import { Portrait } from "./Portrait";

export const metadata = { title: "Citas y autores · Lumen" };

export default function CitasPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="eyebrow">Cita del día</p>
        <h1 className="font-serif text-3xl md:text-4xl">Las personas detrás de las citas</h1>
        <p className="mt-2 text-parchment-dim">
          {QUOTES.length} citas de {AUTORES.length} personas que aprendieron, fallaron y volvieron a intentar. Toca a alguien para conocer su historia.
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {AUTORES.map((a) => {
          const n = QUOTES.filter((q) => q.portrait === a.id).length;
          return (
            <li key={a.id} className="min-w-0">
              <Link href={`/citas/${a.id}`} className="card group flex items-center gap-4 p-3 pr-4 transition hover:border-accent/50">
                <Portrait id={a.id} name={a.name} className="h-16 w-16 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-lg leading-tight">{a.name}</span>
                  <span className="block truncate text-xs text-parchment-dim">
                    {a.field} · {a.dates}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-accent-deep">
                    <QuoteIcon size={12} /> {n} {n === 1 ? "cita" : "citas"}
                  </span>
                </span>
                <ChevronRight size={18} className="text-parchment-faint transition group-hover:translate-x-0.5 group-hover:text-accent-deep" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
