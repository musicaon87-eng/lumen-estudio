"use client";

import clsx from "clsx";
import { BookOpen, CalendarDays, Home, Library, NotebookPen, Presentation, Settings, Timer, X } from "lucide-react";
import { ReminderToaster } from "./ExamReminders";
import { SceneSky } from "@/components/scene/SceneHero";
import { PageSky } from "./scene/PageSky";
import { RemiTour } from "./remi/RemiTour";
import { UserAvatar } from "./profile/Avatar";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useApp } from "@/lib/store";
import { useHydrated } from "./useHydrated";

const NAV = [
  { href: "/inicio", label: "Inicio", icon: Home },
  { href: "/materias", label: "Materias", icon: BookOpen },
  { href: "/cuaderno", label: "Cuaderno", icon: NotebookPen },
  { href: "/estudio", label: "Estudiar", icon: Timer },
  { href: "/examenes", label: "Exámenes", icon: CalendarDays },
];
const DESKTOP_NAV = [...NAV.slice(0, 3), { href: "/biblioteca", label: "Biblioteca", icon: Library }, ...NAV.slice(3), { href: "/exposicion", label: "Exposición", icon: Presentation }, { href: "/ajustes", label: "Ajustes", icon: Settings }];

export function LumenMark() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent/20">
        <span className="h-2.5 w-2.5 rounded-full bg-accent-deep shadow-[0_0_14px_4px_rgb(var(--accent) / 0.55)]" />
      </span>
      <span className="font-serif text-xl tracking-wide">Lumen</span>
    </span>
  );
}

/** Layout de la app autenticada: protege rutas y muestra navegación (inferior en móvil, superior en escritorio). */
export function AppShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const user = useApp((s) => s.user);
  const profile = useApp((s) => s.profile);
  const subjects = useApp((s) => s.subjects);
  const focusMode = useApp((s) => s.focusMode);
  const avatar = useApp((s) => s.avatar);
  const setFocusMode = useApp((s) => s.setFocusMode);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace("/registro");
    else if (!profile) router.replace("/cuestionario");
    else if (!subjects.length && pathname !== "/materias/seleccion") router.replace("/materias/seleccion");
  }, [hydrated, user, profile, subjects.length, pathname, router]);

  useEffect(() => {
    if (!focusMode) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFocusMode(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusMode, setFocusMode]);

  if (!hydrated || !user || !profile) {
    return <div className="grid min-h-dvh place-items-center text-parchment-faint">Cargando…</div>;
  }

  return (
    <div className={clsx("relative min-h-dvh md:pb-10", focusMode ? "pb-10 pt-10" : "pb-28")}>
      {/* La escena, translúcida y solo arriba (el inicio tiene la suya; ajustes y perfil quedan limpios) */}
      {!["/inicio", "/ajustes", "/perfil"].some((p) => pathname.startsWith(p)) && pathname !== "/materias" && <PageSky />}
      {/* el cielo (nubes y estrellas según la escena) sigue detrás de todas las páginas */}
      {pathname !== "/materias" && <SceneSky soft={!pathname.startsWith("/inicio")} />}
      {focusMode && (
        <button
          onClick={() => setFocusMode(false)}
          className="fixed right-4 top-4 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2 text-sm text-parchment-dim shadow-soft backdrop-blur hover:text-parchment"
        >
          <X size={15} /> Salir del modo enfoque
        </button>
      )}
      <header className={clsx("sticky top-0 z-30 hidden border-b border-line bg-ink/80 backdrop-blur-md", !focusMode && "md:block")}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Link href="/inicio" className="font-serif text-xl">
            <LumenMark />
          </Link>
          <nav className="flex items-center gap-1">
            {DESKTOP_NAV.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  data-tour={`nav${n.href}`}
                  className={clsx(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition",
                    active ? "bg-parchment/10 text-parchment" : "text-parchment-dim hover:text-parchment",
                  )}
                >
                  <n.icon size={16} /> {n.label}
                </Link>
              );
            })}
            <Link href="/perfil" aria-label="Perfil" data-tour="perfil" className="ml-2 rounded-full">
              <UserAvatar avatar={avatar} size={34} ring={pathname.startsWith("/perfil")} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-[1] mx-auto w-full max-w-5xl px-5 pt-6 md:px-6 md:pt-10">{children}</main>
      <ReminderToaster />
      {/* la primera vez en Inicio, Remi presenta la app */}
      {pathname.startsWith("/inicio") && !focusMode && <RemiTour />}

      <nav className={clsx("fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden", focusMode && "!hidden")}>
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {NAV.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  data-tour={`nav${n.href}`}
                  className={clsx("flex flex-col items-center gap-1 py-2.5 text-[0.65rem] transition", active ? "text-accent-deep" : "text-parchment-faint")}
                >
                  <n.icon size={21} strokeWidth={active ? 2.2 : 1.6} />
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
