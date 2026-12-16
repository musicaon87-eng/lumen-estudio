"use client";

import type { ReactNode } from "react";
import { REF_LETTERS, VALUE_LABELS } from "@/lib/data/taller/diagramas-simbolos";
import { SymbolGlyph } from "./SymbolLib";

const T = "rgb(var(--text))";
const D = "rgb(var(--text-dim))";
const A = "rgb(var(--accent-deep))";
const ln = { stroke: T, strokeWidth: 2, fill: "none", strokeLinecap: "round" as const };

function Tip({ n, title, children, pic }: { n: number; title: string; children: ReactNode; pic?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-4">
      <p className="flex items-center gap-2 font-semibold">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm text-on-accent">{n}</span>
        {title}
      </p>
      {pic && <div className="mt-3 rounded-xl bg-ink/60 p-2">{pic}</div>}
      <div className="mt-3 text-sm leading-relaxed text-parchment-dim">{children}</div>
    </div>
  );
}

export function ReadingTips() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Tip
        n={1}
        title="Nodo con punto = conexión"
        pic={
          <svg viewBox="0 0 260 80" className="h-auto w-full" role="img" aria-label="Nodo con punto y cruce sin punto">
            <path d="M15 40 H105 M60 10 V70" {...ln} />
            <circle cx={60} cy={40} r={4} fill={A} />
            <text x={60} y={78} fontSize={10} textAnchor="middle" fill={A} fontWeight={700}>conectados</text>
            <path d="M155 40 H245 M200 10 V70" {...ln} />
            <text x={200} y={78} fontSize={10} textAnchor="middle" fill="rgb(var(--terra-deep))" fontWeight={700}>NO conectados</text>
          </svg>
        }
      >
        Cuando tres o más cables se unen y hay un <b className="text-parchment">punto</b>, están conectados (es un nodo). Si dos cables se cruzan <b className="text-parchment">sin punto</b>, solo pasan uno sobre otro: no hay contacto.
      </Tip>
      <Tip
        n={2}
        title="Uniones en T, no en cruz"
        pic={
          <svg viewBox="0 0 260 80" className="h-auto w-full" role="img" aria-label="Unión desplazada">
            <path d="M15 40 H105 M50 10 V40 M70 40 V70" {...ln} />
            <circle cx={50} cy={40} r={4} fill={A} />
            <circle cx={70} cy={40} r={4} fill={A} />
            <text x={60} y={78} fontSize={10} textAnchor="middle" fill={A} fontWeight={700}>claro</text>
            <path d="M155 40 H245 M200 10 V70" {...ln} />
            <circle cx={200} cy={40} r={4} fill={T} />
            <text x={200} y={78} fontSize={10} textAnchor="middle" fill={D}>se presta a dudas</text>
          </svg>
        }
      >
        Los buenos planos evitan que cuatro cables se junten en un mismo punto: separan la unión en dos «T». Así un punto mal impreso no cambia el circuito.
      </Tip>
      <Tip n={3} title="Referencias: letra + número">
        Cada componente tiene un nombre único (R1, C2, Q1…). La letra dice el tipo y el número lo distingue. Si una pieza aparece en dos lugares (la bobina y el contacto de un relé), ambos llevan la <b className="text-parchment">misma referencia</b>.
        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3">
          {REF_LETTERS.map(([k, v]) => (
            <span key={k} className="text-xs">
              <b className="font-mono text-accent-deep">{k}</b> {v}
            </span>
          ))}
        </div>
      </Tip>
      <Tip n={4} title="Cómo se escriben los valores">
        En los planos la coma se reemplaza por la letra del múltiplo, para que no se pierda al imprimir:
        <div className="mt-2 space-y-1">
          {VALUE_LABELS.map(([k, v]) => (
            <p key={k} className="text-xs">
              <b className="inline-block min-w-[64px] font-mono text-accent-deep">{k}</b> {v}
            </p>
          ))}
        </div>
      </Tip>
      <Tip
        n={5}
        title="Arriba +, abajo tierra, de izquierda a derecha"
        pic={
          <svg viewBox="0 0 260 90" className="h-auto w-full" role="img" aria-label="Orden de un plano">
            <path d="M20 16 H240" {...ln} stroke={A} />
            <text x={244} y={20} fontSize={10} fill={A}>+V</text>
            <path d="M20 74 H240" {...ln} />
            <g transform="translate(130 74)" style={{ color: T }}><SymbolGlyph k="tierra" /></g>
            <path d="M40 45 H220" stroke={D} strokeWidth={1.5} strokeDasharray="4 4" />
            <path d="M214 41 L222 45 L214 49 Z" fill={D} />
            <text x={30} y={40} fontSize={9.5} fill={D}>entrada</text>
            <text x={230} y={40} fontSize={9.5} fill={D} textAnchor="end">salida</text>
          </svg>
        }
      >
        Casi todos los planos ponen la alimentación positiva arriba, la tierra abajo, y la señal avanza de izquierda (entrada) a derecha (salida). Lee siguiendo ese orden.
      </Tip>
      <Tip
        n={6}
        title="Todas las tierras están unidas"
        pic={
          <svg viewBox="0 0 260 70" className="h-auto w-full" role="img" aria-label="Varias tierras">
            {[50, 130, 210].map((x) => (
              <g key={x}>
                <path d={`M${x} 10 V36`} {...ln} />
                <g transform={`translate(${x} 52)`} style={{ color: T }}><SymbolGlyph k="tierra" /></g>
              </g>
            ))}
            <path d="M50 64 H210" stroke={A} strokeWidth={1.5} strokeDasharray="3 4" />
            <text x={130} y={68} fontSize={9} textAnchor="middle" fill={A} dy={-2}>mismo nodo (0 V)</text>
          </svg>
        }
      >
        Para no llenar el dibujo de cables, se pone el símbolo de tierra donde haga falta. Aunque estén lejos, <b className="text-parchment">todos son el mismo punto</b> de 0 V. Igual pasa con etiquetas como VCC o +5V.
      </Tip>
      <Tip
        n={7}
        title="Línea punteada = unión mecánica"
        pic={
          <svg viewBox="0 0 260 60" className="h-auto w-full" role="img" aria-label="Relé con línea punteada">
            <g transform="translate(130 32) scale(2.4)" style={{ color: T }}>
              <SymbolGlyph k="rele" />
            </g>
          </svg>
        }
      >
        Una línea discontinua no lleva corriente: indica que dos partes se mueven juntas (la bobina de un relé y su contacto, o un potenciómetro doble).
      </Tip>
      <Tip n={8} title="Integrados: lee el número de cada pata">
        En el plano, las patas de un integrado se dibujan donde convenga, no en su orden físico. Guíate por el <b className="text-parchment">número</b> (1, 2, 3…) o el nombre (VCC, OUT) escrito junto a cada pata, y busca el pinout en la hoja de datos. Muchas veces la alimentación del integrado ni se dibuja.
      </Tip>
    </div>
  );
}
