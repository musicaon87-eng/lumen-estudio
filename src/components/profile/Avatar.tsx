"use client";

import clsx from "clsx";
import type { AnimalId, Avatar as AvatarT } from "@/lib/types";
import { StyledArt, styleBg, useAvatarStyle, type AvatarStyle } from "./avatarStyles";

export const ANIMALS: { id: AnimalId; name: string; bg: string }[] = [
  { id: "zorro", name: "Zorro", bg: "#F6E1D3" },
  { id: "buho", name: "Búho", bg: "#EFE4D6" },
  { id: "lechuza", name: "Lechuza", bg: "#F3E9F0" },
  { id: "gato", name: "Gato", bg: "#ECE8F3" },
  { id: "perro", name: "Perro", bg: "#F5EBD9" },
  { id: "pez", name: "Pez", bg: "#E1ECF2" },
];

const INK = "#3A3330";
const BLUSH = "#F2B5B0";

function Eyes({ y = 52, dx = 12, r = 4.2 }: { y?: number; dx?: number; r?: number }) {
  return (
    <>
      <circle cx={50 - dx} cy={y} r={r} fill={INK} />
      <circle cx={50 + dx} cy={y} r={r} fill={INK} />
      <circle cx={50 - dx + 1.4} cy={y - 1.6} r={r * 0.36} fill="#fff" />
      <circle cx={50 + dx + 1.4} cy={y - 1.6} r={r * 0.36} fill="#fff" />
    </>
  );
}

function Blush({ y = 62, dx = 21 }: { y?: number; dx?: number }) {
  return (
    <>
      <ellipse cx={50 - dx} cy={y} rx={5} ry={3} fill={BLUSH} opacity={0.8} />
      <ellipse cx={50 + dx} cy={y} rx={5} ry={3} fill={BLUSH} opacity={0.8} />
    </>
  );
}

/** Personajes originales, dibujados en SVG (viewBox 100×100). */
export function AnimalArt({ id }: { id: AnimalId }) {
  switch (id) {
    case "zorro":
      return (
        <g>
          <path d="M22 30 L30 8 L44 26 Z" fill="#E59C72" />
          <path d="M78 30 L70 8 L56 26 Z" fill="#E59C72" />
          <path d="M27 26 L31 14 L38 24 Z" fill="#FBE3D3" />
          <path d="M73 26 L69 14 L62 24 Z" fill="#FBE3D3" />
          <path d="M18 40 Q20 22 50 22 Q80 22 82 40 Q84 62 64 76 Q50 86 36 76 Q16 62 18 40 Z" fill="#EDA77D" />
          <path d="M22 50 Q34 56 50 74 Q66 56 78 50 Q78 70 62 80 Q50 88 38 80 Q22 70 22 50 Z" fill="#FFF4EC" />
          <Eyes y={50} dx={13} />
          <Blush y={60} dx={23} />
          <ellipse cx={50} cy={66} rx={4.5} ry={3.3} fill={INK} />
          <path d="M46 71 Q50 74 54 71" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
        </g>
      );
    case "buho":
      return (
        <g>
          <path d="M24 28 L28 10 L40 24 Z" fill="#8F7358" />
          <path d="M76 28 L72 10 L60 24 Z" fill="#8F7358" />
          <path d="M20 46 Q20 20 50 20 Q80 20 80 46 Q80 84 50 86 Q20 84 20 46 Z" fill="#A88B6E" />
          <path d="M34 68 Q50 60 66 68 Q64 82 50 84 Q36 82 34 68 Z" fill="#D9C4A8" />
          <path d="M40 72 l3 3 l3 -3 M48 74 l3 3 l3 -3 M56 72 l3 3 l3 -3" stroke="#A88B6E" strokeWidth={1.4} fill="none" />
          <circle cx={37} cy={46} r={12} fill="#F6EEDF" />
          <circle cx={63} cy={46} r={12} fill="#F6EEDF" />
          <circle cx={37} cy={46} r={7.5} fill="#F2CF73" />
          <circle cx={63} cy={46} r={7.5} fill="#F2CF73" />
          <circle cx={37} cy={46} r={4.4} fill={INK} />
          <circle cx={63} cy={46} r={4.4} fill={INK} />
          <circle cx={38.4} cy={44.4} r={1.5} fill="#fff" />
          <circle cx={64.4} cy={44.4} r={1.5} fill="#fff" />
          <path d="M46 55 L54 55 L50 63 Z" fill="#E3A35E" />
        </g>
      );
    case "lechuza":
      return (
        <g>
          <path d="M18 48 Q18 18 50 18 Q82 18 82 48 Q82 84 50 88 Q18 84 18 48 Z" fill="#D9B89A" />
          <path d="M50 30 Q40 20 30 26 Q20 34 24 50 Q28 68 50 80 Q72 68 76 50 Q80 34 70 26 Q60 20 50 30 Z" fill="#FFF7EE" />
          <Eyes y={50} dx={11} r={4.6} />
          <Blush y={60} dx={18} />
          <path d="M50 54 Q47 60 50 66 Q53 60 50 54 Z" fill="#E8A9A0" />
          <circle cx={28} cy={78} r={2} fill="#B9957A" />
          <circle cx={72} cy={78} r={2} fill="#B9957A" />
        </g>
      );
    case "gato":
      return (
        <g>
          <path d="M20 38 L24 12 L44 26 Z" fill="#A79DB6" />
          <path d="M80 38 L76 12 L56 26 Z" fill="#A79DB6" />
          <path d="M25 30 L27 18 L37 25 Z" fill="#F2C9CF" />
          <path d="M75 30 L73 18 L63 25 Z" fill="#F2C9CF" />
          <ellipse cx={50} cy={54} rx={32} ry={29} fill="#B9AFC8" />
          <path d="M44 26 Q50 30 56 26" stroke="#9A8FAB" strokeWidth={2} fill="none" />
          <Eyes y={52} dx={13} />
          <Blush y={62} dx={22} />
          <path d="M47 60 L53 60 L50 64 Z" fill="#E8A9A0" />
          <path d="M50 64 Q47 69 43 67 M50 64 Q53 69 57 67" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          <path d="M30 60 H18 M30 64 L19 68 M70 60 H82 M70 64 L81 68" stroke="#7E7392" strokeWidth={1.2} strokeLinecap="round" />
        </g>
      );
    case "perro":
      return (
        <g>
          <path d="M22 30 Q10 34 14 58 Q18 70 28 62 Q30 44 34 30 Z" fill="#A77F5C" />
          <path d="M78 30 Q90 34 86 58 Q82 70 72 62 Q70 44 66 30 Z" fill="#A77F5C" />
          <ellipse cx={50} cy={52} rx={29} ry={30} fill="#DDBF94" />
          <ellipse cx={50} cy={66} rx={15} ry={12} fill="#F6E9D6" />
          <ellipse cx={38} cy={44} rx={7} ry={6} fill="#C9A275" opacity={0.6} />
          <Eyes y={48} dx={11} />
          <Blush y={60} dx={20} />
          <ellipse cx={50} cy={60} rx={5} ry={3.6} fill={INK} />
          <path d="M50 64 V67 M45 67 Q50 71 55 67" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          <path d="M47 70 Q50 78 53 70 Z" fill="#EC9A9A" />
        </g>
      );
    case "pez":
      return (
        <g>
          <path d="M70 50 L90 34 Q86 50 90 66 Z" fill="#7FA6BE" />
          <ellipse cx={46} cy={50} rx={30} ry={24} fill="#9DC0D4" />
          <path d="M40 27 Q50 16 60 28" fill="#7FA6BE" />
          <path d="M42 70 Q48 80 56 72" fill="#7FA6BE" />
          <path d="M52 34 Q58 50 52 66" stroke="#86ADC4" strokeWidth={2} fill="none" />
          <path d="M60 36 Q66 50 60 64" stroke="#86ADC4" strokeWidth={2} fill="none" />
          <circle cx={32} cy={46} r={5} fill={INK} />
          <circle cx={33.6} cy={44.2} r={1.8} fill="#fff" />
          <ellipse cx={30} cy={57} rx={4.5} ry={2.6} fill={BLUSH} opacity={0.8} />
          <path d="M20 54 Q23 57 26 54" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          <circle cx={16} cy={30} r={3.5} fill="none" stroke="#9DC0D4" strokeWidth={1.4} />
          <circle cx={22} cy={20} r={2.2} fill="none" stroke="#9DC0D4" strokeWidth={1.2} />
        </g>
      );
  }
}

