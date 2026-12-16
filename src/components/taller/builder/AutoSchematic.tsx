"use client";

import { PART_INFO, partName, pinHoles, type Build, type PartType } from "@/lib/taller/board";
import type { ComponentId } from "@/lib/taller/catalog";
import type { SimResult } from "@/lib/taller/sim";
import { fmtI } from "@/lib/taller/sim";
import { SymbolShape } from "../Symbols";
import { FlowDots } from "./PartGraphics";

const S = "rgb(var(--text))";
/** Tipo de pieza de la protoboard → símbolo del catálogo. */
const SYMBOL: Partial<Record<PartType, ComponentId>> = { capacitor: "electrolitico" };
const symbolOf = (t: PartType) => (SYMBOL[t] ?? t) as ComponentId;
/** Piezas de más de dos patas que se dibujan como un bloque con sus patas numeradas. */
const isBlock = (t: PartType) => PART_INFO[t].pins.length > 2 && t !== "potenciometro";

/**
 * Esquema generado automáticamente a partir de lo armado: cada nodo eléctrico (net) es un
 * punto sobre un óvalo y cada pieza se dibuja con su símbolo entre los nodos de sus patas.
 */
export function AutoSchematic({ build, sim, selected, onPick }: { build: Build; sim: SimResult; selected: string | null; onPick: (id: string) => void }) {
  const W = 360,
    H = 250;
  const parts = build.parts;
  if (!parts.length) return <p className="p-6 text-center text-sm text-parchment-dim">Cuando armes algo en la protoboard, aquí aparece su diagrama.</p>;

  const netsOf = (id: string) => pinHoles(parts.find((p) => p.id === id)!).map((h) => sim.holeNet[`${h.c}:${h.r}`]);
  // Orden de nodos: recorrido desde el + de la batería
  const bat = parts.find((p) => p.type === "bateria" || p.type === "portapilas");
  const adj = new Map<string, string[]>();
  for (const p of parts) {
    const n = netsOf(p.id);
    for (let k = 0; k < n.length - 1; k++) {
      (adj.get(n[k]) ?? adj.set(n[k], []).get(n[k])!).push(n[k + 1]);
      (adj.get(n[k + 1]) ?? adj.set(n[k + 1], []).get(n[k + 1])!).push(n[k]);
    }
  }
  const order: string[] = [];
  const start = bat ? netsOf(bat.id)[0] : [...adj.keys()][0];
  const batEnd = bat ? netsOf(bat.id)[1] : undefined;
  // si + y − están en el mismo nodo (cortocircuito) se dibuja la batería aparte con el puente en rojo
  const shortBat = !!bat && batEnd === start;
  const end = shortBat ? undefined : batEnd;
  const SHORT_PT = { x: 40, y: H - 34 };
  const seen = new Set<string>();
  const dfs = (x: string) => {
    if (seen.has(x) || x === end) return;
    seen.add(x);
    order.push(x);
    for (const y of adj.get(x) ?? []) dfs(y);
  };
  if (start) dfs(start);
  if (end && !seen.has(end)) {
    seen.add(end);
    order.push(end);
  }
  for (const k of adj.keys()) if (!seen.has(k)) {
    seen.add(k);
    order.push(k);
  }
  // posiciones: el + arriba a la izquierda, recorriendo en sentido horario, el − abajo a la izquierda
  const n = order.length;
  const pos = new Map<string, { x: number; y: number }>();
  order.forEach((net, i) => {
    const t = n === 1 ? 0 : i / (n - (end ? 1 : 0));
    const a = Math.PI * 1.25 + t * Math.PI * 1.5 * (end ? 1 : 1.33);
    pos.set(net, { x: W / 2 + Math.cos(a) * 140, y: H / 2 + 6 + Math.sin(a) * 88 });
  });
  if (shortBat) {
    const plus = pos.get(order[0])!;
    plus.x = 40;
    plus.y = 40;
  }
  if (bat && end) {
    const plus = pos.get(order[0])!;
    const minus = pos.get(end)!;
    plus.x = 40;
    plus.y = 40;
    minus.x = 40;
    minus.y = H - 34;
  }

  // piezas en paralelo entre los mismos nodos → se separan
  const pairCount = new Map<string, number>();
  const blocks = parts.filter((p) => isBlock(p.type));
  const elements = parts.filter((p) => !isBlock(p.type)).map((p) => {
    const ns = netsOf(p.id);
    const a = ns[0],
      b = ns[ns.length - 1];
    const key = [a, b].sort().join("|");
    const k = pairCount.get(key) ?? 0;
    pairCount.set(key, k + 1);
    return { p, a, b, wiper: p.type === "potenciometro" ? ns[1] : undefined, k };
  });

  // Ubicar cada bloque en el lugar más despejado (lejos de símbolos, nodos y otros bloques).
  const taken: { x: number; y: number; r: number }[] = [
    ...elements.map(({ a, b }) => {
      const A = pos.get(a),
        B = pos.get(b);
      return A && B ? { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, r: 34 } : { x: -999, y: -999, r: 0 };
    }),
    ...[...pos.values()].map((P) => ({ ...P, r: 22 })),
  ];
  const blockPos = new Map<string, { x: number; y: number }>();
  for (const p of blocks) {
    const pts = netsOf(p.id).map((n) => pos.get(n)).filter(Boolean) as { x: number; y: number }[];
    const cx = pts.reduce((a, q) => a + q.x, 0) / Math.max(1, pts.length);
    const cy = pts.reduce((a, q) => a + q.y, 0) / Math.max(1, pts.length);
    let best = { x: W / 2, y: H / 2 },
      bestScore = Infinity;
    for (let gx = 0; gx < 7; gx++)
      for (let gy = 0; gy < 5; gy++) {
        const x = 80 + gx * 34,
          y = 50 + gy * 36;
        let score = Math.hypot(x - cx, y - cy) * 0.6;
        for (const t of taken) {
          const d = Math.hypot((x - t.x) / 1.6, y - t.y);
          if (d < t.r + 22) score += (t.r + 22 - d) * 12;
        }
        if (score < bestScore) {
          bestScore = score;
          best = { x, y };
        }
      }
    blockPos.set(p.id, best);
    taken.push({ ...best, r: 40 });
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Diagrama esquemático generado">
      {elements.map(({ p, a, b, wiper, k }) => {
        const isShortBat = shortBat && (p.type === "bateria" || p.type === "portapilas");
        const A = pos.get(a)!,
          B = isShortBat ? SHORT_PT : pos.get(b)!;
        const dx = B.x - A.x,
          dy = B.y - A.y;
        const len = Math.hypot(dx, dy) || 1;
        const total = pairCount.get([a, b].sort().join("|")) ?? 1;
        // el desplazamiento se mide con una orientación fija del par, para que piezas «al revés» no se encimen
        const flip = a > b ? -1 : 1;
        const off = (k - (total - 1) / 2) * 44 * flip;
        const side = off === 0 ? 1 : Math.sign(off);
        const nx = -dy / len,
          ny = dx / len;
        const mx = (A.x + B.x) / 2 + nx * off,
          my = (A.y + B.y) / 2 + ny * off;
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
        const ux = dx / len,
          uy = dy / len;
        const s1 = { x: mx - ux * 30, y: my - uy * 30 },
          s2 = { x: mx + ux * 30, y: my + uy * 30 };
        const rd = sim.readings[p.id];
        const sel = selected === p.id;
        const same = a === b && !isShortBat;
        return (
          <g key={p.id} onClick={() => onPick(p.id)} style={{ cursor: "pointer" }} opacity={p.burned ? 0.55 : 1}>
            {same ? (
              <g>
                <path d={`M${A.x} ${A.y} q 30 -40 60 0`} stroke={S} strokeWidth={1.5} fill="none" strokeDasharray="3 3" />
              </g>
            ) : (
              <>
                <path d={`M${A.x} ${A.y} L${s1.x} ${s1.y} M${s2.x} ${s2.y} L${B.x} ${B.y}`} stroke={S} strokeWidth={1.8} fill="none" />
                {wiper && pos.get(wiper) && <path d={`M${mx + nx * 20} ${my + ny * 20} L${pos.get(wiper)!.x} ${pos.get(wiper)!.y}`} stroke={S} strokeWidth={1.5} fill="none" />}
                <g transform={`translate(${mx} ${my}) rotate(${ang})`}>
                  <rect x={-24} y={-16} width={48} height={32} fill="rgb(var(--ink))" />
                  {sel && <rect x={-32} y={-24} width={64} height={48} rx={10} fill="rgb(var(--accent) / 0.18)" stroke="rgb(var(--accent-deep))" />}
                  <SymbolShape id={symbolOf(p.type)} on={p.type === "led" ? !!rd?.on : !!p.on} />
                </g>
                <text x={mx + nx * 26 * side} y={my + ny * 26 * side + 3} textAnchor="middle" fontSize={9} fontWeight={700} fill={p.burned ? "#a8322f" : S}>
                  {sim.labels[p.id]}
                  {p.burned ? " ✕" : ""}
                </text>
                {rd && Math.abs(rd.i) > 0.0005 && <FlowDots id={`sch-${p.id}`} d={rd.i > 0 ? `M${A.x} ${A.y} L${s1.x} ${s1.y} L${s2.x} ${s2.y} L${B.x} ${B.y}` : `M${B.x} ${B.y} L${s2.x} ${s2.y} L${s1.x} ${s1.y} L${A.x} ${A.y}`} i={rd.i} />}
              </>
            )}
          </g>
        );
      })}
      {shortBat && (
        <g>
          <path d={`M${SHORT_PT.x} ${SHORT_PT.y} H6 V40 H40`} stroke="#c2413b" strokeWidth={2.4} fill="none" strokeDasharray="5 3" />
          <circle cx={SHORT_PT.x} cy={SHORT_PT.y} r={3.4} fill="#c2413b" />
          <text x={48} y={H - 31} fontSize={9} fontWeight={700} fill="#c2413b">
            corto
          </text>
        </g>
      )}
      {blocks.map((p) => {
        const ns = netsOf(p.id);
        const { x: bx, y: by } = blockPos.get(p.id)!;
        const sel = selected === p.id;
        const rd = sim.readings[p.id];
        const short = (name: string) => name.split(" · ").pop()!.split(" (")[0];
        return (
          <g key={p.id} onClick={() => onPick(p.id)} style={{ cursor: "pointer" }} opacity={p.burned ? 0.55 : 1}>
            {ns.map((n, k) => {
              const P = pos.get(n);
              if (!P) return null;
              const mx = (P.x + bx) / 2,
                my = (P.y + by) / 2;
              return (
                <g key={k}>
                  <path d={`M${bx} ${by} L${P.x} ${P.y}`} stroke={S} strokeWidth={1.1} strokeDasharray={p.type === "rele" && k >= 2 ? "3 2" : undefined} fill="none" />
                  <text x={mx} y={my - 2} fontSize={6.5} textAnchor="middle" fill="rgb(var(--text-dim))" stroke="rgb(var(--ink))" strokeWidth={2.4} paintOrder="stroke">
                    {short(PART_INFO[p.type].pins[k].name)}
                  </text>
                </g>
              );
            })}
            <rect x={bx - 30} y={by - 15} width={60} height={30} rx={5} fill="rgb(var(--surface))" stroke={sel ? "rgb(var(--accent-deep))" : S} strokeWidth={sel ? 2.2 : 1.6} />
            <text x={bx} y={by - 2} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={p.burned ? "#a8322f" : S}>
              {sim.labels[p.id]}
              {p.burned ? " ✕" : ""}
            </text>
            <text x={bx} y={by + 9} textAnchor="middle" fontSize={6.5} fill="rgb(var(--text-dim))">
              {partName(p).split(" (")[0]}
              {rd?.extra?.q !== undefined ? (rd.extra.q ? " · alto" : " · bajo") : ""}
            </text>
          </g>
        );
      })}
      {order.map((net) => {
        const P = pos.get(net)!;
        return <circle key={net} cx={P.x} cy={P.y} r={3.4} fill={S} />;
      })}
      <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={9} fill="rgb(var(--text-dim))">
        {bat ? `Corriente de la batería: ${fmtI(Math.abs(sim.batteryI))}` : "Sin batería"} · cada punto negro es un nodo (todo lo que está unido)
      </text>
    </svg>
  );
}
