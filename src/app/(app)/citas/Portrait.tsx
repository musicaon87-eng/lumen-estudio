"use client";
/* eslint-disable @next/next/no-img-element */
import clsx from "clsx";
import { useState } from "react";

/** Retrato en blanco y negro desde /public/autores (respeta la ruta base de la exportación). Si falta la foto, muestra las iniciales. */
export function Portrait({ id, name, className }: { id: string; name: string; className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    const initials = name
      .split(" ")
      .filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    return (
      <span aria-label={`Retrato de ${name}`} className={clsx("grid place-items-center bg-surface-2 font-serif text-xl text-parchment-dim", className)}>
        {initials}
      </span>
    );
  }
  return (
    <img
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/autores/${id}.jpg`}
      alt={`Retrato de ${name}`}
      onError={() => setOk(false)}
      className={clsx("object-cover object-top", className)}
      style={{ filter: "grayscale(1) contrast(1.05)" }}
    />
  );
}
