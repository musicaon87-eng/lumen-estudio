"use client";

import { createContext, useContext, type SVGProps } from "react";

/**
 * Biblioteca de símbolos esquemáticos para la guía «Cómo leer un diagrama».
 * Cada símbolo se dibuja en coordenadas locales: los de dos patas van de (−30, 0) a (30, 0).
 * Los transistores tienen B en (−30, 0), C/D en (14, −30) y E/S en (14, 30).
 * Usan `currentColor`, así el contenedor decide el color (normal o resaltado).
 */
export type SymKey =
  | "resistencia" | "potenciometro" | "ldr" | "termistor"
  | "capacitor" | "capacitor-pol" | "capacitor-var" | "bobina" | "transformador" | "cristal"
  | "diodo" | "zener" | "led" | "fotodiodo" | "npn" | "pnp" | "nmos"
  | "fusible" | "spst" | "spdt" | "pulsador" | "rele" | "bobina-rele" | "contacto-no"
  | "motor" | "zumbador" | "altavoz" | "microfono" | "lampara"
  | "bateria" | "fuente-dc" | "fuente-ac" | "tierra" | "chasis" | "amperimetro" | "voltimetro"
  | "ic555" | "opamp" | "regulador" | "and" | "or" | "not" | "nand" | "nor" | "xor" | "terminal";

export type SymStyle = "iec" | "ansi";

/** Giro aplicado al símbolo: los textos internos se contrarrotan para quedar derechos. */
const RotCtx = createContext(0);

function Txt({ x = 0, y = 0, children, ...rest }: SVGProps<SVGTextElement> & { x?: number; y?: number }) {
  const rot = useContext(RotCtx);
  return (
    <text x={x} y={y} transform={rot ? `rotate(${-rot} ${x} ${Number(y) - 4})` : undefined} {...rest}>
      {children}
    </text>
  );
}

const W = 2;
const line = { stroke: "currentColor", strokeWidth: W, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const };
const fillC = { fill: "currentColor" };

function Body({ style }: { style: SymStyle }) {
  return style === "ansi" ? (
    <path d="M-30 0 H-18 l3 -7 l6 14 l6 -14 l6 14 l6 -14 l6 14 l3 -7 H30" {...line} />
  ) : (
    <g>
      <path d="M-30 0 H-16 M16 0 H30" {...line} />
      <rect x={-16} y={-7} width={32} height={14} {...line} />
    </g>
  );
}

function ArrowHead({ x, y, ang }: { x: number; y: number; ang: number }) {
  return <path d="M0 0 L-6 -3 L-6 3 Z" transform={`translate(${x} ${y}) rotate(${ang})`} {...fillC} />;
}

/** Dos flechas paralelas (luz entrando o saliendo). */
function LightArrows({ out, x = 0, y = -14 }: { out: boolean; x?: number; y?: number }) {
  // dirección: hacia arriba-derecha (sale) o hacia abajo-izquierda (entra)
  const segs = [
    [x - 4, y],
    [x + 4, y + 2],
  ];
  return (
    <g>
      {segs.map(([sx, sy], i) =>
        out ? (
          <g key={i}>
            <path d={`M${sx} ${sy} l7 -9`} {...line} strokeWidth={1.4} />
            <ArrowHead x={sx + 7} y={sy - 9} ang={-52} />
          </g>
        ) : (
          <g key={i}>
            <path d={`M${sx + 7} ${sy - 11} l-6 8`} {...line} strokeWidth={1.4} />
            <ArrowHead x={sx + 1} y={sy - 3} ang={128} />
          </g>
        ),
      )}
    </g>
  );
}

function Diode({ bar = "plain" }: { bar?: "plain" | "zener" }) {
  return (
    <g>
      <path d="M-30 0 H-9 M9 0 H30" {...line} />
      <path d="M-9 -10 L9 0 L-9 10 Z" {...line} />
      {bar === "zener" ? <path d="M5 -13 L9 -10 V10 L13 13" {...line} /> : <path d="M9 -10 V10" {...line} />}
    </g>
  );
}

