"use client";

import type { ReactNode } from "react";
import { PeriodicTable } from "./PeriodicTable";

/*
 * Apoyos visuales que se muestran debajo de la teoría en los temas que los necesitan:
 * tabla periódica, prefijos del SI, reglas de derivación, escalas, etc.
 */

function Table({ title, hint, head, rows, color }: { title: string; hint?: string; head: string[]; rows: (string | ReactNode)[][]; color?: string }) {
  return (
    <div className="card overflow-hidden p-4">
      <p className="font-serif text-xl leading-tight">{title}</p>
      {hint && <p className="mt-1 text-sm text-parchment-dim">{hint}</p>}
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i} className="border-b border-line px-3 py-2 text-left text-xs font-bold uppercase tracking-wide" style={{ color: color ?? "rgb(var(--accent-deep))" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={i % 2 ? "bg-surface-2/50" : undefined}>
                {r.map((c, j) => (
                  <td key={j} className="px-3 py-2 align-top">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const PREFIJOS = (
  <Table
    title="Prefijos del Sistema Internacional"
    hint="Cada prefijo multiplica la unidad. Para convertir, cambia el prefijo por su potencia de 10: 4,7 kΩ = 4,7 × 10³ Ω = 4700 Ω."
    head={["Prefijo", "Símbolo", "Vale", "Ejemplo"]}
    rows={[
      ["giga", "G", "10⁹ = 1 000 000 000", "2 GHz (procesador)"],
      ["mega", "M", "10⁶ = 1 000 000", "1 MΩ"],
      ["kilo", "k", "10³ = 1000", "4,7 kΩ · 3 km"],
      ["— (unidad)", "", "1", "1 m · 1 A · 1 V"],
      ["centi", "c", "10⁻² = 0,01", "25 cm"],
      ["mili", "m", "10⁻³ = 0,001", "20 mA · 5 ms"],
      ["micro", "µ", "10⁻⁶ = 0,000 001", "100 µF"],
      ["nano", "n", "10⁻⁹", "10 nF · 650 nm (luz roja)"],
      ["pico", "p", "10⁻¹²", "22 pF"],
    ]}
  />
);

const APOYOS: Record<string, ReactNode> = {
  "qui-atomo": (
    <PeriodicTable
      title="Busca cualquier átomo"
      hint="Toca un elemento: Z te dice cuántos protones (y electrones, si es neutro) tiene, y con la masa ves cuántos neutrones tiene el isótopo más común."
    />
  ),
  "qui-tabla": (
    <PeriodicTable
      initialMode="grupos"
      title="La tabla periódica, en vivo"
      hint="Cambia de vista: en «Grupos y periodos» cada columna tiene su color; en «Electronegatividad» y «Tamaño del átomo» ves las tendencias de la teoría con colores."
    />
  ),
  "qui-enlaces": (
    <PeriodicTable
      initialMode="electronegatividad"
      compare
      title="Compáralos en la tabla periódica"
      hint="Toca dos elementos (por ejemplo Na y Cl, o H y O). Según la diferencia de electronegatividad te digo si el enlace es iónico, covalente polar, covalente no polar o metálico."
    />
  ),
  "qui-estequiometria": (
    <PeriodicTable
      title="Masas molares"
      hint="Toca un elemento para ver su masa molar en g/mol. Para una molécula se suman: H₂O = 2 × 1,008 + 15,999 ≈ 18 g/mol."
    />
  ),
  "qui-gases": (
    <Table
      title="Unidades que más se usan con gases"
      hint="En PV = nRT con R = 0,082 la presión va en atm, el volumen en litros y la temperatura siempre en kelvin."
      head={["Magnitud", "Unidad para R = 0,082", "Conversión"]}
      rows={[
        ["Presión P", "atm", "1 atm = 760 mmHg = 101 325 Pa"],
        ["Volumen V", "L", "1 L = 1000 mL = 1 dm³"],
        ["Temperatura T", "K", "K = °C + 273,15"],
        ["Cantidad n", "mol", "n = masa / masa molar"],
      ]}
    />
  ),
  "qui-ph": (
    <Table
      title="La escala de pH con ejemplos"
      hint="Cada unidad de pH es 10 veces más (o menos) ácida: pH 3 es 100 veces más ácido que pH 5."
      head={["pH", "[H⁺] (mol/L)", "Ejemplo", "Tipo"]}
      rows={[
        ["1", "10⁻¹", "Jugo gástrico", "Muy ácido"],
        ["2", "10⁻²", "Limón", "Ácido"],
        ["3", "10⁻³", "Vinagre", "Ácido"],
        ["7", "10⁻⁷", "Agua pura (25 °C)", "Neutro"],
        ["8,3", "≈ 5 × 10⁻⁹", "Bicarbonato", "Básico"],
        ["10", "10⁻¹⁰", "Jabón", "Básico"],
        ["13", "10⁻¹³", "Lejía", "Muy básico"],
      ]}
    />
  ),
  "fis-unidades": PREFIJOS,
  "cir-magnitudes": PREFIJOS,
  "cir-rc": (
    <Table
      title="Cuánto se carga el capacitor"
      hint="τ = R·C. En cada τ se completa una parte de lo que falta, por eso la carga se frena. En la práctica, a las 5τ ya está cargado."
      head={["Tiempo", "Carga (% de la tensión final)", "Descarga (% que queda)"]}
      rows={[
        ["1τ", "63,2 %", "36,8 %"],
        ["2τ", "86,5 %", "13,5 %"],
        ["3τ", "95,0 %", "5,0 %"],
        ["4τ", "98,2 %", "1,8 %"],
        ["5τ", "99,3 %", "0,7 %"],
      ]}
    />
  ),
  "calc-reglas": (
    <Table
      title="Reglas de derivación"
      hint="Con estas pocas reglas derivas casi cualquier función. c es una constante y u, v son funciones de x."
      head={["Función", "Derivada", "Ejemplo"]}
      rows={[
        ["c", "0", "(7)' = 0"],
        ["xⁿ", "n·xⁿ⁻¹", "(x³)' = 3x²"],
        ["c·u", "c·u'", "(5x²)' = 10x"],
        ["u + v", "u' + v'", "(x² + 3x)' = 2x + 3"],
        ["u·v", "u'·v + u·v'", "(x·sen x)' = sen x + x·cos x"],
        ["u / v", "(u'·v − u·v') / v²", "(1/x)' = −1/x²"],
        ["f(g(x))", "f'(g(x))·g'(x)", "((2x+1)³)' = 6(2x+1)²"],
        ["sen x · cos x · eˣ · ln x", "cos x · −sen x · eˣ · 1/x", ""],
      ]}
    />
  ),
  "calc-integrales": (
    <Table
      title="Antiderivadas básicas"
      hint="Integrar es deshacer la derivada. Comprueba siempre derivando tu resultado. (+ C es la constante.)"
      head={["Función", "Antiderivada", "Comprobación"]}
      rows={[
        ["xⁿ (n ≠ −1)", "xⁿ⁺¹ / (n + 1) + C", "(x³/3)' = x²"],
        ["1/x", "ln|x| + C", "(ln x)' = 1/x"],
        ["eˣ", "eˣ + C", "(eˣ)' = eˣ"],
        ["cos x", "sen x + C", "(sen x)' = cos x"],
        ["sen x", "−cos x + C", "(−cos x)' = sen x"],
      ]}
    />
  ),
  "dib-escalas": (
    <Table
      title="Escalas normalizadas"
      hint="Medida en el papel = medida real × escala. Las de reducción achican; las de ampliación agrandan piezas pequeñas."
      head={["Tipo", "Escalas", "100 mm reales se dibujan…"]}
      rows={[
        ["Ampliación", "2:1 · 5:1 · 10:1", "200 · 500 · 1000 mm"],
        ["Natural", "1:1", "100 mm"],
        ["Reducción", "1:2 · 1:5 · 1:10", "50 · 20 · 10 mm"],
        ["Reducción", "1:20 · 1:50 · 1:100", "5 · 2 · 1 mm"],
      ]}
    />
  ),
  "dib-lineas": (
    <Table
      title="Tipos de línea y para qué se usan"
      head={["Línea", "Aspecto", "Uso"]}
      rows={[
        ["Continua gruesa", "━━━━━", "Aristas y contornos visibles"],
        ["Continua fina", "─────", "Cotas, líneas auxiliares y rayados"],
        ["Discontinua", "– – – –", "Aristas ocultas"],
        ["Trazo y punto fina", "—·—·—", "Ejes de simetría y centros"],
      ]}
    />
  ),
  "ing-past-perfect": (
    <Table
      title="Verbos irregulares que más se usan en ingeniería"
      hint="El present perfect usa have/has + la 3.ª columna (participio)."
      head={["Base", "Pasado", "Participio", "Español"]}
      rows={[
        ["be", "was / were", "been", "ser / estar"],
        ["build", "built", "built", "construir"],
        ["choose", "chose", "chosen", "elegir"],
        ["do", "did", "done", "hacer"],
        ["find", "found", "found", "encontrar"],
        ["get", "got", "got / gotten", "obtener"],
        ["give", "gave", "given", "dar"],
        ["go", "went", "gone", "ir"],
        ["make", "made", "made", "hacer, fabricar"],
        ["run", "ran", "run", "funcionar, correr"],
        ["send", "sent", "sent", "enviar"],
        ["take", "took", "taken", "tomar"],
        ["write", "wrote", "written", "escribir"],
      ]}
    />
  ),
  "ing-comparatives": (
    <Table
      title="Cómo comparar"
      hint="Con dos cosas: comparativo (than). Con tres o más: superlativo (the)."
      head={["Adjetivo", "Comparativo", "Superlativo"]}
      rows={[
        ["fast (corto)", "faster than", "the fastest"],
        ["heavy (termina en -y)", "heavier than", "the heaviest"],
        ["efficient (largo)", "more efficient than", "the most efficient"],
        ["good (irregular)", "better than", "the best"],
        ["bad (irregular)", "worse than", "the worst"],
        ["far (irregular)", "farther than", "the farthest"],
      ]}
    />
  ),
};

/** Apoyo visual del tema (si tiene). */
export function TopicSupport({ topicId }: { topicId: string }) {
  const node = APOYOS[topicId];
  if (!node) return null;
  return <div className="mt-6">{node}</div>;
}
