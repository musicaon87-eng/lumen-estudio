"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui";
import { LumenMark } from "@/components/AppShell";
import { RemiBubble, RemiCharacter } from "@/components/remi/RemiCharacter";
import { SceneSky } from "@/components/scene/SceneHero";
import { useApp } from "@/lib/store";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function Registro() {
  const router = useRouter();
  const register = useApp((s) => s.register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Escribe tu nombre.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Ese correo no parece válido.");
    if (password.length < 8) return setError("La contraseña debe tener al menos 8 caracteres.");
    register({ name: name.trim(), email: email.trim(), provider: "email" });
    router.push("/cuestionario");
  };

  const google = () => {
    // MVP: simulación de OAuth. En producción: NextAuth/Auth.js con GoogleProvider.
    register({ name: name.trim() || "Estudiante", email: email.trim() || "estudiante@gmail.com", provider: "google" });
    router.push("/cuestionario");
  };

  return (
    <main className="scene-page mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-10 pt-8">
      {/* el mismo cielo de fondo que el resto de la app */}
      <SceneSky />
      <Link href="/" className="mb-8 inline-flex w-fit items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> Volver
      </Link>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <LumenMark />
        <div className="mt-6 flex items-end gap-3">
          <div className="min-w-0 flex-1">
            <p className="eyebrow">Paso 1 de 3</p>
            <h1 className="mt-2 font-serif text-4xl">Crea tu cuenta</h1>
            <p className="mt-2 text-parchment-dim">Después, un test de 11 preguntas para conocer cómo aprendes.</p>
          </div>
          {/* Remi al lado del título, saludando */}
          <div className="relative -mb-2 shrink-0">
            <RemiBubble side="bottom" className="absolute -top-14 right-0 w-max !px-3 !py-1.5 text-sm">¡Hola! Soy Remi</RemiBubble>
            <RemiCharacter mood="wave" pose="bounce" size={92} />
          </div>
        </div>

        <Button variant="secondary" full className="mt-8 !bg-surface !text-parchment border !border-line hover:!bg-surface-2" onClick={google} type="button">
          <GoogleIcon /> Continuar con Google
        </Button>

        <div className="my-6 flex items-center gap-3 text-xs text-parchment-faint">
          <span className="h-px flex-1 bg-parchment/15" /> o con tu correo <span className="h-px flex-1 bg-parchment/15" />
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          <label className="block">
            <span className="mb-1.5 block text-sm text-parchment-dim">Nombre</span>
            <input className="input" autoComplete="name" placeholder="Ada Lovelace" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-parchment-dim">Correo</span>
            <input className="input" type="email" autoComplete="email" inputMode="email" placeholder="tu@universidad.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-parchment-dim">Contraseña</span>
            <div className="relative">
              <input
                className="input pr-12"
                type={show ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-parchment-faint" aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          {error && <p className="rounded-lg bg-terra/30 px-3 py-2 text-sm">{error}</p>}
          <Button type="submit" full className="!mt-6">
            Crear cuenta
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-parchment-faint">Demo: los datos se guardan solo en este dispositivo.</p>
      </motion.div>
    </main>
  );
}
