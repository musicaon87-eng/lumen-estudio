"use client";

import type { ComponentId } from "@/lib/taller/catalog";

const S = "rgb(var(--text))";
const SW = 2;

/**
 * Símbolos esquemáticos dibujados horizontalmente entre (−30, 0) y (30, 0).
 * Se colocan con <g transform="translate(x y) rotate(r)">.
 */
export function SymbolShape({ id, on = false, style = "iec" }: { id: ComponentId; on?: boolean; style?: "iec" | "ansi" }) {
  switch (id) {
    case "resistencia":
      return style === "ansi" ? (
        <path d="M-30 0 H-18 l3 -7 l6 14 l6 -14 l6 14 l6 -14 l6 14 l3 -7 H30" fill="none" stroke={S} strokeWidth={SW} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M-30 0 H-16 M16 0 H30" stroke={S} strokeWidth={SW} />
          <rect x={-16} y={-7} width={32} height={14} fill="none" stroke={S} strokeWidth={SW} />
        </g>
      );
    case "potenciometro":
      return (
        <g>
          <path d="M-30 0 H-16 M16 0 H30" stroke={S} strokeWidth={SW} />
          <rect x={-16} y={-7} width={32} height={14} fill="none" stroke={S} strokeWidth={SW} />
          <path d="M0 22 V9" stroke={S} strokeWidth={SW} />
          <path d="M-4 13 L0 7 L4 13 Z" fill={S} />
        </g>
      );
    case "led":
    case "diodo":
      return (
        <g>
          <path d="M-30 0 H-9 M9 0 H30" stroke={S} strokeWidth={SW} />
          <path d="M-9 -10 L9 0 L-9 10 Z" fill={id === "led" && on ? "rgba(224,56,58,0.85)" : "none"} stroke={S} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M9 -10 V10" stroke={S} strokeWidth={SW} />
          {id === "led" && (
            <g stroke={S} strokeWidth={1.4} fill={S}>
              <path d="M0 -12 L7 -21" />
              <path d="M7 -21 l-4 1 l2 -4 z" />
              <path d="M7 -10 L14 -19" />
              <path d="M14 -19 l-4 1 l2 -4 z" />
            </g>
          )}
        </g>
      );
    case "bateria":
      return (
        <g>
          <path d="M-30 0 H-4 M4 0 H30" stroke={S} strokeWidth={SW} />
          <path d="M-4 -14 V14" stroke={S} strokeWidth={SW} />
          <path d="M4 -7 V7" stroke={S} strokeWidth={SW + 2} />
          <text x={-10} y={-16} fontSize={11} fontWeight={700} fill={S} textAnchor="middle">
            +
          </text>
        </g>
      );
    case "interruptor":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" stroke={S} strokeWidth={SW} />
          <circle cx={-12} cy={0} r={2.5} fill={S} />
          <circle cx={12} cy={0} r={2.5} fill={S} />
          <path d={on ? "M-12 0 L12 -1" : "M-12 0 L10 -13"} stroke={S} strokeWidth={SW} strokeLinecap="round" />
        </g>
      );
    case "pulsador":
      return (
        <g>
          <path d="M-30 0 H-12 M12 0 H30" stroke={S} strokeWidth={SW} />
          <circle cx={-12} cy={0} r={2.5} fill={S} />
          <circle cx={12} cy={0} r={2.5} fill={S} />
          <path d={on ? "M-14 -3 H14" : "M-14 -10 H14"} stroke={S} strokeWidth={SW} />
          <path d={on ? "M0 -3 V-16 M-6 -16 H6" : "M0 -10 V-22 M-6 -22 H6"} stroke={S} strokeWidth={SW} />
        </g>
      );
    case "ceramico":
      return (
        <g>
          <path d="M-30 0 H-4 M4 0 H30" stroke={S} strokeWidth={SW} />
          <path d="M-4 -12 V12 M4 -12 V12" stroke={S} strokeWidth={SW + 0.5} />
        </g>
      );
    case "electrolitico":
      return (
        <g>
          <path d="M-30 0 H-4 M6 0 H30" stroke={S} strokeWidth={SW} />
          <path d="M-4 -12 V12" stroke={S} strokeWidth={SW + 0.5} />
          <path d="M8 -12 Q2 0 8 12" fill="none" stroke={S} strokeWidth={SW + 0.5} />
          <text x={-12} y={-14} fontSize={11} fontWeight={700} fill={S} textAnchor="middle">
            +
          </text>
        </g>
      );
    case "transistor":
      return (
        <g>
          <circle cx={4} cy={0} r={20} fill="none" stroke={S} strokeWidth={1.5} />
          <path d="M-30 0 H-4 M-4 -12 V12" stroke={S} strokeWidth={SW} />
          <path d="M-4 -6 L14 -18 V-30 M-4 6 L14 18 V30" stroke={S} strokeWidth={SW} fill="none" />
          <path d="M14 18 l-8 -1 l4 -6 z" fill={S} />
          <text x={-26} y={-6} fontSize={9} fill={S}>
            B
          </text>
          <text x={18} y={-24} fontSize={9} fill={S}>
            C
          </text>
          <text x={18} y={30} fontSize={9} fill={S}>
            E
          </text>
        </g>
      );
    case "zumbador":
      return (
        <g>
          <path d="M-30 0 H-10 M-10 0 V-8 M10 0 H30 M10 0 V-8" stroke={S} strokeWidth={SW} />
          <path d="M-14 -8 H14 A14 14 0 0 0 -14 -8 Z" fill="none" stroke={S} strokeWidth={SW} />
        </g>
      );
    case "portapilas":
      return (
        <g>
          <path d="M-30 0 H-14 M14 0 H30" stroke={S} strokeWidth={SW} />
          {[-14, -4, 6].map((x) => (
            <g key={x}>
              <path d={`M${x} -12 V12`} stroke={S} strokeWidth={SW} />
              <path d={`M${x + 5} -6 V6`} stroke={S} strokeWidth={SW + 2} />
            </g>
          ))}
          <text x={-20} y={-14} fontSize={11} fontWeight={700} fill={S} textAnchor="middle">
            +
          </text>
        </g>
      );
    case "ldr":
    case "termistor":
      return (
        <g>
          <path d="M-30 0 H-16 M16 0 H30" stroke={S} strokeWidth={SW} />
          <rect x={-16} y={-7} width={32} height={14} fill="none" stroke={S} strokeWidth={SW} />
          {id === "ldr" ? (
            <g stroke={S} strokeWidth={1.4} fill={S}>
              <path d="M-10 -24 L-3 -12" />
              <path d="M-3 -12 l-1 -4 l-3 2 z" />
              <path d="M2 -24 L9 -12" />
              <path d="M9 -12 l-1 -4 l-3 2 z" />
            </g>
          ) : (
            <g>
              <path d="M-18 12 L14 -12 H20" stroke={S} strokeWidth={1.4} fill="none" />
              <text x={14} y={22} fontSize={9} fill={S}>
                t°
              </text>
            </g>
          )}
        </g>
      );
    case "zener":
      return (
        <g>
          <path d="M-30 0 H-9 M9 0 H30" stroke={S} strokeWidth={SW} />
          <path d="M-9 -10 L9 0 L-9 10 Z" fill="none" stroke={S} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M14 -14 L9 -10 V10 L4 14" stroke={S} strokeWidth={SW} fill="none" />
        </g>
      );
    case "ledrgb":
      return (
        <g>
          {[-12, 0, 12].map((y, k) => (
            <g key={y} transform={`translate(0 ${y}) scale(0.5)`}>
              <path d="M-40 0 H-9 M9 0 H30" stroke={S} strokeWidth={SW * 1.6} />
              <path d="M-9 -10 L9 0 L-9 10 Z" fill={["rgba(224,56,58,0.8)", "rgba(47,164,90,0.8)", "rgba(47,111,214,0.8)"][k]} stroke={S} strokeWidth={SW * 1.6} />
              <path d="M9 -10 V10" stroke={S} strokeWidth={SW * 1.6} />
            </g>
          ))}
          <path d="M15 -12 V12 M15 0 H30" stroke={S} strokeWidth={SW} />
        </g>
      );
    case "motor":
      return (
        <g>
          <path d="M-30 0 H-13 M13 0 H30" stroke={S} strokeWidth={SW} />
          <circle cx={0} cy={0} r={13} fill="none" stroke={S} strokeWidth={SW} />
          <text x={0} y={5} textAnchor="middle" fontSize={14} fontWeight={700} fill={S}>
            M
          </text>
        </g>
      );
    case "fusible":
      return (
        <g>
          <path d="M-30 0 H30" stroke={S} strokeWidth={SW} />
          <rect x={-16} y={-7} width={32} height={14} fill="none" stroke={S} strokeWidth={SW} />
        </g>
      );
    case "rele":
      return (
        <g>
          <rect x={-28} y={-8} width={18} height={16} fill="none" stroke={S} strokeWidth={SW} />
          <path d="M-19 -8 L-12 8" stroke={S} strokeWidth={1.2} />
          <path d="M-10 0 H0" stroke={S} strokeWidth={1.2} strokeDasharray="2 2" />
          <circle cx={6} cy={6} r={2.2} fill={S} />
          <circle cx={26} cy={-6} r={2.2} fill={S} />
          <circle cx={26} cy={10} r={2.2} fill={S} />
          <path d={on ? "M6 6 L26 -5" : "M6 6 L26 10"} stroke={S} strokeWidth={SW} />
        </g>
      );
    case "ic555":
    case "ic7805":
    case "logica":
    case "lm358":
      return id === "lm358" ? (
        <g>
          <path d="M-18 -16 V16 L18 0 Z" fill="none" stroke={S} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-30 -8 H-18 M-30 8 H-18 M18 0 H30" stroke={S} strokeWidth={SW} />
          <text x={-13} y={-4} fontSize={10} fill={S}>
            −
          </text>
          <text x={-13} y={12} fontSize={10} fill={S}>
            +
          </text>
        </g>
      ) : id === "logica" ? (
        <g>
          <path d="M-14 -14 H2 A14 14 0 0 1 2 14 H-14 Z" fill="none" stroke={S} strokeWidth={SW} />
          <path d="M-30 -7 H-14 M-30 7 H-14 M16 0 H30" stroke={S} strokeWidth={SW} />
        </g>
      ) : (
        <g>
          <rect x={-22} y={-16} width={44} height={32} rx={3} fill="none" stroke={S} strokeWidth={SW} />
          <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight={700} fill={S}>
            {id === "ic555" ? "555" : "7805"}
          </text>
          <path d="M-30 0 H-22 M22 0 H30" stroke={S} strokeWidth={SW} />
        </g>
      );
    default:
      return <path d="M-30 0 H30" stroke={S} strokeWidth={SW} />;
  }
}

export function SymbolView({ id }: { id: ComponentId }) {
  if (id === "protoboard")
    return (
      <svg viewBox="0 0 200 110" className="h-auto w-full" role="img" aria-label="Protoboard en un esquema">
        <path d="M20 40 H180" stroke={S} strokeWidth={2} />
        <circle cx={60} cy={40} r={3} fill={S} />
        <circle cx={140} cy={40} r={3} fill={S} />
        <text x={100} y={78} textAnchor="middle" fontSize={11} fill="rgb(var(--text-dim))">
          Una columna conectada = un cable
        </text>
      </svg>
    );
  return (
    <svg viewBox="-60 -40 120 80" className="h-auto w-full" role="img" aria-label={`Símbolo esquemático: ${id}`}>
      <SymbolShape id={id} />
      {id === "resistencia" && (
        <g transform="translate(0 26) scale(0.7)">
          <SymbolShape id="resistencia" style="ansi" />
        </g>
      )}
    </svg>
  );
}
