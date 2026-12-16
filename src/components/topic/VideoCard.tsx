"use client";

import clsx from "clsx";
import { ChevronDown, ExternalLink, Eye, Play, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { VideoRef } from "@/lib/types";
import { youtubeSearchUrl, type DemoVideo } from "@/lib/data/videos";

/**
 * Tarjeta de video con su resumen. Abre una BÚSQUEDA de YouTube con el canal y el tema
 * (desde la app no se puede garantizar que un video concreto siga publicado).
 */
/** `thumb`: miniatura dibujada con el propio tema (por ejemplo, su laboratorio en un momento de la animación). */
export function VideoCard({ video, accent, thumb }: { video: VideoRef | DemoVideo; accent: string; thumb?: ReactNode }) {
  const v = video as DemoVideo;
  const [open, setOpen] = useState(false);
  const hasSummary = Boolean(v.about);
  return (
    <div className="rounded-xl border border-line bg-ink/40 p-2.5 transition hover:border-accent/40">
      <a href={youtubeSearchUrl(video.query)} target="_blank" rel="noreferrer" className="group flex gap-3">
        <div
          className="relative grid aspect-video w-32 shrink-0 place-items-center overflow-hidden rounded-lg"
          style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${accent} 67%, transparent), rgb(var(--ink-2)) 75%)` }}
        >
          {thumb && (
            <span className="absolute inset-0 bg-ink transition duration-500 group-hover:scale-105" aria-hidden>
              {thumb}
              <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
            </span>
          )}
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#2C2A28] shadow-md transition group-hover:scale-110">
            <Play size={16} fill="currentColor" />
          </span>
          <span className="absolute bottom-1 right-1 z-[1] rounded bg-white/85 px-1 text-[0.65rem] text-[#2C2A28]">{video.duration}</span>
          {v.kind && <span className="absolute left-1 top-1 z-[1] rounded bg-black/55 px-1.5 py-0.5 text-[0.6rem] font-semibold text-white">{v.kind}</span>}
        </div>
        <div className="min-w-0 py-0.5">
          <p className="line-clamp-2 text-sm font-medium leading-snug">{video.title}</p>
          <p className="mt-0.5 text-xs text-parchment-faint">{video.channel}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-[0.7rem] font-medium text-accent-deep">
            <Search size={11} /> Buscar en YouTube <ExternalLink size={10} />
          </p>
        </div>
      </a>
      {hasSummary && (
        <>
          <button
            type="button"
            onClick={() => setOpen((x) => !x)}
            aria-expanded={open}
            className="mt-2 flex w-full items-center justify-between rounded-lg px-1 py-1 text-left text-xs font-semibold text-parchment-dim hover:text-parchment"
          >
            Resumen del video
            <ChevronDown size={14} className={clsx("transition", open && "rotate-180")} />
          </button>
          {open && (
            <div className="space-y-1.5 px-1 pb-1 text-[0.82rem] leading-snug">
              <p>
                <span className="font-semibold">De qué trata: </span>
                <span className="text-parchment-dim">{v.about}</span>
              </p>
              <p className="flex gap-1.5">
                <Eye size={14} className="mt-0.5 shrink-0 text-accent-deep" />
                <span>
                  <span className="font-semibold">Qué vas a ver: </span>
                  <span className="text-parchment-dim">{v.see}</span>
                </span>
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