function Bjt({ pnp }: { pnp?: boolean }) {
  return (
    <g>
      <circle cx={6} cy={0} r={19} {...line} strokeWidth={1.4} />
      <path d="M-30 0 H-4 M-4 -11 V11" {...line} />
      <path d="M-4 -5 L14 -16 V-30 M-4 5 L14 16 V30" {...line} />
      {pnp ? <ArrowHead x={1} y={7} ang={212} /> : <ArrowHead x={12} y={15} ang={32} />}
      <Txt x={-27} y={-5} fontSize={8} {...fillC}>B</Txt>
      <Txt x={18} y={-22} fontSize={8} {...fillC}>{pnp ? "E" : "C"}</Txt>
      <Txt x={18} y={28} fontSize={8} {...fillC}>{pnp ? "C" : "E"}</Txt>
    </g>
  );
}

function GateBody({ k, style }: { k: "and" | "or" | "not" | "nand" | "nor" | "xor"; style: SymStyle }) {
  const neg = k === "nand" || k === "nor" || k === "not";
  if (style === "iec") {
    const label = { and: "&", nand: "&", or: "≥1", nor: "≥1", not: "1", xor: "=1" }[k];
    return (
      <g>
        {k === "not" ? <path d="M-30 0 H-14" {...line} /> : <path d="M-30 -7 H-14 M-30 7 H-14" {...line} />}
        <rect x={-14} y={-16} width={28} height={32} {...line} />
        <Txt x={0} y={5} fontSize={12} fontWeight={700} textAnchor="middle" {...fillC}>{label}</Txt>
        {neg ? <circle cx={17} cy={0} r={3} {...line} /> : null}
        <path d={neg ? "M20 0 H30" : "M14 0 H30"} {...line} />
      </g>
    );
  }
  if (k === "not")
    return (
      <g>
        <path d="M-30 0 H-14 M16 0 H30" {...line} />
        <path d="M-14 -12 L10 0 L-14 12 Z" {...line} />
        <circle cx={13} cy={0} r={3} {...line} />
      </g>
    );
  const isOr = k === "or" || k === "nor" || k === "xor";
  return (
    <g>
      <path d={isOr ? (k === "xor" ? "M-30 -7 H-19 M-30 7 H-19" : "M-30 -7 H-15 M-30 7 H-15") : "M-30 -7 H-16 M-30 7 H-16"} {...line} />
      {isOr ? <path d="M-18 -14 Q2 -14 14 0 Q2 14 -18 14 Q-10 0 -18 -14 Z" {...line} /> : <path d="M-16 -14 H0 A14 14 0 0 1 0 14 H-16 Z" {...line} />}
      {k === "xor" ? <path d="M-23 -14 Q-15 0 -23 14" {...line} /> : null}
      {neg ? <circle cx={17} cy={0} r={3} {...line} /> : null}
      <path d={neg ? "M20 0 H30" : "M14 0 H30"} {...line} />
    </g>
  );
}

function Block({ title, pins }: { title: string; pins: { x: number; y: number; t: string; a?: "start" | "end" | "middle" }[] }) {
  return (
    <g>
      <rect x={-22} y={-26} width={44} height={52} rx={3} {...line} />
      <Txt x={0} y={4} fontSize={10} fontWeight={700} textAnchor="middle" {...fillC}>{title}</Txt>
      {pins.map((p, i) => (
        <Txt key={i} x={p.x} y={p.y} fontSize={6.5} textAnchor={p.a ?? "middle"} {...fillC} opacity={0.8}>{p.t}</Txt>
      ))}
    </g>
  );
}

export function SymbolGlyph({ k, style = "iec", on = false, rot = 0 }: { k: SymKey; style?: SymStyle; on?: boolean; rot?: number }) {
  return (
    <RotCtx.Provider value={rot}>
      <Glyph k={k} style={style} on={on} />
    </RotCtx.Provider>
  );
}

