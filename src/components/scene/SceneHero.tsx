"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, CloudRain, Moon, Sprout, Sun, Sunrise, Sunset, TreeDeciduous } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SceneCrossfade } from "./SceneCrossfade";
import { SkyDetails } from "./SkyDetails";
import { quoteOfTheDay, type Quote } from "@/lib/data/quotes";
import { SCENES, SCENE_ORDER, sceneSrc, treeStage } from "@/lib/scene";
import { useApp } from "@/lib/store";
import type { SceneName } from "@/lib/types";

const ICONS: Record<SceneName, typeof Sun> = { amanecer: Sunrise, mediodia: Sun, atardecer: Sunset, noche: Moon };

/**
 * Cielo de la escena extendido detrás de toda la página de inicio, translúcido y difuminado:
 * el paisaje «continúa» bajo las tarjetas sin quitar legibilidad.
 */
export function SceneSky({ soft = false }: { soft?: boolean }) {
  const scene = useApp((s) => s.scene) ?? "mediodia";
  const rain = useApp((s) => s.rain) ?? false;
  const sw = SCENES[scene].swatches;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div key={scene} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {!soft && <img src={sceneSrc(scene, 0)} alt="" className="absolute inset-x-0 top-0 h-[85vh] w-full scale-110 object-cover object-top opacity-60" style={{ filter: "blur(28px) saturate(1.15)", maskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.6) 45%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.6) 45%, transparent 100%)" }} />}
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${sw[0]}${soft ? "3a" : "55"} 0%, ${sw[1]}40 35%, ${sw[2]}26 70%, ${sw[1]}1a 100%)` }} />
          {/* el cielo sigue hacia abajo: nubes y, de noche, estrellas */}
          <SkyDetails scene={scene} rain={rain} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const STAGE_TEXT = [
  { title: "La colina espera", text: "Tu primer pomodoro planta el árbol del mirador." },
  { title: "Tu árbol está creciendo", text: "Cada pomodoro le da ramas y hojas nuevas." },
  { title: "Tu árbol, completo", text: "Copa llena, columpio y faroles: lo construiste estudiando." },
];

/** Tarjeta «Tu árbol»: cuánto falta para la siguiente etapa del árbol de la escena. */
export function TreeCard() {
  const pomodoros = useApp((s) => Object.values(s.garden).reduce((a, b) => a + b, 0));
  const stage = treeStage(pomodoros);
  const goal = stage === 0 ? 1 : 40;
  const pct = stage === 2 ? 1 : Math.min(1, pomodoros / goal);
  const t = STAGE_TEXT[stage];
  return (
    <Link href="/estudio" data-tour="tree" className="card flex items-center gap-4 p-4 transition hover:border-accent/40">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-deep">
        {stage === 0 ? <Sprout size={26} /> : stage === 1 ? <Sprout size={30} /> : <TreeDeciduous size={30} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="font-serif text-lg leading-tight">{t.title}</span>
          <span className="shrink-0 text-xs text-parchment-dim">{pomodoros} {pomodoros === 1 ? "pomodoro" : "pomodoros"}</span>
        </span>
        <span className="mt-0.5 block text-xs text-parchment-dim">{t.text}{stage < 2 && ` Faltan ${goal - pomodoros} para la siguiente etapa.`}</span>
        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-parchment/10">
          <span className="block h-full rounded-full bg-terra" style={{ width: `${Math.round(pct * 100)}%` }} />
        </span>
      </span>
    </Link>
  );
}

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
  // Ráfaga de viento al entrar (dura menos de 3 s).
  const [gust, setGust] = useState(true);
  useEffect(() => {
    setQ(quoteOfTheDay());
    const t = window.setTimeout(() => setGust(false), 3000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section data-tour="hero" className="relative -mx-5 -mt-6 overflow-hidden md:mx-0 md:-mt-4 md:h-[31rem] md:rounded-t-[2rem]">
      {/* escena, difuminada hacia abajo */}
      <div className="absolute inset-x-0 top-0 h-[25rem] md:h-full" style={{ maskImage: "linear-gradient(to bottom, #000 0%, #000 74%, rgba(0,0,0,0.75) 89%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 74%, rgba(0,0,0,0.75) 89%, transparent 100%)" }}>
        <SceneCrossfade scene={scene} stage={stage} rain={rain} gust={gust} className="h-full w-full" />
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
      {/* en el celular la cita va debajo del paisaje (así se ven el árbol y Remi); en pantallas grandes, encima */}
      <div className="relative flex items-end px-4 pb-6 pt-[22.5rem] md:h-full md:items-center md:pt-0 md:px-8 md:pb-16 md:pl-[22%]">
        {q ? (
          <Link href={`/citas/${q.portrait}`} aria-label={`Conoce la vida de ${q.author}`} className="group block w-full max-w-xl rounded-[1.5rem] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 md:max-w-[30rem]">
            <motion.figure
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="scene-ink rounded-[1.5rem] border border-white/10 bg-surface/[0.12] p-5 backdrop-blur-[3px] transition group-hover:bg-surface/[0.2] md:p-6"
            >
              <p className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-surface/40 px-3 py-1 text-[0.72rem] font-medium text-accent-deep backdrop-blur-sm">Cita del día</p>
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
