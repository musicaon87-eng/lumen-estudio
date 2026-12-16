"use client";

import { useEffect, useState } from "react";
import type { AnimalId } from "@/lib/types";

/**
 * Tres estilos alternativos (más tiernos, igual de minimalistas) para los personajes.
 * Todos se dibujan en SVG con viewBox 100×100.
 *  - redondo: cabeza grande y redonda, ojos brillantes y bajos, mejillas rosadas («kawaii»).
 *  - nube: cuerpecito de mochi pastel con rasgos diminutos.
 *  - trazo: sticker de línea con un solo color de acento.
 */
export type AvatarStyle = "clasico" | "redondo" | "nube" | "trazo";

export const AVATAR_STYLES: { id: AvatarStyle; name: string; hint: string }[] = [
  { id: "clasico", name: "Clásico", hint: "El de siempre" },
  { id: "redondo", name: "Redondito", hint: "Cabeza grande y ojos brillantes" },
  { id: "nube", name: "Nube", hint: "Mochi pastel, rasgos diminutos" },
  { id: "trazo", name: "Trazo", hint: "Sticker de línea y un color" },
];

const KEY = "lumen-avatar-estilo";
const EVT = "lumen-avatar-estilo";

function readStyle(): AvatarStyle {
  try {
    const v = localStorage.getItem(KEY);
    if (v && AVATAR_STYLES.some((s) => s.id === v)) return v as AvatarStyle;
  } catch {}
  return "clasico";
}

export function setAvatarStyle(s: AvatarStyle) {
  try {
    localStorage.setItem(KEY, s);
  } catch {}
  window.dispatchEvent(new Event(EVT));
}

/** Estilo elegido (se guarda en este navegador y se sincroniza entre componentes). */
export function useAvatarStyle(): AvatarStyle {
  const [s, setS] = useState<AvatarStyle>("clasico");
  useEffect(() => {
    const sync = () => setS(readStyle());
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return s;
}

const INK = "#2F2A28";
const PINK = "#FF9EA6";

/* ---------------------------------------------------------------- Redondito */

const RBG: Record<AnimalId, string> = {
  zorro: "#FCE6D6",
  buho: "#F1E6D8",
  lechuza: "#F6EAF1",
  gato: "#ECE8F6",
  perro: "#F8EEDC",
  pez: "#DDEEF7",
};

function REyes({ y = 58, dx = 13, rx = 4.6, ry = 5.6 }: { y?: number; dx?: number; rx?: number; ry?: number }) {
  return (
    <>
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={50 + s * dx} cy={y} rx={rx} ry={ry} fill={INK} />
          <circle cx={50 + s * dx + 1.6} cy={y - 2.1} r={1.9} fill="#fff" />
          <circle cx={50 + s * dx - 1.4} cy={y + 2} r={0.9} fill="#fff" />
        </g>
      ))}
    </>
  );
}
function RBlush({ y = 67, dx = 23 }: { y?: number; dx?: number }) {
  return (
    <>
      <ellipse cx={50 - dx} cy={y} rx={6} ry={3.6} fill={PINK} opacity={0.55} />
      <ellipse cx={50 + dx} cy={y} rx={6} ry={3.6} fill={PINK} opacity={0.55} />
    </>
  );
}
function Omega({ y = 68, w = 4.5 }: { y?: number; w?: number }) {
  return <path d={`M${50 - w * 1.1} ${y} Q${50 - w / 2} ${y + 3.2} 50 ${y} Q${50 + w / 2} ${y + 3.2} ${50 + w * 1.1} ${y}`} stroke={INK} strokeWidth={1.7} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
}

