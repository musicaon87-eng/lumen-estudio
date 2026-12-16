"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { quoteOfTheDay, type Quote } from "@/lib/data/quotes";

/**
 * Cita del día: tarjeta pastel (salvia → lavanda) con el retrato del autor en blanco y negro
 * a un lado, fundiéndose con el fondo; la cita en serif itálica y el nombre bien visible.
 */
export function DailyQuote({ compact }: { compact?: boolean }) {
  const [q, setQ] = useState<Quote | null>(null);
  const [imgOk, setImgOk] = useState(true);
  useEffect(() => setQ(quoteOfTheDay()), []);

  if (!q) return <div className={compact ? "h-36" : "h-48 md:h-56"} />;

  const initials = q.author
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <Link href={`/citas/${q.portrait}`} aria-label={`Conoce la vida de ${q.author}`} className="group block rounded-[1.5rem] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30">
    <motion.figure
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={clsx("relative isolate overflow-hidden rounded-[1.5rem] border border-line shadow-soft transition group-hover:shadow-glow group-active:scale-[0.99]", compact ? "min-h-[9.5rem]" : "min-h-[12.5rem] md:min-h-[14rem]")}
      style={{ background: "linear-gradient(115deg, rgb(var(--quote-a)) 0%, rgb(var(--quote-b)) 55%, rgb(var(--quote-c)) 100%)" }}
    >
      {/* retrato */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-[40%] md:w-[30%]">
        {imgOk ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/autores/${q.portrait}.jpg`}
            alt=""
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover object-top mix-blend-multiply dark:opacity-90 dark:mix-blend-normal"
            style={{
              filter: "grayscale(1) contrast(1.05) brightness(1.04)",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, black 65%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, black 65%)",
            }}
          />
        ) : (
          <div className="grid h-full place-items-center">
            <span className="grid h-20 w-20 place-items-center rounded-full border border-accent/40 bg-surface/60 font-serif text-2xl text-accent-deep">{initials}</span>
          </div>
        )}
      </div>

      <div className={clsx("relative flex h-full max-w-[64%] flex-col justify-center md:max-w-[66%]", compact ? "p-5" : "p-6 md:p-8")}>
        <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-surface/70 px-3 py-1 text-[0.72rem] font-medium text-accent-deep">Cita del día</p>
        <blockquote className={clsx("font-serif italic leading-snug text-parchment", compact ? "text-[1.05rem]" : "text-[1.15rem] md:text-[1.6rem]")}>
          <span aria-hidden className="mr-1 font-serif text-accent">“</span>
          {q.text}
          <span aria-hidden className="ml-0.5 font-serif text-accent">”</span>
        </blockquote>
        <figcaption className="mt-4">
          <span className="flex items-center gap-3">
            <span className="h-px w-7 bg-terra" />
            <span className="font-serif text-base font-semibold text-parchment md:text-lg">{q.author}</span>
          </span>
          <span className="mt-0.5 block pl-10 text-xs text-parchment-dim">{q.role}</span>
          <span className="mt-2 inline-flex items-center gap-1 pl-10 text-xs font-medium text-accent-deep transition group-hover:gap-1.5">
            Conoce su historia <ChevronRight size={14} />
          </span>
        </figcaption>
      </div>
    </motion.figure>
    </Link>
  );
}
