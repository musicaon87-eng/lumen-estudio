import type { TreeStage } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

/*
 * Remi, el castor de Lumen, en la escena del mirador (lienzo 860 × 430), según cómo va el árbol:
 * - etapa 0 (sin árbol): sentado donde crecerá el árbol, jugando con una mariposa;
 * - etapa 1 (árbol creciendo): riega el arbolito;
 * - etapa 2 (árbol grande): se columpia colgado de la rama.
 * Los dibujos (public/remi/*.svg) traen su propia animación; aquí solo se ubican y, en el columpio,
 * se agrega el vaivén con las cuerdas desde la rama.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Tono de Remi para que combine con la luz de cada escena. */
const TINT: Record<SceneName, string | undefined> = {
  amanecer: "brightness(0.98) sepia(0.08)",
  mediodia: undefined,
  atardecer: "brightness(0.92) sepia(0.2) saturate(1.05)",
  noche: "brightness(0.52) saturate(0.7)",
};

export function Remi({ scene, stage }: { scene: SceneName; stage: TreeStage }) {
  const glow = scene === "noche" ? "drop-shadow(0 0 2px rgba(255,236,190,0.45))" : "drop-shadow(0 0 1.6px rgba(255,255,255,0.75))";
  const style = { filter: [TINT[scene], glow].filter(Boolean).join(" ") };

  if (stage === 0) {
    // Sentado en el pasto, mirando hacia el lago (de espaldas a la vista, en diagonal), con la mariposa.
    const k = 0.27;
    const w = 310 * k;
    const h = 340 * k;
    const x = 750 - (240 - 95) * k;
    const y = 402 - (362 - 40) * k;
    return (
      <g className="remi" style={style} aria-hidden>
        <ellipse cx={750} cy={401} rx={25} ry={4} fill="#2E4A22" opacity={0.2} />
        <g className="remi-idle" style={{ transformOrigin: "750px 402px" }}>
          <g transform={`translate(${2 * x + w} 0) scale(-1 1)`}>
            <image href={`${BASE}/remi/remi-mariposa.svg`} x={x} y={y} width={w} height={h} />
          </g>
        </g>
      </g>
    );
  }

  if (stage === 1) {
    // Al lado del arbolito, inclinando la regadera hacia la base del tronco.
    const k = 0.27;
    const w = 330 * k;
    const h = 330 * k;
    const x = 750 - (333 - 30) * k;
    const y = 404 - (362 - 40) * k;
    return (
      <g className="remi" style={style} aria-hidden>
        <ellipse cx={705} cy={403} rx={23} ry={3.8} fill="#2E4A22" opacity={0.22} />
        <g className="remi-pour" style={{ transformOrigin: "705px 404px" }}>
          <image href={`${BASE}/remi/remi-riego.svg`} x={x} y={y} width={w} height={h} />
        </g>
      </g>
    );
  }

  // Etapa 2: columpio colgado de la rama (ahí estaba el columpio del dibujo).
  const k = 30 / 168; // el asiento del dibujo mide 168 y en la escena 30
  const seatX = 661;
  const seatY = 375;
  const imgX = seatX - (156 - 120) * k;
  const imgY = seatY - (294 - 30) * k;
  const ropeL = seatX + (170 - 156) * k;
  const ropeR = seatX + (310 - 156) * k;
  const top = 225;
  const pivot = `${(ropeL + ropeR) / 2}px ${top}px`;
  return (
    <g className="remi" style={style} aria-hidden>
      {/* sombra en el pasto: va y viene con el columpio */}
      <ellipse className="remi-swing-shadow" cx={676} cy={419} rx={16} ry={2.8} fill="#2E4A22" opacity={0.2} style={{ transformOrigin: "676px 419px" }} />
      <g className="remi-swing" style={{ transformOrigin: pivot }}>
        <path d={`M${ropeL} ${top} L${ropeL} ${seatY + 2} M${ropeR} ${top} L${ropeR} ${seatY + 2}`} stroke="#7A4E32" strokeWidth={1.3} strokeLinecap="round" />
        <image href={`${BASE}/remi/remi-columpio.svg`} x={imgX} y={imgY} width={240 * k} height={290 * k} />
      </g>
    </g>
  );
}