function RedondoArt({ id }: { id: AnimalId }) {
  switch (id) {
    case "zorro":
      return (
        <g>
          <path d="M17 44 Q14 16 24 13 Q32 12 42 32 Z" fill="#EE9A62" />
          <path d="M83 44 Q86 16 76 13 Q68 12 58 32 Z" fill="#EE9A62" />
          <path d="M23 34 Q22 21 26 19 Q31 19 36 30 Z" fill="#FFE1CC" />
          <path d="M77 34 Q78 21 74 19 Q69 19 64 30 Z" fill="#FFE1CC" />
          <ellipse cx={50} cy={58} rx={35} ry={30} fill="#F3A774" />
          <path d="M18 60 Q34 56 50 72 Q66 56 82 60 Q80 86 50 88 Q20 86 18 60 Z" fill="#FFF6EE" />
          <REyes y={57} />
          <RBlush y={68} dx={24} />
          <ellipse cx={50} cy={67} rx={3.4} ry={2.5} fill={INK} />
          <Omega y={71} w={3.6} />
        </g>
      );
    case "buho":
      return (
        <g>
          <path d="M20 36 Q18 18 30 16 Q34 24 38 30 Z" fill="#94735A" />
          <path d="M80 36 Q82 18 70 16 Q66 24 62 30 Z" fill="#94735A" />
          <ellipse cx={50} cy={58} rx={34} ry={31} fill="#B48F70" />
          <ellipse cx={50} cy={80} rx={18} ry={9} fill="#E3CDB1" />
          <circle cx={36} cy={55} r={12.5} fill="#FBF3E6" />
          <circle cx={64} cy={55} r={12.5} fill="#FBF3E6" />
          <REyes y={55} dx={14} rx={5} ry={6} />
          <ellipse cx={21} cy={69} rx={5} ry={3} fill={PINK} opacity={0.5} />
          <ellipse cx={79} cy={69} rx={5} ry={3} fill={PINK} opacity={0.5} />
          <path d="M46.5 64 Q50 62 53.5 64 Q50 71 46.5 64 Z" fill="#F0A55A" />
        </g>
      );
    case "lechuza":
      return (
        <g>
          <ellipse cx={50} cy={58} rx={35} ry={31} fill="#DDBA98" />
          <path d="M50 38 Q40 26 28 32 Q18 40 22 56 Q27 74 50 84 Q73 74 78 56 Q82 40 72 32 Q60 26 50 38 Z" fill="#FFF8F0" />
          <REyes y={58} dx={12} rx={4.4} ry={5.4} />
          <RBlush y={68} dx={19} />
          <path d="M48 64 Q50 63 52 64 Q51 70 50 70.5 Q49 70 48 64 Z" fill="#EBA79F" />
          <circle cx={30} cy={84} r={1.8} fill="#BE9B7E" />
          <circle cx={70} cy={84} r={1.8} fill="#BE9B7E" />
        </g>
      );
    case "gato":
      return (
        <g>
          <path d="M17 46 Q14 14 24 12 Q32 14 44 32 Z" fill="#AFA4C6" />
          <path d="M83 46 Q86 14 76 12 Q68 14 56 32 Z" fill="#AFA4C6" />
          <path d="M23 36 Q22 21 26 19 Q31 20 37 31 Z" fill="#F8CBD3" />
          <path d="M77 36 Q78 21 74 19 Q69 20 63 31 Z" fill="#F8CBD3" />
          <ellipse cx={50} cy={58} rx={35} ry={30} fill="#BFB5D4" />
          <path d="M45 31 Q50 35 55 31 M47 36 Q50 39 53 36" stroke="#A398BC" strokeWidth={2} fill="none" strokeLinecap="round" />
          <REyes y={57} />
          <RBlush y={67} />
          <path d="M47.5 64 Q50 62.5 52.5 64 Q50 67 47.5 64 Z" fill="#E99BA6" />
          <Omega y={67.5} w={3.6} />
          <path d="M22 63 H11 M23 68 L13 71 M78 63 H89 M77 68 L87 71" stroke="#8E83A6" strokeWidth={1.3} strokeLinecap="round" />
        </g>
      );
    case "perro":
      return (
        <g>
          <ellipse cx={50} cy={58} rx={33} ry={30} fill="#E6C79C" />
          <path d="M22 34 Q8 36 10 58 Q12 72 22 70 Q28 52 32 36 Z" fill="#A9805C" />
          <path d="M78 34 Q92 36 90 58 Q88 72 78 70 Q72 52 68 36 Z" fill="#A9805C" />
          <ellipse cx={63} cy={52} rx={8} ry={7} fill="#D3AE80" opacity={0.7} />
          <REyes y={55} dx={12} />
          <ellipse cx={50} cy={71} rx={13} ry={10} fill="#FBF1E2" />
          <ellipse cx={50} cy={66.5} rx={4.6} ry={3.4} fill={INK} />
          <path d="M50 69.5 V72 M45.5 72 Q50 75.5 54.5 72" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
          <path d="M47.5 74 Q50 80 52.5 74 Z" fill="#F29C9C" />
          <RBlush y={66} dx={25} />
        </g>
      );
    case "pez":
      return (
        <g>
          <path d="M74 56 Q86 40 93 42 Q88 56 93 70 Q86 72 74 56 Z" fill="#76A9CB" />
          <path d="M42 30 Q52 18 62 32 Z" fill="#76A9CB" />
          <ellipse cx={46} cy={57} rx={32} ry={27} fill="#95C3E0" />
          <path d="M56 40 Q62 57 56 74" stroke="#83B5D6" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <path d="M40 72 Q46 82 54 76 Z" fill="#76A9CB" />
          <ellipse cx={33} cy={52} rx={5.4} ry={6.4} fill={INK} />
          <circle cx={35} cy={49.6} r={2.1} fill="#fff" />
          <circle cx={31.6} cy={54.4} r={1} fill="#fff" />
          <ellipse cx={30} cy={64} rx={5} ry={3} fill={PINK} opacity={0.55} />
          <path d="M18 60 Q20.5 63 23 60" stroke={INK} strokeWidth={1.7} fill="none" strokeLinecap="round" />
          <circle cx={14} cy={34} r={3.4} fill="none" stroke="#95C3E0" strokeWidth={1.5} />
          <circle cx={21} cy={23} r={2.1} fill="none" stroke="#95C3E0" strokeWidth={1.3} />
        </g>
      );
  }
}

