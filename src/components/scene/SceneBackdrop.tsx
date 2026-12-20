"use client";

import { useMemo, type ReactNode } from "react";
import { Remi } from "./Remi";
import { CROWN_PIVOT, LANTERNS, SCENE_H, SCENE_W, SCENES, inRiver, riverPoints, sceneLayer, sceneSrc, seeded, type TreeStage } from "@/lib/scene";
import type { SceneName } from "@/lib/types";

const r1 = (v: number) => Math.round(v * 10) / 10;

/**
 * Escena «Cumbre» animada: imagen pintada de fondo, copa del árbol que se mece con el viento
 * y detalles vivos muy suaves (brillo del lago, polen, hojas, luciérnagas, estrellas, faroles y lluvia).
 * Todo en un SVG que recorta como `object-fit: cover`, anclado a la derecha para que el árbol siempre se vea.
 */
export function SceneBackdrop({ scene, stage, rain, className, gust }: { scene: SceneName; stage: TreeStage; rain: boolean; className?: string; gust?: boolean }) {
  const info = SCENES[scene];
  const night = info.dark;

  const layers = useMemo(() => {
    const out: ReactNode[] = [];
    const rnd = seeded(7);

    // Brillo del agua: destellos que aparecen y se apagan sobre el lago.
    const shim: ReactNode[] = [];
    for (let i = 0; i < 16; i++) {
      const nearLight = i < 7;
      const x = nearLight ? info.light.x + (rnd() - 0.5) * 120 : rnd() * SCENE_W;
      const y = 322 + rnd() * 32;
      const w = 6 + rnd() * 18;
      shim.push(<line key={i} x1={r1(x)} y1={r1(y)} x2={r1(x + w)} y2={r1(y)} className="sc-shim" style={{ animationDelay: `${-r1(rnd() * 3.2)}s` }} />);
    }
    out.push(
      <g key="shim" stroke={info.glint} strokeWidth={1} strokeLinecap="round" opacity={0.8}>
        {shim}
      </g>,
    );

    if (!night && !rain) {
      // Polen y motas de luz que suben despacio con la brisa.
      out.push(
        <g key="motes" fill="#FFF7D2">
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={r1(20 + rnd() * 820)} cy={r1(250 + rnd() * 160)} r={r1(0.8 + rnd() * 0.7)} className="sc-mote" style={{ animationDuration: `${r1(6 + rnd() * 5)}s`, animationDelay: `${-r1(rnd() * 10)}s` }} />
          ))}
        </g>,
      );
      if (stage === 2) {
        const cols = ["#7FA86F", "#A6C77D", "#C9A54E", "#5E8A4E"];
        out.push(
          <g key="leaves">
            {Array.from({ length: 6 }, (_, i) => {
              const x = 560 + rnd() * 290, y = 70 + rnd() * 180;
              return (
                <g key={i} className="sc-leaf" style={{ animationDuration: `${r1(10 + rnd() * 6)}s`, animationDelay: `${-r1(rnd() * 14)}s` }}>
                  <ellipse cx={r1(x)} cy={r1(y)} rx={3.4} ry={1.6} fill={cols[i % cols.length]} transform={`rotate(${Math.round(rnd() * 180)} ${r1(x)} ${r1(y)})`} />
                </g>
              );
            })}
          </g>,
        );
      }
    }

    if (night) {
      // Estrellas que titilan (solo en el cielo, lejos de la luna, las nubes y el árbol).
      const avoid = [
        { x: 270, y: 84, w: 60, h: 30 },
        { x: 60, y: 128, w: 45, h: 20 },
        { x: 700, y: 118, w: 95, h: 55 },
        { x: info.light.x, y: info.light.y, w: 46, h: 46 },
        ...(stage === 2 ? [{ x: 700, y: 130, w: 220, h: 150 }] : []),
      ];
      const stars: ReactNode[] = [];
      let tries = 0;
      while (stars.length < (rain ? 8 : 26) && tries++ < 600) {
        const x = rnd() * SCENE_W, y = 6 + rnd() * 104;
        if (avoid.some((a) => Math.abs(x - a.x) < a.w && Math.abs(y - a.y) < a.h)) continue;
        stars.push(<circle key={stars.length} cx={r1(x)} cy={r1(y)} r={r1(0.6 + rnd() * 0.7)} fill="#F4F2FF" className="sc-tw" style={{ animationDelay: `${-r1(rnd() * 3.4)}s` }} />);
      }
      out.push(<g key="stars">{stars}</g>);
    }

    if (night && stage === 2) {
      // Faroles: su luz respira suavemente.
      out.push(
        <g key="lant">
          {LANTERNS.map((l, i) => (
            <circle key={i} cx={l.x} cy={l.y} r={30} fill="url(#sc-farol)" className="sc-glow" style={{ animationDelay: `${-i * 1.3}s` }} />
          ))}
        </g>,
      );
    }

    if (night && !rain) {
      // Luciérnagas: pocas, pequeñas y repartidas sin formar filas.
      const pts: { x: number; y: number }[] = [];
      let tries = 0;
      while (pts.length < 13 && tries++ < 4000) {
        const x = 15 + rnd() * 830, y = 250 + rnd() ** 0.8 * 170;
        if (pts.every((p) => (x - p.x) ** 2 + ((y - p.y) * 1.6) ** 2 > 62 ** 2)) pts.push({ x, y });
      }
      out.push(
        <g key="ff">
          {pts.map((p, i) => (
            <g key={i} className="sc-ff" style={{ animationDuration: `${r1(5 + rnd() * 3)}s`, animationDelay: `${-r1(rnd() * 6)}s` }}>
              <circle cx={r1(p.x)} cy={r1(p.y)} r={5} fill="url(#sc-lucie)" />
              <circle cx={r1(p.x)} cy={r1(p.y)} r={0.9} fill="#FFFDE8" />
            </g>
          ))}
        </g>,
      );
    }

    if (rain) {
      const [shade, cloud] = info.rainCloud;
      const rr = seeded(99);
      // Unos bancos de nubes arriba (el cielo y su color se siguen viendo).
      out.push(
        <g key="rcloud" filter="url(#sc-blur4)" className="sc-drift">
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cx={r1(-60 + rr() * 980)} cy={r1(-20 + rr() * 60)} rx={r1(70 + rr() * 70)} ry={r1(14 + rr() * 12)} fill={i % 3 ? cloud : shade} opacity={r1(0.3 + rr() * 0.2)} />
          ))}
        </g>,
      );
      out.push(<rect key="rtint" width={SCENE_W} height={SCENE_H} fill={shade} opacity={0.08} style={{ mixBlendMode: "multiply" }} />);
      // Charcos y ondas en el lago, el río y el prado.
      const river = riverPoints();
      const rips: { x: number; y: number; r: number }[] = [];
      for (let i = 0; i < 14; i++) rips.push({ x: 10 + rr() * 840, y: 322 + rr() * 32, r: 3 + rr() * 3 });
      for (let i = 0; i < 8; i++) {
        const p = river[10 + Math.floor(rr() * (river.length - 12))];
        rips.push({ x: p.x + (rr() - 0.5) * 1.2 * p.w, y: p.y, r: 2.5 + rr() * 2 });
      }
      const puddles = [
        { x: 180, y: 396, rx: 26, ry: 4.5 },
        { x: 300, y: 414, rx: 34, ry: 5.5 },
        { x: 560, y: 404, rx: 30, ry: 5 },
        { x: 650, y: 424, rx: 40, ry: 6 },
      ];
      out.push(
        <g key="water">
          {puddles.map((p, i) => (
            <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={info.drop} opacity={0.13} />
          ))}
          {puddles.flatMap((p, i) =>
            [0, 1].map((j) => (
              <ellipse key={`p${i}${j}`} cx={r1(p.x + (rr() - 0.5) * p.rx)} cy={p.y} rx={r1(p.rx * 0.35)} ry={r1(p.ry * 0.4)} fill="none" stroke={info.drop} strokeWidth={0.45} className="sc-rip" style={{ animationDelay: `${-r1(rr() * 1.8)}s` }} />
            )),
          )}
          {rips.map((p, i) => (
            <ellipse key={i} cx={r1(p.x)} cy={r1(p.y)} rx={r1(p.r)} ry={r1(p.r * 0.32)} fill="none" stroke={info.drop} strokeWidth={0.6} opacity={0.6} className="sc-rip" style={{ animationDelay: `${-r1(rr() * 1.8)}s` }} />
          ))}
        </g>,
      );
      // Salpicaduras pequeñas al caer en el prado (más grandes adelante).
      const spl: ReactNode[] = [];
      let tries = 0;
      while (spl.length < 40 && tries++ < 500) {
        const x = 5 + rr() * 850, y = 352 + rr() * 78;
        if (inRiver(x, y, 4, river)) continue;
        if (stage === 2 && x > 690 && x < 820 && y > 380) continue;
        const s = 0.45 + ((y - 352) / 78) * 0.75, k = (rr() - 0.5) * 1.2;
        spl.push(
          <g key={spl.length} className="sc-spl" style={{ animationDelay: `${-r1(rr() * 1.2)}s`, animationDuration: `${r1(0.8 + rr() * 0.5)}s` }} opacity={r1(0.35 + (0.3 * (y - 352)) / 78)}>
            <path
              d={`M${r1(x - 0.6 * s)} ${r1(y)} q${r1(-1.2 * s)} ${r1(-1.4 * s)} ${r1(-2.2 * s + k)} ${r1(-2.4 * s)} M${r1(x + 0.6 * s)} ${r1(y)} q${r1(1.2 * s)} ${r1(-1.2 * s)} ${r1(2 * s + k)} ${r1(-2.1 * s)}`}
              stroke={info.drop}
              strokeWidth={r1(0.3 * s + 0.15)}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={r1(x - 2.6 * s + k)} cy={r1(y - 3.6 * s)} r={r1(0.32 * s + 0.1)} fill={info.drop} />
            <circle cx={r1(x + 2.1 * s + k)} cy={r1(y - 4.2 * s)} r={r1(0.28 * s + 0.1)} fill={info.drop} />
          </g>,
        );
      }
      out.push(<g key="spl">{spl}</g>);
      // Gotas: cola tenue y cabeza brillante, en tres profundidades (lejos lentas, cerca rápidas).
      const layersDef: [string, number, number, number, number][] = [
        ["sc-rainC", 120, 8, 0.55, 0.4],
        ["sc-rainB", 130, 13, 0.75, 0.55],
        ["sc-rainA", 90, 20, 1, 0.7],
      ];
      for (const [cls, n, L0, w, op] of layersDef) {
        const tails: string[] = [], heads: string[] = [];
        for (let i = 0; i < n; i++) {
          const x = -100 + rr() * 1060, y = rr() * SCENE_H, L = L0 * (0.7 + rr() * 0.6), k = -0.14 + (rr() - 0.5) * 0.06;
          for (const [dx, dy] of [[0, 0], [60, -SCENE_H]]) {
            tails.push(`M${r1(x + dx)} ${r1(y + dy)}l${r1(L * k)} ${r1(L)}`);
            heads.push(`M${r1(x + dx + L * k * 0.65)} ${r1(y + dy + L * 0.65)}l${r1(L * k * 0.35)} ${r1(L * 0.35)}`);
          }
        }
        out.push(
          <g key={cls} className={cls}>
            <path d={tails.join("")} stroke={info.drop} strokeWidth={w} strokeLinecap="round" opacity={op * 0.45} fill="none" />
            <path d={heads.join("")} stroke={info.drop} strokeWidth={w * 1.25} strokeLinecap="round" opacity={Math.min(1, op * 1.5)} fill="none" />
          </g>,
        );
      }
      // Gotas que se encienden cerca del sol/luna y de los faroles.
      const lights = [{ ...info.light, rad: 110, col: night ? "#E6E8FF" : "#FFFFFF" }, ...(stage === 2 ? LANTERNS.map((l) => ({ ...l, rad: 34, col: night ? "#FFE0A0" : "#FFF4D8" })) : [])];
      out.push(
        <g key="lit" className="sc-tw">
          {lights.map((l, i) => {
            const d: string[] = [];
            for (let j = 0; j < l.rad / 2.2; j++) {
              const a = rr() * Math.PI * 2, dist = l.rad * rr() ** 0.7, len = 6 + rr() * 6;
              d.push(`M${r1(l.x + dist * Math.cos(a))} ${r1(l.y + dist * Math.sin(a) * 0.9)}l${r1(-len * 0.14)} ${r1(len)}`);
            }
            return <path key={i} d={d.join("")} stroke={l.col} strokeWidth={0.9} strokeLinecap="round" opacity={0.85} fill="none" />;
          })}
        </g>,
      );
    }
    return out;
  }, [info, night, rain, stage]);

  const pivot = stage > 0 ? CROWN_PIVOT[stage as 1 | 2] : null;
  const L = sceneLayer(scene, stage);
  const img = (kind: "copa" | "pasto" | "nubes", box: [number, number, number, number]) => (
    <image href={sceneSrc(scene, stage, kind)} x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} preserveAspectRatio="none" />
  );

  return (
    <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMaxYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="sc-farol">
          <stop offset="0" stopColor="#FFD27A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFB24E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sc-lucie">
          <stop offset="0" stopColor="#FFFBD6" />
          <stop offset="0.35" stopColor="#FFF1A0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFEB8A" stopOpacity="0" />
        </radialGradient>
        <filter id="sc-blur4" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
      </defs>
      <image href={sceneSrc(scene, stage)} width={SCENE_W} height={SCENE_H} preserveAspectRatio="none" />
      {/* nubes que avanzan con el viento */}
      {L.nubes && (
        <g className={gust ? "sc-gust-clouds" : undefined}>
          <g className="sc-clouds">{img("nubes", L.nubes)}</g>
        </g>
      )}
      {/* Remi en el columpio: detrás de la copa, para que las cuerdas salgan de entre las hojas */}
      {stage === 2 && <Remi scene={scene} stage={stage} />}
      {/* copa del árbol meciéndose */}
      {L.copa && pivot && (
        <g className={gust ? "sc-gust-crown" : undefined} style={{ transformOrigin: `${pivot.x}px ${pivot.y}px` }}>
          <g className="sc-sway" style={{ transformOrigin: `${pivot.x}px ${pivot.y}px` }}>
            {img("copa", L.copa)}
          </g>
        </g>
      )}
      {/* Remi sin árbol o regando: delante del arbolito (la copa no le tapa la cabeza), detrás del pasto del frente */}
      {stage !== 2 && <Remi scene={scene} stage={stage} />}
      {/* pasto del frente ondulando desde su base */}
      {L.pasto && (
        <g className={gust ? "sc-gust-grass" : undefined} style={{ transformOrigin: `430px ${L.pasto[3]}px` }}>
          <g className="sc-grass" style={{ transformOrigin: `430px ${L.pasto[3]}px` }}>
            {img("pasto", L.pasto)}
          </g>
        </g>
      )}
      {layers}
      {/* ráfaga de viento al entrar: líneas que cruzan de izquierda a derecha */}
      {gust && (
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round" opacity={info.dark ? 0.35 : 0.6}>
          {[
            "M-40 120 q120 -24 240 0 t240 0 t240 -6",
            "M-80 210 q140 -20 280 4 t280 -6 t260 4",
            "M-60 300 q120 -16 240 2 t260 -4 t240 2",
            "M-40 370 q110 -14 220 0 t240 -2 t260 4",
          ].map((d, i) => (
            <path key={i} d={d} strokeWidth={i % 2 ? 1.6 : 2.4} className="sc-streak" style={{ animationDelay: `${0.15 + i * 0.22}s` }} />
          ))}
        </g>
      )}
    </svg>
  );
}
