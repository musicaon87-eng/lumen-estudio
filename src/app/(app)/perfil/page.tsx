"use client";

import { secondaryStyle, strongIntelligences } from "@/lib/studyMethod";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Camera, Check, Pencil, Settings, Sprout, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ANIMALS, AnimalArtStyled, AnimalBadge, UserAvatar, animalBg, resizeImage } from "@/components/profile/Avatar";
import { AVATAR_STYLES, setAvatarStyle, useAvatarStyle } from "@/components/profile/avatarStyles";
import { VarkChart } from "@/components/profile/VarkChart";
import { Button, ProgressBar, SectionTitle } from "@/components/ui";
import { GARDNER_INFO, VARK_INFO } from "@/lib/data/quiz";
import { getSubject } from "@/lib/data/subjects";
import { computeStreak } from "@/lib/dates";
import { pct, subjectProgress } from "@/lib/progress";
import { useApp } from "@/lib/store";

export default function Perfil() {
  const s = useApp();
  const user = s.user!;
  const profile = s.profile!;
  const info = VARK_INFO[profile.dominant];
  const totalMinutes = Object.values(s.studyLog).reduce((a, b) => a + b, 0);
  const plants = Object.values(s.garden).reduce((a, b) => a + b, 0);
  const fileRef = useRef<HTMLInputElement>(null);
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(user.name);
  const [error, setError] = useState<string | null>(null);
  const avatarStyle = useAvatarStyle();
  const previewId = s.avatar.kind === "animal" ? s.avatar.id : "zorro";

  const onFile = async (f?: File) => {
    if (!f) return;
    setError(null);
    if (!f.type.startsWith("image/")) return setError("Elige un archivo de imagen (JPG, PNG, WebP…).");
    try {
      s.setAvatar({ kind: "photo", src: await resizeImage(f) });
    } catch {
      setError("No pudimos leer esa imagen. Prueba con otra.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Cabecera */}
      <section className="card flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
        <motion.div key={s.avatar.kind === "photo" ? "photo" : s.avatar.id} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200, damping: 16 }}>
          <UserAvatar avatar={s.avatar} size={104} ring />
        </motion.div>
        <div className="min-w-0 flex-1">
          {editingName ? (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) s.setUserName(name.trim());
                setEditingName(false);
              }}
            >
              <input className="input !py-2" value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={40} aria-label="Tu nombre" />
              <Button type="submit" className="!px-3 !py-2" aria-label="Guardar nombre">
                <Check size={18} />
              </Button>
            </form>
          ) : (
            <h1 className="flex items-center justify-center gap-2 font-serif text-3xl sm:justify-start">
              {user.name}
              <button onClick={() => setEditingName(true)} className="rounded-full p-1.5 text-parchment-faint hover:bg-parchment/10 hover:text-parchment" aria-label="Editar nombre">
                <Pencil size={16} />
              </button>
            </h1>
          )}
          <p className="text-sm text-parchment-dim">{user.email}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-deep">Estilo {info.name}</p>
        </div>
        <Link href="/ajustes" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-parchment-dim hover:text-accent-deep">
          <Settings size={16} /> Ajustes
        </Link>
      </section>

      {/* Elegir avatar */}
      <section>
        <SectionTitle title="Tu foto de perfil" />
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
          <button
            onClick={() => fileRef.current?.click()}
            className={clsx(
              "flex aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border-2 border-dashed text-xs transition",
              s.avatar.kind === "photo" ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim hover:border-accent hover:text-accent-deep",
            )}
          >
            {s.avatar.kind === "photo" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.avatar.src} alt="" className="h-full w-full object-cover" />
            ) : (
              <>
                <Camera size={22} />
                Subir foto
              </>
            )}
          </button>
          {ANIMALS.map((a) => {
            const on = s.avatar.kind === "animal" && s.avatar.id === a.id;
            return (
              <button
                key={a.id}
                onClick={() => s.setAvatar({ kind: "animal", id: a.id })}
                aria-pressed={on}
                className={clsx("group flex flex-col items-center gap-1 rounded-2xl border-2 p-1.5 transition", on ? "border-accent" : "border-transparent hover:border-line")}
              >
                <span className="grid aspect-square w-full place-items-center rounded-xl transition group-hover:scale-105" style={{ background: animalBg(a.id, avatarStyle) }}>
                  <svg viewBox="0 0 100 100" className="h-[88%] w-[88%]">
                    <AnimalArtStyled id={a.id} />
                  </svg>
                </span>
                <span className={clsx("text-xs", on ? "font-semibold text-accent-deep" : "text-parchment-dim")}>{a.name}</span>
              </button>
            );
          })}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <p className="text-parchment-faint">Sube una foto o imagen (se recorta en cuadrado) o elige un personaje.</p>
          {s.avatar.kind === "photo" && (
            <button onClick={() => s.setAvatar({ kind: "animal", id: "zorro" })} className="inline-flex items-center gap-1 text-terra-deep">
              <Trash2 size={14} /> Quitar foto
            </button>
          )}
        </div>
        {error && <p className="mt-2 rounded-lg bg-terra-soft px-3 py-2 text-sm text-terra-deep">{error}</p>}

        <div className="mt-6" id="estilo-personaje">
          <p className="mb-2 font-medium">Estilo del personaje</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {AVATAR_STYLES.map((st) => {
              const on = avatarStyle === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setAvatarStyle(st.id)}
                  aria-pressed={on}
                  className={clsx("flex flex-col items-center gap-2 rounded-2xl border-2 p-3 text-center transition", on ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/50")}
                >
                  <span className="flex -space-x-2">
                    <AnimalBadge id={previewId} style={st.id} size={46} className="ring-2 ring-surface" />
                    <AnimalBadge id={previewId === "gato" ? "perro" : "gato"} style={st.id} size={46} className="ring-2 ring-surface" />
                  </span>
                  <span className={clsx("text-sm", on ? "font-semibold text-accent-deep" : "font-medium")}>{st.name}</span>
                  <span className="text-xs leading-snug text-parchment-dim">{st.hint}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-parchment-faint">Se guarda en este navegador y cambia todos tus personajes.</p>
        </div>
      </section>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Días de racha", value: computeStreak(s.studyLog) },
          { label: "Minutos", value: totalMinutes },
          { label: "Repasos Flash", value: s.flashSessions },
          { label: "Plantas", value: plants, icon: true },
        ].map((x) => (
          <div key={x.label} className="card p-4 text-center">
            <p className="flex items-center justify-center gap-1 font-serif text-2xl">
              {x.icon && <Sprout size={18} className="text-accent-deep" />}
              {x.value}
            </p>
            <p className="text-xs text-parchment-dim">{x.label}</p>
          </div>
        ))}
      </div>

      {/* Estilo */}
      <section className="card p-5">
        <SectionTitle
          eyebrow="Estilo de aprendizaje"
          title={`${info.name}${secondaryStyle(profile) ? ` + ${VARK_INFO[secondaryStyle(profile)!].name}` : ""}`}
          action={
            <Link href="/ajustes#estilo" className="text-sm text-accent-deep">
              Ajustar
            </Link>
          }
        />
        <div className="grid items-center gap-4 md:grid-cols-2">
          <VarkChart vark={profile.vark} size={220} />
          <div className="space-y-3">
            {strongIntelligences(profile).map((g) => (
              <div key={g}>
                <p className="text-sm font-semibold">{GARDNER_INFO[g].name}</p>
                <ProgressBar value={Math.max(0.2, profile.gardner[g] / Math.max(1, ...Object.values(profile.gardner)))} className="mt-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionTitle title="Progreso por materia" action={<Link href="/materias/seleccion" className="text-sm text-accent-deep">Editar</Link>} />
        <div className="space-y-3">
          {s.subjects.map((id) => {
            const sub = getSubject(id)!;
            const p = subjectProgress(sub, s.topics);
            return (
              <div key={id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{sub.name}</span>
                  <span className="font-mono text-parchment-dim">{pct(p)}</span>
                </div>
                <ProgressBar value={p} color={sub.accent} />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
