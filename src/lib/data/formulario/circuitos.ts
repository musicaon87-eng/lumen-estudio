import type { TopicFormulario } from "./tipos";

/** Formulario de Circuitos: lo que hace falta a mano para resolver los ejercicios de cada tema. */
export const FORMULARIO_CIRCUITOS: Record<string, TopicFormulario> = {
  "cir-magnitudes": {
    formulas: [
      { f: "I = Q / t", name: "Corriente: carga que pasa por segundo", vars: "I: corriente (A) · Q: carga (C) · t: tiempo (s)" },
      { f: "P = V · I", name: "Potencia eléctrica", vars: "P: potencia (W) · V: voltaje (V) · I: corriente (A)" },
      { f: "E = P · t", name: "Energía consumida", vars: "E: energía (J si t en s; kWh si P en kW y t en h) · P: potencia · t: tiempo" },
      { f: "W = Q · V", name: "Trabajo para mover una carga entre dos puntos", vars: "W: trabajo (J) · Q: carga (C) · V: diferencia de potencial (V)" },
      { f: "Q = n · e", name: "Carga de n electrones", vars: "n: número de electrones · e: carga elemental (C)" },
      { f: "η = P_útil / P_absorbida", name: "Rendimiento (eficiencia)", vars: "η: rendimiento (× 100 para %) · P_útil y P_absorbida (W) · pérdidas = P_absorbida − P_útil" },
      { f: "R = ρ · L / A,  A = π · d² / 4", name: "Resistencia de un cable", vars: "ρ: resistividad (Ω·m) · L: longitud (m) · A: sección (m²) · d: diámetro (m)" },
      { f: "E_batería = capacidad · V", name: "Energía de una batería", vars: "capacidad (Ah) · V: voltaje (V) → E (Wh); Q (C) = Ah × 3600" },
    ],
    constants: [
      { name: "Carga elemental e", value: "1,6 × 10⁻¹⁹ C" },
      { name: "Electrones en 1 C", value: "≈ 6,25 × 10¹⁸" },
      { name: "Resistividad del cobre", value: "1,68 × 10⁻⁸ Ω·m" },
      { name: "Resistividad del aluminio", value: "2,82 × 10⁻⁸ Ω·m" },
      { name: "Resistividad del nicromo", value: "1,1 × 10⁻⁶ Ω·m" },
    ],
    units: [
      { mag: "Prefijos", unit: "k = 10³ · M = 10⁶ · m = 10⁻³ · µ = 10⁻⁶ · n = 10⁻⁹", note: "2500 mA = 2,5 A · 4,7 kΩ = 4700 Ω" },
      { mag: "Energía", unit: "1 kWh = 3,6 × 10⁶ J", note: "1 Wh = 3600 J" },
      { mag: "Carga de batería", unit: "1 Ah = 3600 C", note: "1 mAh = 3,6 C" },
      { mag: "Sección", unit: "1 mm² = 10⁻⁶ m²", note: "Pasa la sección a m² antes de usar ρ en Ω·m" },
      { mag: "Tiempo", unit: "1 h = 3600 s · 1 min = 60 s" },
    ],
    tips: [
      "Revisa las unidades del resultado: V/I da ohms, V·I da watts.",
      "Para el costo de energía usa kW y horas: kWh × precio.",
      "Al duplicar el diámetro de un cable, la sección se multiplica por 4 y la resistencia baja a la cuarta parte.",
      "Si hay ida y vuelta, la longitud del cable es el doble de la distancia.",
    ],
  },

  "cir-ohm": {
    formulas: [
      { f: "V = I · R", name: "Ley de Ohm", vars: "V: voltaje (V) · I: corriente (A) · R: resistencia (Ω)" },
      { f: "I = V / R  ·  R = V / I", name: "Despejes de la ley de Ohm", vars: "Tapa en el triángulo V / (I·R) la magnitud que buscas" },
      { f: "P = V · I = I² · R = V² / R", name: "Potencia disipada en una resistencia", vars: "P: potencia (W) · elige la forma con los datos que tienes" },
      { f: "I_máx = √(P / R)  ·  V_máx = √(P · R)", name: "Límites de una resistencia por su potencia nominal", vars: "P: potencia nominal (W) · R (Ω)" },
      { f: "R = (V_fuente − V_LED) / I", name: "Resistencia para limitar un LED", vars: "V_LED: caída del LED (V) · I: corriente deseada (A)" },
      { f: "R = R₀ · (1 + α · ΔT)", name: "Resistencia con la temperatura", vars: "R₀: resistencia inicial (Ω) · α: coeficiente (1/°C) · ΔT: cambio de temperatura (°C)" },
      { f: "I = E / (R + r)  ·  V_bornes = E − I · r", name: "Fuente real con resistencia interna", vars: "E: fem (V) · r: resistencia interna (Ω) · R: carga (Ω)" },
      { f: "P_máx = E² / (4 · r)  con  R = r", name: "Máxima transferencia de potencia", vars: "La carga recibe la potencia máxima cuando R iguala a r" },
    ],
    constants: [
      { name: "Coeficiente α del cobre", value: "≈ 0,0039 /°C" },
      { name: "Potencias nominales comerciales", value: "0,25 W · 0,5 W · 1 W · 2 W · 5 W" },
      { name: "Caída típica de un LED", value: "≈ 2 V (rojo) con 20 mA" },
    ],
    units: [
      { mag: "Corriente", unit: "1 A = 1000 mA · 1 mA = 1000 µA", note: "Calcula en A y al final pasa a mA (× 1000)" },
      { mag: "Resistencia", unit: "1 kΩ = 1000 Ω · 1 MΩ = 10⁶ Ω" },
      { mag: "Combinaciones útiles", unit: "V / kΩ = mA · mA × kΩ = V", note: "Atajo: 5 V / 1 kΩ = 5 mA" },
      { mag: "Energía", unit: "E (J) = P (W) × t (s)" },
    ],
    tips: [
      "Si triplicas V con R fija, la potencia se multiplica por 9 (P ∝ V²).",
      "Elige siempre la potencia nominal comercial inmediatamente mayor a la calculada.",
      "Con R constante, la corriente es proporcional al voltaje: usa una regla de tres.",
      "Un cortocircuito es R ≈ 0: la corriente solo la limita la resistencia interna.",
    ],
  },

  "cir-serie-paralelo": {
    formulas: [
      { f: "R_eq = R₁ + R₂ + … + Rₙ", name: "Resistencias en serie", vars: "Misma corriente en todas; los voltajes se suman" },
      { f: "1 / R_eq = 1 / R₁ + 1 / R₂ + … + 1 / Rₙ", name: "Resistencias en paralelo", vars: "Mismo voltaje en todas; las corrientes se suman" },
      { f: "R_eq = R₁ · R₂ / (R₁ + R₂)", name: "Dos resistencias en paralelo (producto / suma)", vars: "R₁, R₂ (Ω)" },
      { f: "R_eq = R / n", name: "n resistencias iguales en paralelo", vars: "R: valor de cada una (Ω) · n: cantidad" },
      { f: "V₂ = V · R₂ / (R₁ + R₂)", name: "Divisor de voltaje (serie)", vars: "V: voltaje total (V) · V₂: voltaje en R₂" },
      { f: "I₁ = I · R₂ / (R₁ + R₂)", name: "Divisor de corriente (dos ramas en paralelo)", vars: "I: corriente total (A) · I₁: corriente por R₁ (usa la OTRA resistencia arriba)" },
      { f: "R₁ / R₂ = R₃ / R₄", name: "Puente de Wheatstone equilibrado", vars: "Si se cumple, no pasa corriente por el galvanómetro" },
    ],
    constants: [
      { name: "Proporción áurea φ (escalera infinita)", value: "(1 + √5) / 2 ≈ 1,618" },
      { name: "Instalación doméstica", value: "Todo en paralelo: mismo voltaje en cada enchufe" },
    ],
    units: [
      { mag: "Resistencia", unit: "1 kΩ = 1000 Ω", note: "Puedes sumar en kΩ si todas están en kΩ" },
      { mag: "Corriente", unit: "1 A = 1000 mA" },
      { mag: "Notación", unit: "R₁ ∥ R₂", note: "Significa R₁ en paralelo con R₂" },
    ],
    tips: [
      "En paralelo, R_eq siempre es menor que la resistencia más pequeña; en serie, mayor que la más grande.",
      "En circuitos mixtos, reduce de adentro hacia afuera: primero los paralelos internos, luego las series.",
      "Para volver atrás: con la corriente total halla los voltajes de cada bloque y luego las corrientes de cada rama.",
      "La resistencia de mayor valor se lleva el mayor voltaje en serie y la menor corriente en paralelo.",
    ],
  },

  "cir-kirchhoff": {
    formulas: [
      { f: "Σ I_entran = Σ I_salen", name: "Ley de nodos (LCK)", vars: "I: corrientes (A) en un mismo nodo" },
      { f: "Σ V_malla = 0", name: "Ley de mallas (LVK)", vars: "Subidas (fuente de − a +) con signo +; caídas I·R con signo −" },
      { f: "Ecuaciones de nodos = n − 1  ·  de mallas = b − n + 1", name: "Número de ecuaciones independientes", vars: "n: número de nodos · b: número de ramas" },
      { f: "V_A = Σ(Eₖ / Rₖ) / Σ(1 / Rₖ)", name: "Nodo único (Millman): tensión de un nodo unido a varias ramas", vars: "Eₖ: fuente de cada rama (0 si es solo una resistencia a tierra) · Rₖ: resistencia de la rama (Ω)" },
      { f: "Iₖ = (Eₖ − V_A) / Rₖ", name: "Corriente de cada rama hacia el nodo A", vars: "Positiva si va hacia A; negativa si sale de A" },
      { f: "V_R compartida = (I₁ − I₂) · R", name: "Caída en una resistencia compartida por dos mallas", vars: "I₁, I₂: corrientes de malla en el mismo sentido (A)" },
      { f: "Σ P_fuentes = Σ I² · R", name: "Balance de potencias (comprobación)", vars: "P de una fuente = E · I (negativa si absorbe)" },
    ],
    constants: [
      { name: "Signo negativo en un resultado", value: "La corriente real va en sentido contrario al supuesto" },
      { name: "Fuente que absorbe potencia", value: "Se está cargando (por ejemplo, una batería)" },
    ],
    units: [
      { mag: "Corriente", unit: "A · mA", note: "Si las R están en kΩ y las V en V, las corrientes salen en mA" },
      { mag: "Potencia", unit: "W = V · A" },
    ],
    tips: [
      "Elige el sentido de las corrientes al principio y no lo cambies; el signo del resultado te dirá el real.",
      "Escribe primero LCK (n − 1 ecuaciones) y completa con LVK hasta tener tantas ecuaciones como incógnitas.",
      "Recorre cada malla en el mismo sentido (por ejemplo, horario) y aplica los signos con cuidado.",
      "Comprueba al final: lo que entra al nodo = lo que sale, y la potencia de las fuentes = la disipada.",
    ],
  },

  "cir-rc": {
    formulas: [
      { f: "C = Q / V", name: "Capacidad de un capacitor", vars: "C: capacidad (F) · Q: carga (C) · V: voltaje (V)" },
      { f: "τ = R · C", name: "Constante de tiempo", vars: "τ: tiempo (s) · R: resistencia (Ω) · C: capacidad (F)" },
      { f: "V_C(t) = V₀ · (1 − e^(−t/τ))", name: "Carga desde 0 V", vars: "V₀: voltaje de la fuente (V) · t: tiempo (s)" },
      { f: "V_C(t) = V₀ · e^(−t/τ)", name: "Descarga", vars: "V₀: voltaje inicial del capacitor (V)" },
      { f: "V(t) = V_final + (V_inicial − V_final) · e^(−t/τ)", name: "Caso general (capacitor que ya tenía carga)", vars: "V_inicial, V_final: voltajes al inicio y al final (V)" },
      { f: "I(t) = (V₀ / R) · e^(−t/τ)", name: "Corriente durante la carga", vars: "V₀ / R: corriente inicial (A); al final I = 0" },
      { f: "t = τ · ln(V₀ / (V₀ − V))  ·  descarga: t = τ · ln(V₀ / V)", name: "Tiempo para llegar a un voltaje V", vars: "ln: logaritmo natural" },
      { f: "E = ½ · C · V²", name: "Energía almacenada", vars: "E: energía (J) · C (F) · V (V)" },
      { f: "Paralelo: C = C₁ + C₂  ·  Serie: 1/C = 1/C₁ + 1/C₂", name: "Capacitores combinados (al revés que las resistencias)", vars: "En serie todos tienen la misma carga Q" },
    ],
    constants: [
      { name: "Número e", value: "≈ 2,718" },
      { name: "Carga en 1τ · 2τ · 3τ · 4τ · 5τ", value: "63,2 % · 86,5 % · 95,0 % · 98,2 % · 99,3 %" },
      { name: "Lo que queda al descargar en 1τ · 2τ · 3τ", value: "36,8 % · 13,5 % · 5,0 %" },
      { name: "50 % de carga", value: "t = τ · ln 2 ≈ 0,69τ" },
      { name: "90 % · 99 % de carga", value: "t = τ · ln 10 ≈ 2,3τ · t = τ · ln 100 ≈ 4,6τ" },
    ],
    units: [
      { mag: "Capacidad", unit: "1 µF = 10⁻⁶ F · 1 nF = 10⁻⁹ F · 1 pF = 10⁻¹² F", note: "1000 nF = 1 µF" },
      { mag: "Constante de tiempo", unit: "Ω · F = s", note: "kΩ · µF = ms" },
      { mag: "Carga", unit: "1 mC = 10⁻³ C · 1 µC = 10⁻⁶ C", note: "µF · V = µC" },
      { mag: "Energía", unit: "1 mJ = 10⁻³ J" },
    ],
    tips: [
      "Pasa siempre los µF a faradios (× 10⁻⁶) antes de calcular τ, o usa el atajo kΩ · µF = ms.",
      "Un capacitor cargado en corriente continua se comporta como un circuito abierto: I = 0.",
      "Se considera cargado (o descargado) después de unos 5τ.",
      "Si hay varias resistencias, usa la resistencia equivalente que «ve» el capacitor (Thévenin).",
      "Al cargarlo con una resistencia, se pierde en ella la misma energía que queda almacenada (½CV²).",
    ],
  },
};
