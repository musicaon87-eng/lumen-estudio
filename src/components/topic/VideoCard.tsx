import { Play } from "lucide-react";
import type { VideoRef } from "@/lib/types";

/** Tarjeta de video sugerido. En el MVP abre una búsqueda de YouTube con el tema (datos mock). */
export function VideoCard({ video, accent }: { video: VideoRef; accent: string }) {
  return (
    <a
      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`}
      target="_blank"
      rel="noreferrer"
      className="group flex gap-3 rounded-xl border border-line bg-ink/40 p-2.5 transition hover:border-accent/40"
    >
      <div
        className="relative grid aspect-video w-32 shrink-0 place-items-center overflow-hidden rounded-lg"
        style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${accent} 67%, transparent), rgb(var(--ink-2)) 75%)` }}
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-parchment transition group-hover:scale-110">
          <Play size={16} fill="currentColor" />
        </span>
        <span className="absolute bottom-1 right-1 rounded bg-white/85 px-1 text-[0.65rem]">{video.duration}</span>
      </div>
      <div className="min-w-0 py-1">
        <p className="line-clamp-2 text-sm font-medium leading-snug">{video.title}</p>
        <p className="mt-1 text-xs text-parchment-faint">{video.channel}</p>
      </div>
    </a>
  );
}