function Glyph({ k, style, on }: { k: SymKey; style: SymStyle; on: boolean }) {
  switch (k) {
    case "resistencia":
      return <Body style={style} />;
    case "potenciometro":
      return (
        <g>
          <Body style={style} />
          <path d="M0 30 V11" {...line} />
          <ArrowHead x={0} y={9} ang={-90} />
        </g>
      );
    case "ldr":
      return (
        <g>
          <Body style={style} />
          <g transform="translate(-6 -2)"><LightArrows out={false} /></g>
        </g>
      );
    case "termistor":
      return (
        <g>
          <Body style={style} />
          <path d="M-20 14 H-14 L14 -14" {...line} strokeWidth={1.4} />
          <Txt x={10} y={20} fontSize={8} {...fillC}>−t°</Txt>
        </g>
      );
    case "capacitor":
      return <path d="M-30 0 H-4 M4 0 H30 M-4 -12 V12 M4 -12 V12" {...line} />;
    case "capacitor-pol":
      return style === "ansi" ? (
        <g>
          <path d="M-30 0 H-4 M6 0 H30 M-4 -12 V12" {...line} />
          <path d="M8 -12 Q2 0 8 12" {...line} />
          <Txt x={-13} y={-13} fontSize={11} fontWeight={700} textAnchor="middle" {...fillC}>+</Txt>
        </g>
      ) : (
        <g>
          <path d="M-30 0 H-7 M7 0 H30" {...line} />
          <rect x={-7} y={-12} width={4} height={24} {...line} />
          <rect x={3} y={-12} width={4} height={24} {...fillC} />
          <Txt x={-15} y={-13} fontSize={11} fontWeight={700} textAnchor="middle" {...fillC}>+</Txt>
        </g>
      );
    case "capacitor-var":
      return (
        <g>
          <path d="M-30 0 H-4 M4 0 H30 M-4 -12 V12 M4 -12 V12" {...line} />
          <path d="M-14 12 L12 -12" {...line} strokeWidth={1.4} />
          <ArrowHead x={13} y={-13} ang={-43} />
        </g>
      );
    case "bobina":
      return <path d="M-30 0 H-16 a4 4 0 0 1 8 0 a4 4 0 0 1 8 0 a4 4 0 0 1 8 0 a4 4 0 0 1 8 0 H30" {...line} />;
    case "transformador":
      return (
        <g>
          <path d="M-30 -20 H-8 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 a5 5 0 0 1 0 10 H-30" {...line} />
          <path d="M30 -20 H8 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 H30" {...line} />
          <path d="M-1.5 -22 V22 M1.5 -22 V22" {...line} />
        </g>
      );
    case "cristal":
      return (
        <g>
          <path d="M-30 0 H-10 M10 0 H30 M-10 -12 V12 M10 -12 V12" {...line} />
          <rect x={-5} y={-9} width={10} height={18} {...line} />
        </g>
      );
    case "diodo":
      return <Diode />;
    case "zener":
      return <Diode bar="zener" />;
    case "led":
      return (
        <g>
          <path d="M-30 0 H-9 M9 0 H30" {...line} />
          <path d="M-9 -10 L9 0 L-9 10 Z" {...line} fill={on ? "rgba(224,56,58,0.85)" : "none"} />
          <path d="M9 -10 V10" {...line} />
          <g transform="translate(2 -1)"><LightArrows out /></g>
        </g>
      );
    case "fotodiodo":
      return (
        <g>
          <Diode />
          <g transform="translate(-4 -2)"><LightArrows out={false} /></g>
        </g>
      );
    case "npn":
      return <Bjt />;
    case "pnp":
      return <Bjt pnp />;
    case "nmos":
      return (
        <g>
          <circle cx={6} cy={0} r={19} {...line} strokeWidth={1.4} />
          <path d="M-30 0 H-7 M-7 -12 V12" {...line} />
          <path d="M0 -14 V-8 M0 -3 V3 M0 8 V14" {...line} strokeWidth={2.6} />
          <path d="M0 -11 H14 V-30 M0 11 H14 V30 M14 11 V0 H4" {...line} />
          <ArrowHead x={3} y={0} ang={180} />
          <Txt x={-27} y={-5} fontSize={8} {...fillC}>G</Txt>
          <Txt x={18} y={-22} fontSize={8} {...fillC}>D</Txt>
          <Txt x={18} y={28} fontSize={8} {...fillC}>S</Txt>
        </g>
      );
    case "fusible":
      return style === "ansi" ? (
        <g>
          <path d="M-30 0 H-14 M14 0 H30" {...line} />
          <path d="M-14 0 C-7 -13 0 -13 0 0 C0 13 7 13 14 0" {...line} />
        </g>
      ) : (
        <g>
          <path d="M-30 0 H30" {...line} />
          <rect x={-14} y={-6} width={28} height={12} {...line} />
        </g>
      );
    case "spst":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <circle cx={-12} cy={0} r={2.5} {...fillC} />
          <circle cx={12} cy={0} r={2.5} {...fillC} />
          <path d={on ? "M-12 0 L12 -1" : "M-12 0 L10 -13"} {...line} />
        </g>
      );
    case "spdt":
      return (
        <g>
          <path d="M-30 0 H-12 M12 -12 H30 M12 12 H30" {...line} />
          <circle cx={-12} cy={0} r={2.5} {...fillC} />
          <circle cx={12} cy={-12} r={2.5} {...fillC} />
          <circle cx={12} cy={12} r={2.5} {...fillC} />
          <path d={on ? "M-12 0 L11 10" : "M-12 0 L11 -10"} {...line} />
        </g>
      );
    case "pulsador":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <circle cx={-12} cy={0} r={2.5} {...fillC} />
          <circle cx={12} cy={0} r={2.5} {...fillC} />
          <path d={on ? "M-14 -3 H14 M0 -3 V-16 M-6 -16 H6" : "M-14 -10 H14 M0 -10 V-22 M-6 -22 H6"} {...line} />
        </g>
      );
    case "rele":
      return (
        <g>
          <g transform="translate(-14 0) scale(0.55)">
            <path d="M-30 0 H-12 M12 0 H30" {...line} />
            <rect x={-12} y={-9} width={24} height={18} {...line} />
          </g>
          <path d="M-14 -6 V-16 H14 V-8" {...line} strokeDasharray="3 3" strokeWidth={1.3} />
          <g transform="translate(14 4) scale(0.55)">
            <path d="M-30 0 H-12 M12 0 H30" {...line} />
            <path d={on ? "M-12 0 L12 -1" : "M-12 0 L10 -13"} {...line} />
          </g>
        </g>
      );
    case "bobina-rele":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <rect x={-12} y={-9} width={24} height={18} {...line} />
          <path d="M-12 9 L12 -9" {...line} strokeWidth={1} opacity={0.5} />
        </g>
      );
    case "contacto-no":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <path d={on ? "M-12 0 L12 -1" : "M-12 0 L10 -13"} {...line} />
          <path d="M12 0 V-6" {...line} />
        </g>
      );
    case "motor":
      return (
        <g>
          <path d="M-30 0 H-14 M14 0 H30" {...line} />
          <circle r={14} {...line} />
          <Txt x={0} y={5} fontSize={14} fontWeight={700} textAnchor="middle" {...fillC}>M</Txt>
        </g>
      );
    case "zumbador":
      return (
        <g>
          <path d="M-30 0 H-10 V-6 M30 0 H10 V-6" {...line} />
          <path d="M-14 -6 H14 A14 14 0 0 0 -14 -6 Z" {...line} />
        </g>
      );
    case "altavoz":
      return (
        <g>
          <path d="M-30 -5 H-10 M-30 5 H-10" {...line} />
          <rect x={-10} y={-8} width={7} height={16} {...line} />
          <path d="M-3 -8 L10 -18 V18 L-3 8" {...line} />
        </g>
      );
    case "microfono":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <circle r={11} {...line} />
          <path d="M-11 -11 V11" {...line} />
        </g>
      );
    case "lampara":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" {...line} />
          <circle r={12} {...line} fill={on ? "rgba(255,200,60,0.6)" : "none"} />
          <path d="M-8.5 -8.5 L8.5 8.5 M-8.5 8.5 L8.5 -8.5" {...line} />
        </g>
      );
    case "bateria":
      return (
        <g>
          <path d="M-30 0 H-4 M4 0 H30 M-4 -14 V14" {...line} />
          <path d="M4 -7 V7" {...line} strokeWidth={4} />
          <Txt x={-11} y={-16} fontSize={11} fontWeight={700} textAnchor="middle" {...fillC}>+</Txt>
        </g>
      );
    case "fuente-dc":
      return (
        <g>
          <path d="M-30 0 H-14 M14 0 H30" {...line} />
          <circle r={14} {...line} />
          <Txt x={-6} y={4} fontSize={11} fontWeight={700} textAnchor="middle" {...fillC}>+</Txt>
          <Txt x={6} y={4} fontSize={12} fontWeight={700} textAnchor="middle" {...fillC}>−</Txt>
        </g>
      );
    case "fuente-ac":
      return (
        <g>
          <path d="M-30 0 H-14 M14 0 H30" {...line} />
          <circle r={14} {...line} />
          <path d="M-8 0 C-5 -9 -1 -9 0 0 C1 9 5 9 8 0" {...line} />
        </g>
      );
    case "tierra":
      return <path d="M0 -16 V0 M-12 0 H12 M-8 5 H8 M-4 10 H4" {...line} />;
    case "chasis":
      return <path d="M0 -16 V0 M-12 0 H12 M-12 0 l-5 8 M-2 0 l-5 8 M8 0 l-5 8" {...line} />;
    case "amperimetro":
    case "voltimetro":
      return (
        <g>
          <path d="M-30 0 H-13 M13 0 H30" {...line} />
          <circle r={13} {...line} />
          <Txt x={0} y={5} fontSize={13} fontWeight={700} textAnchor="middle" {...fillC}>{k === "amperimetro" ? "A" : "V"}</Txt>
        </g>
      );
    case "ic555":
      return (
        <Block
          title="555"
          pins={[
            { x: -19, y: -15, t: "1 GND", a: "start" },
            { x: -19, y: -5, t: "2 TRIG", a: "start" },
            { x: -19, y: 14, t: "3 OUT", a: "start" },
            { x: -19, y: 23, t: "4 RST", a: "start" },
            { x: 19, y: 23, t: "5 CTRL", a: "end" },
            { x: 19, y: 14, t: "6 THR", a: "end" },
            { x: 19, y: -5, t: "7 DIS", a: "end" },
            { x: 19, y: -15, t: "8 VCC", a: "end" },
          ]}
        />
      );
    case "regulador":
      return (
        <g>
          <path d="M-30 -6 H-22 M22 -6 H30 M0 26 V32" {...line} />
          <rect x={-22} y={-20} width={44} height={46} rx={3} {...line} />
          <Txt x={0} y={2} fontSize={10} fontWeight={700} textAnchor="middle" {...fillC}>7805</Txt>
          <Txt x={-19} y={-9} fontSize={6.5} {...fillC}>IN</Txt>
          <Txt x={19} y={-9} fontSize={6.5} textAnchor="end" {...fillC}>OUT</Txt>
          <Txt x={0} y={22} fontSize={6.5} textAnchor="middle" {...fillC}>GND</Txt>
        </g>
      );
    case "opamp":
      return (
        <g>
          <path d="M-30 -12 H-20 M-30 12 H-20 M24 0 H30" {...line} />
          <path d="M-20 -24 L24 0 L-20 24 Z" {...line} />
          <Txt x={-15} y={-8} fontSize={11} fontWeight={700} {...fillC}>−</Txt>
          <Txt x={-15} y={16} fontSize={11} fontWeight={700} {...fillC}>+</Txt>
        </g>
      );
    case "and":
    case "or":
    case "not":
    case "nand":
    case "nor":
    case "xor":
      return <GateBody k={k} style={style} />;
    case "terminal":
      return <circle r={4} {...line} fill="rgb(var(--surface))" />;
    default:
      return <path d="M-30 0 H30" {...line} />;
  }
}

/** Símbolo suelto dentro de su propio SVG (para la galería). */
export function SymbolTile({ k, style, on, className }: { k: SymKey; style: SymStyle; on?: boolean; className?: string }) {
  const tall = k === "transformador" || k === "npn" || k === "pnp" || k === "nmos" || k === "ic555" || k === "regulador" || k === "opamp";
  return (
    <svg viewBox={tall ? "-42 -36 84 72" : "-42 -28 84 56"} className={className ?? "h-16 w-full"} role="img" aria-hidden>
      <SymbolGlyph k={k} style={style} on={on} />
    </svg>
  );
}