/* ---------------------------------------------------------------- Nube */

const NBG: Record<AnimalId, string> = {
  zorro: "#FFF0E6",
  buho: "#F6EFE6",
  lechuza: "#FBF2F5",
  gato: "#F3F0FA",
  perro: "#FDF5E8",
  pez: "#EAF4FA",
};

const BLOB = "M16 64 Q16 32 50 32 Q84 32 84 64 Q84 86 50 86 Q16 86 16 64 Z";

function NFace({ y = 62, dx = 9, c = INK }: { y?: number; dx?: number; c?: string }) {
  return (
    <>
      <circle cx={50 - dx} cy={y} r={2.7} fill={c} />
      <circle cx={50 + dx} cy={y} r={2.7} fill={c} />
      <circle cx={50 - dx - 7} cy={y + 5} r={4.2} fill={PINK} opacity={0.5} />
      <circle cx={50 + dx + 7} cy={y + 5} r={4.2} fill={PINK} opacity={0.5} />
      <path d={`M47.6 ${y + 4} Q50 ${y + 6.4} 52.4 ${y + 4}`} stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </>
  );
}

function NubeArt({ id }: { id: AnimalId }) {
  switch (id) {
    case "zorro":
      return (
        <g>
          <path d="M24 42 Q24 22 32 20 Q38 24 42 36 Z" fill="#F4B48C" />
          <path d="M76 42 Q76 22 68 20 Q62 24 58 36 Z" fill="#F4B48C" />
          <path d={BLOB} fill="#F7C29E" />
          <ellipse cx={50} cy={78} rx={16} ry={8} fill="#FFF3EA" />
          <NFace />
        </g>
      );
    case "buho":
      return (
        <g>
          <path d="M25 40 Q24 26 31 24 Q35 30 38 36 Z" fill="#B99A7C" />
          <path d="M75 40 Q76 26 69 24 Q65 30 62 36 Z" fill="#B99A7C" />
          <path d={BLOB} fill="#CDB194" />
          <circle cx={40} cy={58} r={8.5} fill="#FBF4EA" />
          <circle cx={60} cy={58} r={8.5} fill="#FBF4EA" />
          <circle cx={40} cy={58.5} r={2.7} fill={INK} />
          <circle cx={60} cy={58.5} r={2.7} fill={INK} />
          <path d="M48 66 L52 66 L50 69.5 Z" fill="#EFA968" />
          <circle cx={29} cy={70} r={4} fill={PINK} opacity={0.45} />
          <circle cx={71} cy={70} r={4} fill={PINK} opacity={0.45} />
        </g>
      );
    case "lechuza":
      return (
        <g>
          <path d={BLOB} fill="#E5CDB6" />
          <path d="M50 46 Q42 38 33 43 Q26 49 30 60 Q35 72 50 80 Q65 72 70 60 Q74 49 67 43 Q58 38 50 46 Z" fill="#FFF9F3" />
          <NFace y={60} dx={8} />
        </g>
      );
    case "gato":
      return (
        <g>
          <path d="M22 46 Q20 24 28 20 Q36 26 42 36 Z" fill="#C8BEDD" />
          <path d="M78 46 Q80 24 72 20 Q64 26 58 36 Z" fill="#C8BEDD" />
          <path d={BLOB} fill="#D3CBE6" />
          <path d="M44.5 37 Q50 40 55.5 37" stroke="#BCB2D3" strokeWidth={2} fill="none" strokeLinecap="round" />
          <NFace />
          <path d="M22 68 H14 M78 68 H86" stroke="#AFA4C6" strokeWidth={1.3} strokeLinecap="round" />
        </g>
      );
    case "perro":
      return (
        <g>
          <path d={BLOB} fill="#EED6B3" />
          <path d="M22 40 Q12 44 14 60 Q16 68 24 64 Q26 52 30 42 Z" fill="#C8A47D" />
          <path d="M78 40 Q88 44 86 60 Q84 68 76 64 Q74 52 70 42 Z" fill="#C8A47D" />
          <circle cx={41} cy={60} r={2.7} fill={INK} />
          <circle cx={59} cy={60} r={2.7} fill={INK} />
          <ellipse cx={50} cy={68} rx={3.4} ry={2.4} fill={INK} />
          <path d="M47.5 71.5 Q50 74 52.5 71.5" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
          <circle cx={32} cy={66} r={4.2} fill={PINK} opacity={0.5} />
          <circle cx={68} cy={66} r={4.2} fill={PINK} opacity={0.5} />
        </g>
      );
    case "pez":
      return (
        <g>
          <path d="M74 60 Q84 48 90 50 Q87 60 90 70 Q84 72 74 60 Z" fill="#9CC6E0" />
          <path d="M14 62 Q14 38 46 38 Q78 38 78 62 Q78 82 46 82 Q14 82 14 62 Z" fill="#B3D5EA" />
          <circle cx={34} cy={58} r={2.8} fill={INK} />
          <circle cx={30} cy={66} r={4} fill={PINK} opacity={0.5} />
          <path d="M22 63 Q24 65.4 26 63" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          <path d="M54 50 Q58 60 54 70" stroke="#9CC6E0" strokeWidth={2} fill="none" strokeLinecap="round" />
          <circle cx={20} cy={28} r={3} fill="none" stroke="#B3D5EA" strokeWidth={1.4} />
        </g>
      );
  }
}

