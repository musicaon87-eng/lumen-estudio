"use client";

import { SceneStill } from "@/components/scene/SceneStill";

import clsx from "clsx";
import { BellRing, Check, Ear, Eye, Hand, LogOut, NotebookText, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { playChime } from "@/components/Celebrate";
import { AmbientPlayer } from "@/components/study/AmbientPlayer";
import { Button, ProgressBar, Switch } from "@/components/ui";
import { Sheet } from "@/components/Sheet";
import { secondaryStyle, strongIntelligences, STRENGTH_METHOD, STYLE_METHOD } from "@/lib/studyMethod";
import { GARDNER_INFO, VARK_INFO } from "@/lib/data/quiz";
import { useApp } from "@/lib/store";
import { SCENES, SCENE_ORDER } from "@/lib/scene";
import type { Intelligence, VarkStyle } from "@/lib/types";

const VARK_ICONS: Record<VarkStyle, typeof Eye> = { V: Eye, A: Ear, R: NotebookText, K: Hand };
const REMINDER_DAYS = [14, 7, 3, 2, 1, 0];

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="card scroll-mt-24 p-5 md:p-6">
      <h2 className="font-serif text-2xl">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-parchment-dim">{subtitle}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function Row({ title, desc, children }: { title: string; desc?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium">{title}</p>
        {desc && <p className="text-sm text-parchment-dim">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export default function Ajustes() {
  const router = useRouter();
  const s = useApp();
  const profile = s.profile!;
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">("default");

  useEffect(() => {
    setPerm(typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  }, []);

  // ---- Estilo de estudio manual ----
  const [info, setInfo] = useState<{ kind: "style" | "strength"; key: string } | null>(null);
  const pressTimer = useRef<number>(0);
  const longDone = useRef(false);
  /** Toque corto: elige. Mantener presionado (medio segundo): explica qué cambia. */
  const hold = (onLong: () => void, onTap: () => void) => ({
    onPointerDown: () => {
      longDone.current = false;
      pressTimer.current = window.setTimeout(() => {
        longDone.current = true;
        onLong();
      }, 500);
    },
    onPointerUp: () => window.clearTimeout(pressTimer.current),
    onPointerLeave: () => window.clearTimeout(pressTimer.current),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    onClick: () => {
      if (!longDone.current) onTap();
    },
  });
  const setStyle = (dominant: VarkStyle, secondary?: VarkStyle) => {
    const vark: Record<VarkStyle, number> = { V: 1, A: 1, R: 1, K: 1 };
    vark[dominant] = 5;
    // elegido a mano en Ajustes: cuenta igual que el principal
    if (secondary && secondary !== dominant) vark[secondary] = 5;
    s.setProfile({ ...profile, vark, dominant, secondary: secondary !== dominant ? secondary : undefined });
  };
  const toggleStrength = (g: Intelligence) => {
    const has = strongIntelligences(profile).includes(g);
    const current = strongIntelligences(profile);
    let strengths = has ? current.filter((x) => x !== g) : [...current, g];
    if (strengths.length > 2) strengths = strengths.slice(-2);
    if (!strengths.length) return;
    const gardner = { ...profile.gardner };
    // todas las inteligencias (los perfiles viejos no traen «musical»)
    (Object.keys(GARDNER_INFO) as Intelligence[]).forEach((k) => (gardner[k] = strengths.includes(k) ? 6 - strengths.indexOf(k) : Math.min(gardner[k] ?? 0, 1)));
    s.setProfile({ ...profile, strengths, gardner });
  };

  const requestNotifications = async () => {
    if (typeof Notification === "undefined") return;
    const p = await Notification.requestPermission();
    setPerm(p);
    if (p === "granted") s.setReminders({ notify: true });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header>
        <p className="text-sm text-parchment-dim">Haz que Lumen se sienta tuyo</p>
        <h1 className="font-serif text-4xl">Ajustes</h1>
        <nav className="no-scrollbar mt-4 flex gap-2 overflow-x-auto text-sm">
          {[
            ["apariencia", "Apariencia"],
            ["estilo", "Estilo de estudio"],
            ["recordatorios", "Recordatorios"],
            ["sonido", "Sonido"],
            ["cuenta", "Cuenta"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line bg-surface px-3 py-1.5 text-parchment-dim hover:text-parchment">
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* ---------------- Apariencia ---------------- */}
      <Section id="apariencia" title="Apariencia" subtitle="Elige tu escena: cambia la imagen del inicio y la paleta de colores de toda la app al instante.">
        <div>
          <p className="mb-2 font-medium">Escena</p>
          <div className="grid grid-cols-2 gap-3">
            {SCENE_ORDER.map((id) => {
              const info = SCENES[id];
              const on = (s.scene ?? "mediodia") === id;
              return (
                <button
                  key={id}
                  onClick={() => s.setScene(id)}
                  aria-pressed={on}
                  className={clsx("overflow-hidden rounded-2xl border text-left transition", on ? "border-accent ring-2 ring-accent/40" : "border-line hover:border-accent/60")}
                >
                  <SceneStill scene={id} stage={2} className="block aspect-[2/1] w-full" />
                  <span className="flex items-center justify-between gap-2 bg-surface p-3">
                    <span>
                      <span className={clsx("block text-sm", on ? "font-semibold text-accent-deep" : "font-medium")}>{info.label}</span>
                      <span className="block text-xs text-parchment-dim">{info.hint}</span>
                    </span>
                    {on && <Check size={18} className="shrink-0 text-accent-deep" />}
                  </span>
                  <span className="flex h-1.5">
                    {info.swatches.map((c) => (
                      <span key={c} className="flex-1" style={{ background: c }} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-parchment-faint">La noche usa el modo oscuro. Ninguna escena usa blanco ni negro puro, para no cansar la vista.</p>
        </div>

        <Row title="Lluvia" desc="Agrega lluvia suave sobre tu escena, sin apagar sus colores.">
          <Switch checked={!!s.rain} onChange={s.setRain} label="Lluvia" />
        </Row>

        <Row title="Animaciones" desc="Viento, lluvia y la animación al entrar a cada página. Apágalas si te distraen o te marean.">
          <Switch checked={s.animations !== false} onChange={s.setAnimations} label="Animaciones" />
        </Row>

        <Row title="Recorrido con Remi" desc="Remi te vuelve a mostrar cada parte de la app, paso a paso.">
          <Button
            variant="secondary"
            className="!py-2"
            onClick={() => {
              s.setTourDone(false);
              router.push("/inicio");
            }}
          >
            Verlo de nuevo
          </Button>
        </Row>

        {/* vista previa */}
        <div className="rounded-2xl border border-line bg-ink p-4">
          <p className="text-xs text-parchment-faint">Vista previa</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Button className="!py-2">Comenzar</Button>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent-deep">Tema actual</span>
            <div className="min-w-[8rem] flex-1">
              <ProgressBar value={0.65} color="rgb(var(--accent))" />
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------- Estilo de estudio ---------------- */}
      <Section id="estilo" title="Estilo de estudio" subtitle="Viene de tu test y puedes cambiarlo cuando quieras: cambia el orden de cada tema y las herramientas de las clases (diálogo con voces, glosario, mapa de ideas, enséñaselo a un compañero…).">
        <div>
          <p className="mb-1 font-medium">Estilo principal</p>
          <p className="mb-2 text-xs text-parchment-faint">Mantén presionado un estilo o una fortaleza para ver cómo serían tus clases.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(VARK_INFO) as VarkStyle[]).map((k) => {
              const Icon = VARK_ICONS[k];
              const on = profile.dominant === k;
              return (
                <button
                  key={k}
                  {...hold(() => setInfo({ kind: "style", key: k }), () => setStyle(k, profile.secondary))}
                  aria-pressed={on}
                  className={clsx("flex select-none items-start gap-3 rounded-2xl border p-3 text-left transition [-webkit-touch-callout:none]", on ? "border-accent bg-accent-soft" : "border-line hover:border-accent/60")}
                >
                  <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", on ? "bg-accent text-on-accent" : "bg-parchment/10 text-parchment-dim")}>
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block font-medium">{VARK_INFO[k].name}</span>
                    <span className="text-xs text-parchment-dim">{VARK_INFO[k].short}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-2 font-medium">Estilo secundario</p>
          <div className="flex flex-wrap gap-2">
            {[undefined, ...(Object.keys(VARK_INFO) as VarkStyle[]).filter((k) => k !== profile.dominant)].map((k) => {
              const on = (secondaryStyle(profile) ?? undefined) === k;
              return (
                <button
                  key={k ?? "none"}
                  onClick={() => setStyle(profile.dominant, k)}
                  className={clsx("rounded-full border px-3 py-1.5 text-sm transition", on ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}
                >
                  {k ? VARK_INFO[k].name : "Ninguno"}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-1 font-medium">Fortalezas (hasta 2)</p>
          <p className="mb-2 text-sm text-parchment-dim">Basadas en las inteligencias múltiples de Gardner.</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(GARDNER_INFO) as Intelligence[]).map((g) => {
              const on = strongIntelligences(profile).includes(g);
              return (
                <button
                  key={g}
                  {...hold(() => setInfo({ kind: "strength", key: g }), () => toggleStrength(g))}
                  className={clsx("inline-flex select-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition [-webkit-touch-callout:none]", on ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}
                >
                  {on && <Check size={14} />} {GARDNER_INFO[g].name}
                </button>
              );
            })}
          </div>
        </div>
        <Sheet open={!!info} onClose={() => setInfo(null)} title={info ? `Así serían tus clases · ${info.kind === "style" ? STYLE_METHOD[info.key as VarkStyle].title : STRENGTH_METHOD[info.key as Intelligence].title}` : ""}>
          {info && (
            <div className="space-y-4">
              <ul className="space-y-2">
                {(info.kind === "style" ? STYLE_METHOD[info.key as VarkStyle] : STRENGTH_METHOD[info.key as Intelligence]).clases.map((c) => (
                  <li key={c} className="flex gap-2 rounded-xl bg-surface-2 p-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent-deep" /> {c}
                  </li>
                ))}
              </ul>
              <Button
                full
                onClick={() => {
                  if (info.kind === "style") setStyle(info.key as VarkStyle, profile.secondary === info.key ? undefined : profile.secondary);
                  else if (!profile.strengths.includes(info.key as Intelligence)) toggleStrength(info.key as Intelligence);
                  setInfo(null);
                }}
              >
                {info.kind === "style" ? (profile.dominant === info.key ? "Es tu estilo actual" : "Usar este estilo") : profile.strengths.includes(info.key as Intelligence) ? "Ya es una de tus fortalezas" : "Agregar como fortaleza"}
              </Button>
            </div>
          )}
        </Sheet>
        <Row title="Explicación profunda por defecto" desc="Se abre sola en los temas difíciles.">
          <Switch checked={s.deepByDefault} onChange={s.setDeepByDefault} label="Explicación profunda por defecto" />
        </Row>
        <Link href="/cuestionario" className="inline-flex text-sm font-medium text-accent-deep">
          ¿Prefieres que lo detectemos de nuevo? Repetir el test →
        </Link>
      </Section>

      {/* ---------------- Recordatorios ---------------- */}
      <Section id="recordatorios" title="Recordatorios de exámenes" subtitle="Te avisamos antes de cada examen que agregues en Exámenes.">
        <Row title="Recordatorios" desc="Aviso en el inicio y al abrir la app.">
          <Switch checked={s.reminders.enabled} onChange={(v) => s.setReminders({ enabled: v })} label="Activar recordatorios" />
        </Row>
        <div className={clsx(!s.reminders.enabled && "pointer-events-none opacity-40")}>
          <p className="mb-2 font-medium">¿Cuándo avisarte?</p>
          <div className="flex flex-wrap gap-2">
            {REMINDER_DAYS.map((d) => {
              const on = s.reminders.days.includes(d);
              return (
                <button
                  key={d}
                  onClick={() => s.setReminders({ days: on ? s.reminders.days.filter((x) => x !== d) : [...s.reminders.days, d].sort((a, b) => b - a) })}
                  className={clsx("rounded-full border px-3 py-1.5 text-sm transition", on ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}
                >
                  {d === 0 ? "El mismo día" : d === 1 ? "1 día antes" : `${d} días antes`}
                </button>
              );
            })}
          </div>
        </div>
        <div className={clsx("rounded-2xl border border-line bg-ink p-4", !s.reminders.enabled && "opacity-40")}>
          <div className="flex items-start gap-3">
            <BellRing size={18} className="mt-0.5 shrink-0 text-accent-deep" />
            <div className="flex-1 text-sm">
              <p className="font-medium">Notificaciones del sistema</p>
              <p className="text-parchment-dim">
                {perm === "unsupported"
                  ? "Tu navegador no admite notificaciones."
                  : perm === "granted"
                    ? "Permitidas. Recibirás el aviso como notificación del dispositivo."
                    : perm === "denied"
                      ? "Bloqueadas en tu navegador. Puedes permitirlas desde la configuración del sitio."
                      : "Activa el permiso para recibir el aviso como notificación."}
              </p>
              <p className="mt-1 text-xs text-parchment-faint">Por ahora los avisos se muestran cuando abres Lumen (no hay servidor que los envíe con la app cerrada).</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {perm === "default" && (
                  <Button className="!py-2 text-sm" onClick={requestNotifications} disabled={!s.reminders.enabled}>
                    Permitir notificaciones
                  </Button>
                )}
                {perm === "granted" && (
                  <>
                    <span className="inline-flex items-center gap-2 text-sm">
                      <Switch checked={s.reminders.notify} onChange={(v) => s.setReminders({ notify: v })} label="Usar notificaciones del sistema" />
                      Usar notificaciones
                    </span>
                    <Button
                      variant="secondary"
                      className="!py-2 text-sm"
                      onClick={() => {
                        try {
                          new Notification("Lumen · Así se verá tu recordatorio", { body: "Parcial de Cálculo es en 3 días. Revisa tu plan de estudio." });
                        } catch {
                          /* sin soporte */
                        }
                      }}
                    >
                      Probar
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------- Sonido ---------------- */}
      <Section id="sonido" title="Sonido" subtitle="Música suave, lluvia o ruido blanco para concentrarte. Sigue sonando mientras navegas.">
        <AmbientPlayer />
        <Row title="Sonidos de logro" desc="Un sonido suave al acertar o terminar algo.">
          <Switch
            checked={s.soundsOn}
            onChange={(v) => {
              s.setSoundsOn(v);
              if (v) setTimeout(() => playChime("success"), 50);
            }}
            label="Sonidos de logro"
          />
        </Row>
      </Section>

      {/* ---------------- Cuenta ---------------- */}
      <Section id="cuenta" title="Cuenta">
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            variant="secondary"
            onClick={() => {
              if (window.confirm("¿Borrar todo el progreso y volver a empezar?")) {
                s.reset();
                router.replace("/");
              }
            }}
          >
            <RotateCcw size={16} /> Reiniciar demo
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              router.replace("/");
              s.reset();
            }}
          >
            <LogOut size={16} /> Cerrar sesión
          </Button>
        </div>
      </Section>
    </div>
  );
}
