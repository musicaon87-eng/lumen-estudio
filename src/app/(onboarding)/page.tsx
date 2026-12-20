"use client";

import { motion } from "framer-motion";
import { Brain, Eye, NotebookPen, PenTool, Zap } from "lucide-react";
import { RemiWelcome } from "@/components/scene/RemiWelcome";
import { SceneSky } from "@/components/scene/SceneHero";
import { LinkButton } from "@/components/ui";
import { useHydrated } from "@/components/useHydrated";
import { useApp } from "@/lib/store";

const FEATURES = [
  { icon: Brain, title: "Aprende a tu manera", text: "Un test corto detecta tu estilo de aprendizaje y adapta cada tema." },
  { icon: Eye, title: "Entiende, no memorices", text: "De dónde sale cada fórmula, por qué funciona y para qué sirve." },
  { icon: PenTool, title: "Dibuja conmigo", text: "Dibujo Técnico paso a paso, trazo a trazo, con medidas." },
  { icon: Zap, title: "Repasos Flash", text: "Calentamiento mental con repetición espaciada." },
  { icon: NotebookPen, title: "Tu cuaderno", text: "Post-its, notas de examen y un diario de estudio." },
];

export default function Welcome() {
  const hydrated = useHydrated();
  const user = useApp((s) => s.user);
  const ready = hydrated && user;

  return (
    <main className="scene-page mx-auto flex min-h-dvh max-w-lg flex-col px-6 pb-10 pt-8 md:max-w-2xl md:pt-16">
      {/* el mismo cielo de fondo que las demás páginas, que sigue por debajo de la portada */}
      <SceneSky />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        {/* portada de lado a lado: el título «Lumen» va dentro de la imagen */}
        <h1 className="sr-only">Lumen</h1>
        <div className="relative left-1/2 -mt-8 mb-6 w-screen -translate-x-1/2 md:-mt-16" style={{ maskImage: "linear-gradient(to bottom, #000 80%, rgba(0,0,0,0.6) 92%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 80%, rgba(0,0,0,0.6) 92%, transparent)" }}>
          <RemiWelcome className="block h-auto w-full" />
        </div>
        <p className="text-sm text-accent-deep">Para estudiantes de ingeniería</p>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-parchment-dim">
          Un rincón tranquilo para estudiar, con Remi a la sombra del árbol. Cálculo, física, circuitos y dibujo técnico explicados con calma, a tu ritmo.
        </p>
      </motion.div>

      <motion.ul
        className="mt-10 grid gap-3 md:grid-cols-2"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
      >
        {FEATURES.map((f) => (
          <motion.li
            key={f.title}
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="card flex gap-4 p-4"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-deep">
              <f.icon size={20} />
            </span>
            <div>
              <p className="font-semibold">{f.title}</p>
              <p className="mt-0.5 text-sm text-parchment-dim">{f.text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>

      <div className="mt-auto space-y-3 pt-10">
        {ready ? (
          <LinkButton href="/inicio" full>
            Continuar como {user.name.split(" ")[0]}
          </LinkButton>
        ) : (
          <LinkButton href="/registro" full>
            Comenzar gratis
          </LinkButton>
        )}
        <p className="text-center text-xs text-parchment-faint">Tarda 2 minutos: registro + test de estilo de aprendizaje.</p>
      </div>
    </main>
  );
}
