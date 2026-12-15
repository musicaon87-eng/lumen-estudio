"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubjectIcon } from "@/components/SubjectIcon";
import { Button } from "@/components/ui";
import { useHydrated } from "@/components/useHydrated";
import { SUBJECTS } from "@/lib/data/subjects";
import { useApp } from "@/lib/store";
import type { SubjectId } from "@/lib/types";

export default function SeleccionMaterias() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useApp((s) => s.user);
  const saved = useApp((s) => s.subjects);
  const setSubjects = useApp((s) => s.setSubjects);
  const seedDemo = useApp((s) => s.seedDemo);
  const [selected, setSelected] = useState<SubjectId[]>([]);
  const editing = saved.length > 0;

  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace("/registro");
    setSelected(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const toggle = (id: SubjectId) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <main className="mx-auto max-w-lg px-6 pb-32 pt-10 md:max-w-2xl">
      <p className="eyebrow">{editing ? "Editar materias" : "Paso 3 de 3"}</p>
      <h1 className="mt-2 font-serif text-4xl">¿Qué estás cursando?</h1>
      <p className="mt-2 text-parchment-dim">Marca solo las materias de este semestre. Puedes cambiarlas cuando quieras.</p>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {SUBJECTS.map((s, i) => {
          const on = selected.includes(s.id);
          return (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggle(s.id)}
              aria-pressed={on}
              className={clsx(
                "relative flex items-center gap-4 rounded-xl2 border p-4 text-left transition",
                on ? "bg-surface-2/90" : "border-parchment/10 bg-surface/60 opacity-75 hover:opacity-100",
              )}
              style={{ borderColor: on ? s.accent : undefined, boxShadow: on ? `0 0 0 1px color-mix(in srgb, ${s.accent} 40%, transparent), 0 10px 30px -12px color-mix(in srgb, ${s.accent} 53%, transparent)` : undefined }}
            >
              <SubjectIcon subject={s} />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg leading-tight">{s.name}</p>
                <p className="text-sm text-parchment-dim">{s.tagline}</p>
                <p className="mt-0.5 text-xs text-parchment-faint">{s.topics.length} temas</p>
              </div>
              <span
                className={clsx("grid h-7 w-7 shrink-0 place-items-center rounded-full border transition", on ? "border-transparent text-ink" : "border-parchment/25")}
                style={{ background: on ? s.accent : undefined }}
              >
                {on && <Check size={16} strokeWidth={3} />}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-parchment/10 bg-ink/90 px-6 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-4 backdrop-blur-md">
        <div className="mx-auto max-w-lg md:max-w-2xl">
          <Button
            full
            disabled={!selected.length}
            onClick={() => {
              const ids = SUBJECTS.filter((s) => selected.includes(s.id)).map((s) => s.id);
              setSubjects(ids);
              if (!editing) seedDemo(ids); // datos de ejemplo realistas para explorar el dashboard
              router.push(editing ? "/materias" : "/inicio");
            }}
          >
            {selected.length ? `Activar ${selected.length} ${selected.length === 1 ? "materia" : "materias"}` : "Elige al menos una"}
          </Button>
        </div>
      </div>
    </main>
  );
}