/* ---------------------------------------------------------------- Trazo (sticker) */

const ACC: Record<AnimalId, string> = {
  zorro: "#F29A5E",
  buho: "#E9B05C",
  lechuza: "#E9A6B4",
  gato: "#A99AD6",
  perro: "#D9A46C",
  pez: "#6FB0DA",
};
const S = { stroke: INK, strokeWidth: 2.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function TFace({ y = 58, dx = 11 }: { y?: number; dx?: number }) {
  return (
    <>
      <circle cx={50 - dx} cy={y} r={3} fill={INK} />
      <circle cx={50 + dx} cy={y} r={3} fill={INK} />
    </>
  );
}

function TrazoArt({ id }: { id: AnimalId }) {
  const a = ACC[id];
  switch (id) {
    case "zorro":
      return (
        <g>
          <path d="M22 46 Q18 18 28 16 Q36 18 42 32" fill={a} {...S} />
          <path d="M78 46 Q82 18 72 16 Q64 18 58 32" fill={a} {...S} />
          <ellipse cx={50} cy={58} rx={32} ry={27} fill="#fff" {...S} />
          <path d="M20 54 Q36 52 50 68 Q64 52 80 54" fill="none" {...S} strokeWidth={2.2} />
          <TFace y={55} />
          <circle cx={30} cy={64} r={4} fill={a} opacity={0.45} />
          <circle cx={70} cy={64} r={4} fill={a} opacity={0.45} />
          <ellipse cx={50} cy={72} rx={3.2} ry={2.4} fill={INK} />
        </g>
      );
    case "buho":
      return (
        <g>
          <path d="M22 38 Q20 20 30 18 L38 30" fill="#fff" {...S} />
          <path d="M78 38 Q80 20 70 18 L62 30" fill="#fff" {...S} />
          <ellipse cx={50} cy={58} rx={32} ry={29} fill="#fff" {...S} />
          <circle cx={38} cy={54} r={10} fill={a} opacity={0.35} />
          <circle cx={62} cy={54} r={10} fill={a} opacity={0.35} />
          <circle cx={38} cy={54} r={10} fill="none" {...S} strokeWidth={2.2} />
          <circle cx={62} cy={54} r={10} fill="none" {...S} strokeWidth={2.2} />
          <TFace y={54} dx={12} />
          <path d="M47 63 L53 63 L50 68 Z" fill={a} {...S} strokeWidth={2} />
          <path d="M40 76 q2.5 2.5 5 0 M47.5 78 q2.5 2.5 5 0 M55 76 q2.5 2.5 5 0" fill="none" {...S} strokeWidth={1.8} />
        </g>
      );
    case "lechuza":
      return (
        <g>
          <ellipse cx={50} cy={58} rx={33} ry={29} fill={a} opacity={0.35} />
          <ellipse cx={50} cy={58} rx={33} ry={29} fill="none" {...S} />
          <path d="M50 40 Q41 31 31 36 Q22 43 26 56 Q31 71 50 80 Q69 71 74 56 Q78 43 69 36 Q59 31 50 40 Z" fill="#fff" {...S} strokeWidth={2.3} />
          <TFace y={57} dx={10} />
          <path d="M48.5 63 L51.5 63 L50 68 Z" fill={INK} />
        </g>
      );
    case "gato":
      return (
        <g>
          <path d="M20 46 Q16 16 26 14 Q34 16 44 30" fill="#fff" {...S} />
          <path d="M80 46 Q84 16 74 14 Q66 16 56 30" fill="#fff" {...S} />
          <path d="M25 34 Q24 24 27 22 Q31 23 35 29" fill={a} opacity={0.6} />
          <path d="M75 34 Q76 24 73 22 Q69 23 65 29" fill={a} opacity={0.6} />
          <ellipse cx={50} cy={58} rx={33} ry={28} fill="#fff" {...S} />
          <TFace y={56} dx={12} />
          <circle cx={29} cy={65} r={4.2} fill={a} opacity={0.5} />
          <circle cx={71} cy={65} r={4.2} fill={a} opacity={0.5} />
          <path d="M46 64 Q48 67 50 64 Q52 67 54 64" fill="none" {...S} strokeWidth={2} />
          <path d="M14 60 H24 M14 66 L24 64 M86 60 H76 M86 66 L76 64" fill="none" {...S} strokeWidth={1.8} />
        </g>
      );
    case "perro":
      return (
        <g>
          <ellipse cx={50} cy={58} rx={31} ry={28} fill="#fff" {...S} />
          <path d="M24 34 Q10 36 12 56 Q14 68 24 66 Q28 50 32 38" fill={a} {...S} />
          <path d="M76 34 Q90 36 88 56 Q86 68 76 66 Q72 50 68 38" fill={a} {...S} />
          <TFace y={55} dx={11} />
          <ellipse cx={50} cy={66} rx={4.5} ry={3.3} fill={INK} />
          <path d="M44.5 71 Q50 75 55.5 71" fill="none" {...S} strokeWidth={2} />
          <circle cx={31} cy={66} r={3.6} fill={a} opacity={0.45} />
          <circle cx={69} cy={66} r={3.6} fill={a} opacity={0.45} />
        </g>
      );
    case "pez":
      return (
        <g>
          <path d="M74 56 Q86 42 92 44 Q88 56 92 68 Q86 70 74 56 Z" fill={a} {...S} />
          <ellipse cx={46} cy={56} rx={30} ry={25} fill="#fff" {...S} />
          <path d="M56 40 Q62 56 56 72" fill="none" {...S} strokeWidth={2} />
          <circle cx={33} cy={52} r={3.4} fill={INK} />
          <circle cx={30} cy={62} r={4} fill={a} opacity={0.5} />
          <path d="M19 59 Q21.5 62 24 59" fill="none" {...S} strokeWidth={2} />
          <circle cx={14} cy={32} r={3.4} fill="none" {...S} strokeWidth={1.8} />
        </g>
      );
  }
}

const TBG: Record<AnimalId, string> = { zorro: "#FFF7F1", buho: "#FFF9EF", lechuza: "#FFF5F7", gato: "#F8F6FD", perro: "#FFF8F0", pez: "#F1F8FD" };

/** Dibujo del personaje en el estilo indicado (null = usar el estilo clásico). */
export function StyledArt({ id, style }: { id: AnimalId; style: Exclude<AvatarStyle, "clasico"> }) {
  if (style === "redondo")
    return (
      <g transform="translate(50 50) scale(0.97) translate(-50 -52)">
        <RedondoArt id={id} />
      </g>
    );
  if (style === "nube")
    return (
      <g transform="translate(50 50) scale(1.08) translate(-50 -57)">
        <NubeArt id={id} />
      </g>
    );
  return (
    <g transform="translate(50 50) scale(0.9) translate(-50 -52)">
      <TrazoArt id={id} />
    </g>
  );
}

export function styleBg(id: AnimalId, style: Exclude<AvatarStyle, "clasico">): string {
  return style === "redondo" ? RBG[id] : style === "nube" ? NBG[id] : TBG[id];
}