/** Avatar del estudiante: personaje o foto, en un círculo. */
export function UserAvatar({ avatar, size = 40, className, ring }: { avatar: AvatarT; size?: number; className?: string; ring?: boolean }) {
  const style = { width: size, height: size };
  if (avatar.kind === "photo") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={avatar.src} alt="Foto de perfil" style={style} className={clsx("shrink-0 rounded-full object-cover", ring && "ring-2 ring-accent ring-offset-2 ring-offset-ink", className)} />
    );
  }
  return <AnimalBadge id={avatar.id} size={size} className={clsx(ring && "ring-2 ring-accent ring-offset-2 ring-offset-ink", className)} />;
}

/** Personaje dibujado en el estilo elegido (o el indicado), dentro de un círculo. */
export function AnimalBadge({ id, size = 40, className, style }: { id: AnimalId; size?: number; className?: string; style?: AvatarStyle }) {
  const chosen = useAvatarStyle();
  const st = style ?? chosen;
  const a = ANIMALS.find((x) => x.id === id) ?? ANIMALS[0];
  const bg = st === "clasico" ? a.bg : styleBg(a.id, st);
  return (
    <span role="img" aria-label={a.name} style={{ width: size, height: size, background: bg }} className={clsx("inline-grid shrink-0 place-items-center overflow-hidden rounded-full", className)}>
      <svg viewBox="0 0 100 100" width={size * 0.92} height={size * 0.92}>
        {st === "clasico" ? <AnimalArt id={a.id} /> : <StyledArt id={a.id} style={st} />}
      </svg>
    </span>
  );
}

/** Dibujo del personaje (sin círculo) en el estilo elegido; para tarjetas de selección. */
export function AnimalArtStyled({ id, style }: { id: AnimalId; style?: AvatarStyle }) {
  const chosen = useAvatarStyle();
  const st = style ?? chosen;
  return st === "clasico" ? <AnimalArt id={id} /> : <StyledArt id={id} style={st} />;
}

export function animalBg(id: AnimalId, st: AvatarStyle): string {
  const a = ANIMALS.find((x) => x.id === id) ?? ANIMALS[0];
  return st === "clasico" ? a.bg : styleBg(a.id, st);
}

/** Reduce una imagen subida a 256×256 (recorte centrado) y la devuelve como data URL JPEG. */
export function resizeImage(file: File, size = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Imagen no válida"));
      img.onload = () => {
        const s = Math.min(img.width, img.height);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
