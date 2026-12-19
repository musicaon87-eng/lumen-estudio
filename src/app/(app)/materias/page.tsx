"use client";

import { Library, Settings2 } from "lucide-react";
import Link from "next/link";
import { MountainTrail } from "@/components/scene/MountainTrail";
import { SectionTitle } from "@/components/ui";
import { SUBJECTS } from "@/lib/data/subjects";
import { useApp } from "@/lib/store";

export default function Materias() {
  const active = useApp((s) => s.subjects);
  const subjects = SUBJECTS.filter((s) => active.includes(s.id));
  const inactive = SUBJECTS.filter((s) => !active.includes(s.id));

  return (
    <div>
      <SectionTitle
        eyebrow="Este semestre"
        title="Mis materias"
        action={
          <span className="flex items-center gap-4">
            <Link href="/biblioteca" className="inline-flex items-center gap-1.5 text-sm text-accent-deep">
              <Library size={16} /> Biblioteca
            </Link>
            <Link href="/materias/seleccion" className="inline-flex items-center gap-1.5 text-sm text-accent-deep">
              <Settings2 size={16} /> Editar
            </Link>
          </span>
        }
      />
      <MountainTrail subjects={subjects} />

      {inactive.length > 0 && (
        <p className="mt-8 text-sm text-parchment-faint">
          No activas: {inactive.map((s) => s.name).join(", ")}.{" "}
          <Link href="/materias/seleccion" className="text-accent-deep underline-offset-2 hover:underline">
            Activar
          </Link>
        </p>
      )}
    </div>
  );
}
