/* eslint-disable @next/next/no-img-element */
import clsx from "clsx";

/** Retrato en blanco y negro desde /public/autores (respeta la ruta base de la exportación). */
export function Portrait({ id, name, className }: { id: string; name: string; className?: string }) {
  return (
    <img
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/autores/${id}.jpg`}
      alt={`Retrato de ${name}`}
      className={clsx("object-cover object-top", className)}
      style={{ filter: "grayscale(1) contrast(1.05)" }}
    />
  );
}
