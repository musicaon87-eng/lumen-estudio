"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { glossary } from "@/lib/studyMethod";
import type { Topic } from "@/lib/types";

/*
 * Mapa mixto: árbol (tema → conceptos → explicación) + red (líneas punteadas entre conceptos que
 * se nombran entre sí). Se descubre tocando: primero el tema, después cada concepto.
 */

const COLORS = ["#3E7D6B", "#3F6B93", "#A97C24", "#8A5A9E", "#C0532F", "#4E8A8E", "#6B7A2E"];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Parte una definición en 1 o 2 ideas cortas. */
function pieces(def: string): string[] {
  // solo se parte en dos si quedan dos ideas completas (frases de al menos 28 letras cada una)
  const m = def.match(/^(.{28,}?[.;])\s+(.{28,})$/);
  if (m) return [m[1], m[2]];
  return [def];
}

type Node = { id: string; x: number; y: number; w: number; h: number; text: string; color: string; kind: "center" | "branch" | "leaf"; parent?: string };

export function MindMap({ topic }: { topic: Topic }) {
  const branches = useMemo(() => {
    const items = glossary(topic).slice(0, 6);
    const list = items.map((g, i) => ({ id: `b${i}`, term: g.term, leaves: pieces(g.def), color: COLORS[i % COLORS.length] }));
    if (topic.keyFormula) list.push({ id: "bf", term: "Fórmula clave", leaves: [topic.keyFormula], color: COLORS[list.length % COLORS.length] });
    return list;
  }, [topic]);

  // conexiones de red: la definición de un concepto nombra a otro
  const links = useMemo(() => {
    const out: [string, string][] = [];
    const items = glossary(topic).slice(0, 6);
    items.forEach((a, i) =>
      items.forEach((b, j) => {
        if (i >= j) return;
        const stemB = norm(b.term).slice(0, Math.max(4, norm(b.term).length - 2));
        const stemA = norm(a.term).slice(0, Math.max(4, norm(a.term).length - 2));
        if (norm(a.def).includes(stemB) || norm(b.def).includes(stemA)) out.push([`b${i}`, `b${j}`]);
      }),
    );
    return out.slice(0, 5);
  }, [topic]);

  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(720);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(300, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [open, setOpen] = useState<Set<string>>(new Set());
  const centerOpen = open.has("c");

  // posiciones: el tema arriba, un tronco vertical y cada concepto con sus ideas a la derecha
  const SPINE = 34;
  const nodes = useMemo(() => {
    const out: Node[] = [];
    const bw = W >= 560 ? 150 : 112;
    const lx = SPINE + 22 + bw + 18;
    const lw = W - lx - 4;
    out.push({ id: "c", x: 4, y: 4, w: Math.min(260, W - 8), h: 54, text: topic.title, color: "accent", kind: "center" });
    let y = 80;
    branches.forEach((b) => {
      const leafH = b.leaves.map((t) => Math.max(46, Math.ceil(t.length / Math.max(18, lw / 7.2)) * 17 + 16));
      const blockH = Math.max(52, leafH.reduce((a, c) => a + c + 8, -8));
      out.push({ id: b.id, x: SPINE + 22, y: y + blockH / 2 - 24, w: bw, h: 48, text: b.term, color: b.color, kind: "branch", parent: "c" });
      let ly = y;
      b.leaves.forEach((t, k) => {
        out.push({ id: `${b.id}l${k}`, x: lx, y: ly, w: lw, h: leafH[k], text: t, color: b.color, kind: "leaf", parent: b.id });
        ly += leafH[k] + 8;
      });
      y += blockH + 22;
    });
    return { out, H: y };
  }, [W, branches, topic.title]);

  const byId = Object.fromEntries(nodes.out.map((n) => [n.id, n]));
  const visible = (n: Node) => n.kind === "center" || (n.kind === "branch" ? centerOpen : open.has(n.parent!));
  const tap = (n: Node) => {
    const s = new Set(open);
    if (n.kind === "center") s.has("c") ? s.clear() : s.add("c");
    else if (n.kind === "branch") s.has(n.id) ? s.delete(n.id) : s.add(n.id);
    setOpen(s);
  };
  const all = () => setOpen(new Set(["c", ...branches.map((b) => b.id)]));
  const color = (c: string) => (c === "accent" ? "rgb(var(--accent))" : c);
  const done = open.size === branches.length + 1;

  if (!branches.length) return null;
  return (
    <div>
      <div ref={box} className="relative w-full">
        <svg width={W} height={nodes.H} viewBox={`0 0 ${W} ${nodes.H}`} className="block">
          {/* tronco: baja desde el tema */}
          {centerOpen && (
            <motion.line
              x1={SPINE}
              y1={58}
              x2={SPINE}
              y2={byId[branches[branches.length - 1].id].y + 24}
              stroke="rgb(var(--accent))"
              strokeWidth={3}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />
          )}
          {/* ramas: del tronco a cada concepto, y de cada concepto a sus ideas */}
          {nodes.out
            .filter((n) => n.parent && visible(n))
            .map((n) => {
              const p = byId[n.parent!];
              const a = n.kind === "branch" ? { x: SPINE, y: n.y + n.h / 2 } : { x: p.x + p.w, y: p.y + p.h / 2 };
              const b = { x: n.x, y: n.y + n.h / 2 };
              const mx = (a.x + b.x) / 2;
              return (
                <motion.path
                  key={`e${n.id}`}
                  d={`M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`}
                  fill="none"
                  stroke={color(n.color)}
                  strokeWidth={n.kind === "branch" ? 2.4 : 1.6}
                  strokeOpacity={0.7}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45 }}
                />
              );
            })}
          {/* red: conceptos relacionados (aparecen cuando los dos están abiertos) */}
          {links
            .filter(([a, b]) => open.has(a) && open.has(b))
            .map(([a, b]) => {
              const na = byId[a];
              const nb = byId[b];
              const ax = na.x + 10, ay = na.y + na.h / 2, by = nb.y + nb.h / 2;
              return (
                <motion.path
                  key={`x${a}${b}`}
                  d={`M${ax} ${ay} C${2} ${ay} ${2} ${by} ${ax} ${by}`}
                  fill="none"
                  stroke="rgb(var(--terra))"
                  strokeWidth={1.8}
                  strokeDasharray="5 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
              );
            })}
          <AnimatePresence>
            {nodes.out.filter(visible).map((n) => (
              <motion.foreignObject
                key={n.id}
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: `${n.x + n.w / 2}px ${n.y + n.h / 2}px`, overflow: "visible" }}
              >
                {n.kind === "leaf" ? (
                  <div className="flex h-full items-center rounded-xl px-2.5 py-1 text-[12px] leading-snug" style={{ background: `${n.color}1c`, boxShadow: `inset 0 0 0 1.5px ${n.color}66`, color: "rgb(var(--text))" }}>
                    <span>{n.text}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => tap(n)}
                    className="flex h-full w-full items-center justify-center rounded-full px-3 text-center font-semibold leading-tight text-white shadow-soft transition active:scale-95"
                    style={{ background: color(n.color), fontSize: n.kind === "center" ? 15 : 13, fontFamily: n.kind === "center" ? "var(--font-serif)" : undefined }}
                  >
                    <span className="line-clamp-2">{n.text}</span>
                    {!open.has(n.id) && (
                      <span className="ml-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/30 text-[11px] leading-none">+</span>
                    )}
                  </button>
                )}
              </motion.foreignObject>
            ))}
          </AnimatePresence>
        </svg>
      </div>
      <p className="mt-2 text-xs text-parchment-faint">
        {!centerOpen
          ? "Toca el tema del centro para abrir el mapa."
          : done
            ? "Mapa completo. Las líneas punteadas unen conceptos que se relacionan entre sí."
            : "Toca cada concepto para ver su explicación. Cuando abras dos conceptos relacionados, aparece una línea punteada entre ellos."}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {!done && (
          <Button variant="secondary" onClick={all}>
            <Eye size={16} /> Mostrar todo
          </Button>
        )}
        {open.size > 0 && (
          <Button variant="ghost" onClick={() => setOpen(new Set())}>
            <RotateCcw size={16} /> Empezar de nuevo
          </Button>
        )}
      </div>
    </div>
  );
}
