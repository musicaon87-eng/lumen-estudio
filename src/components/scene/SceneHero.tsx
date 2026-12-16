"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { ChevronRight, CloudRain, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SceneBackdrop } from "./SceneBackdrop";
import { quoteOfTheDay, type Quote } from "@/lib/data/quotes";
import { SCENES, SCENE_ORDER, treeStage } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName } from "@/lib/types";

const ICONS: Record<SceneName, typeof Sun> = { amanecer: Sunrise, mediodia: Sun, atardecer: Sunset, noche: Moon };

/** Selector compacto de escena + lluvia (va sobre la imagen). */
export function ScenePicker({ className }: { className?: string }) {
  const scene = useApp((s) => s.scene);
  const rain = useApp((s) => s.rain);
  const setScene = useApp((s) => s.setScene);
  const setRain = useApp((s) => s.setRain);
  return (
    <div className={clsx("flex items-center gap-1 rounded-full border border-line/60 bg-surface/60 p-1 shadow-soft backdrop-blur-md", className)} role="group" aria-label="Escena">
      {SCENE_ORDER.map((id) => {
        const Icon = ICONS[id];
        const on = scene === id;
        return (
          <button
            key={id}
            onClick={() => setScene(id)}
            aria-pressed={on}
            aria-label={SCENES[id].label}
            title={SCENES[id].label}
            className={clsx("grid h-8 w-8 place-items-center rounded-full transition", on ? "bg-accent text-on-accent" : "text-parchment-dim hover:text-parchment")}
          >
            <Icon size={16} />
          </button>
        );
      })}
      <span className="mx-0.5 h-5 w-px bg-line" />
      <button
        onClick={() => setRain(!rain)}
        aria-pressed={rain}
        aria-label="Lluvia"
        title="Lluvia"
        className={clsx("grid h-8 w-8 place-items-center rounded-full transition", rain ? "bg-sky text-on-accent" : "text-parchment-dim hover:text-parchment")}
      >
        <CloudRain size={16} />
      </button>
    </div>
  );
}

/**
 * Portada del inicio: la escena elegida (amanecer, mediodía, atardecer o noche, con lluvia opcional)
 * detrás de la cita del día. El retrato del autor queda encima con transparencia, así el paisaje se sigue viendo,
 * y todo se difumina despacio hacia el fondo de la página.
 */
export function SceneHero() {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const rain = useApp((s) => s.rain) ?? false;
  const pomodoros = useApp((s) => Object.values(s.garden).reduce((a, b) => a + b, 0));
  const stage = treeStage(pomodoros);
  const night = SCENES[scene].dark;

  const [q, setQ] = useState<Quote | null>(null);
  const [imgOk, setImgOk] = useState(true);
  useEffect(() => setQ(quoteOfTheDay()), []);

  return (
    <section className="relative -mx-5 -mt-6 h-[33rem] overflow-hidden md:mx-0 md:-mt-4 md:h-[31rem] md:rounded-t-[2rem]">
      {/* escena, difuminada hacia abajo */}
      <div className="absolute inset-x-0 top-0 h-[25rem] md:h-full" style={{ maskImage: "linear-gradient(to bottom, #000 0%, #000 52%, rgba(0,0,0,0.55) 76%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 52%, rgba(0,0,0,0.55) 76%, transparent 100%)" }}>
        <SceneBackdrop scene={scene} stage={stage} rain={rain} className="h-full w-full" />
      </div>

      {/* retrato del autor: encima, pero dejando ver el paisaje */}
      {q && (
        <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-[14rem] w-[44%] md:h-[78%] md:w-[30%]">
          {imgOk ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/autores/${q.portrait}.jpg`}
              alt=""
              onError={() => setImgOk(false)}
              className="h-full w-full object-cover object-top"
              style={{
                filter: "grayscale(1) contrast(1.08)",
                mixBlendMode: night ? "screen" : "multiply",
                opacity: night ? 0.55 : 0.75,
                maskImage: "radial-gradient(ellipse 85% 80% at 35% 30%, #000 30%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse 85% 80% at 35% 30%, #000 30%, transparent 75%)",
              }}
            />
          ) : null}
        </div>
      )}

      <ScenePicker className="absolute right-3 top-3 z-10 md:right-5 md:top-5" />

      {/* cita del día */}
      <div className="relative flex h-full items-end px-4 pb-6 md:items-center md:px-8 md:pb-16 md:pl-[22%]">
        {q ? (
          <Link href={`/citas/${q.portrait}`} aria-label={`Conoce la vida de ${q.author}`} className="group block w-full max-w-xl rounded-[1.5rem] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 md:max-w-[30rem]">
            <motion.figure
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[1.5rem] border border-line/50 bg-surface/60 p-5 shadow-soft backdrop-blur-md transition group-hover:bg-surface/70 md:p-6"
            >
              <p className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft/80 px-3 py-1 text-[0.72rem] font-medium text-accent-deep">Cita del día</p>
              <blockquote className="font-serif text-[1.12rem] italic leading-snug text-parchment md:text-[1.4rem]">
                <span aria-hidden className="mr-1 text-accent">“</span>
                {q.text}
                <span aria-hidden className="ml-0.5 text-accent">”</span>
              </blockquote>
              <figcaption className="mt-3">
                <span className="flex items-center gap-3">
                  <span className="h-px w-7 bg-terra" />
                  <span className="font-serif text-base font-semibold text-parchment md:text-lg">{q.author}</span>
                </span>
                <span className="mt-0.5 block pl-10 text-xs text-parchment-dim">{q.role}</span>
                <span className="mt-2 inline-flex items-center gap-1 pl-10 text-xs font-medium text-accent-deep transition group-hover:gap-1.5">
                  Conoce su historia <ChevronRight size={14} />
                </span>
              </figcaption>
            </motion.figure>
          </Link>
        ) : (
          <div className="h-48" />
        )}
      </div>
    </section>
  );
}
