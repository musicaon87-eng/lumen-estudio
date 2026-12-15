"use client";

import clsx from "clsx";
import { CloudRain, Music, Volume1, Volume2, VolumeX, Waves } from "lucide-react";
import { useEffect, useState } from "react";
import { ambient } from "@/lib/ambient";
import { useApp } from "@/lib/store";
import type { AmbientKind } from "@/lib/types";

const OPTIONS: { kind: Exclude<AmbientKind, "off">; label: string; hint: string; icon: typeof Music }[] = [
  { kind: "musica", label: "Música suave", hint: "Acordes tranquilos", icon: Music },
  { kind: "lluvia", label: "Lluvia", hint: "Lluvia constante", icon: CloudRain },
  { kind: "ruido", label: "Ruido blanco", hint: "Tapa el ruido externo", icon: Waves },
];

/** Selector de ambiente sonoro para estudiar. El sonido sigue al cambiar de pantalla. */
export function AmbientPlayer({ compact }: { compact?: boolean }) {
  const amb = useApp((s) => s.ambient);
  const setAmbient = useApp((s) => s.setAmbient);
  const [playing, setPlaying] = useState<AmbientKind>("off");

  useEffect(() => setPlaying(ambient().kind), []);

  const toggle = (kind: Exclude<AmbientKind, "off">) => {
    if (playing === kind) {
      ambient().stop();
      setPlaying("off");
      setAmbient({ kind: "off" });
    } else {
      ambient().play(kind, amb.volume);
      setPlaying(kind);
      setAmbient({ kind });
    }
  };

  const VolIcon = amb.volume === 0 ? VolumeX : amb.volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className={clsx("card", compact ? "p-4" : "p-5")}>
      <div className="mb-3 flex items-baseline justify-between">
        <p className="font-serif text-lg">Ambiente sonoro</p>
        <p className="text-xs text-parchment-faint">{playing === "off" ? "En silencio" : "Sonando"}</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map((o) => {
          const on = playing === o.kind;
          return (
            <button
              key={o.kind}
              onClick={() => toggle(o.kind)}
              aria-pressed={on}
              className={clsx(
                "flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center text-sm transition",
                on ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim hover:border-accent/60",
              )}
            >
              <o.icon size={20} className={clsx(on && "animate-pulse")} />
              <span className="font-medium leading-tight">{o.label}</span>
              {!compact && <span className="text-[0.7rem] text-parchment-faint">{o.hint}</span>}
            </button>
          );
        })}
      </div>
      <label className="mt-4 flex items-center gap-3">
        <VolIcon size={18} className="shrink-0 text-parchment-dim" />
        <span className="sr-only">Volumen</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={amb.volume}
          onChange={(e) => {
            const v = Number(e.target.value);
            setAmbient({ volume: v });
            ambient().setVolume(v);
          }}
          className="w-full"
        />
      </label>
    </div>
  );
}
