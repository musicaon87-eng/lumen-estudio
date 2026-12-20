import type { TopicFormulario } from "./tipos";

/** Formulario de Química: fórmulas, constantes, unidades y consejos de cada tema. */
export const FORMULARIO_QUIMICA: Record<string, TopicFormulario> = {
  "qui-atomo": {
    formulas: [
      { f: "N = A − Z", name: "Neutrones del núcleo", vars: "N: neutrones · A: número másico (protones + neutrones) · Z: número atómico (protones)" },
      { f: "A = Z + N", name: "Número másico (el número del nombre: carbono-14 → A = 14)", vars: "A: número másico · Z: protones · N: neutrones" },
      { f: "e⁻ = Z − q", name: "Electrones de un átomo o ion", vars: "q: carga del ion (Mg²⁺: q = +2 → 10 e⁻ · S²⁻: q = −2 → 18 e⁻ · neutro: q = 0)" },
      { f: "M̄ = (m₁·%₁ + m₂·%₂ + …) / 100", name: "Masa atómica promedio de los isótopos", vars: "mᵢ: masa de cada isótopo (u) · %ᵢ: abundancia (%); las abundancias suman 100 %" },
      { f: "N.º de partículas = n · NA", name: "Pasar de moles a átomos (o al revés)", vars: "n: moles (mol) · NA: 6,022 × 10²³ /mol" },
      { f: "m(1 átomo) = M / NA", name: "Masa de un solo átomo", vars: "M: masa molar (g/mol) → resultado en g" },
      { f: "Máx. e⁻ en el nivel n = 2n²  ·  orbitales = n²", name: "Capacidad de cada nivel de energía", vars: "n = 3 → 18 e⁻ y 9 orbitales · n = 4 → 16 orbitales" },
      { f: "l = 0, 1, 2, 3 → s, p, d, f  ·  orbitales = 2l + 1", name: "Subniveles: s (2 e⁻), p (6 e⁻), d (10 e⁻), f (14 e⁻)", vars: "n = 3, l = 2 → 3d: 5 orbitales, 10 e⁻" },
      { f: "Eₙ = −13,6 / n² eV  ·  λ = hc / ΔE", name: "Modelo de Bohr (hidrógeno) y longitud de onda del fotón", vars: "n: nivel · ΔE: diferencia de energía (eV) · λ: longitud de onda (nm)" },
    ],
    constants: [
      { name: "Número de Avogadro (NA)", value: "6,022 × 10²³ partículas/mol" },
      { name: "hc (para fotones)", value: "1240 eV·nm" },
      { name: "Orden de llenado", value: "1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s…" },
      { name: "Gases nobles para abreviar", value: "[He] = 2 e⁻ · [Ne] = 10 · [Ar] = 18 · [Kr] = 36" },
      { name: "Masas molares frecuentes", value: "H = 1 · C = 12 · O = 16 · Na = 23 · Cl = 35,5 · Fe = 56 · Cu = 63,55 g/mol" },
      { name: "Excepción típica", value: "Cr = [Ar] 4s¹ 3d⁵ · Cu = [Ar] 4s¹ 3d¹⁰" },
    ],
    units: [
      { mag: "Masa atómica", unit: "u (unidad de masa atómica)", note: "Mismo número que la masa molar en g/mol: C = 12 u ↔ 12 g/mol." },
      { mag: "Cantidad de sustancia", unit: "mol", note: "1 mol = 6,022 × 10²³ partículas." },
      { mag: "Energía", unit: "eV (electronvoltio)", note: "1 eV = 1,602 × 10⁻¹⁹ J." },
      { mag: "Longitud de onda", unit: "nm", note: "1 nm = 10⁻⁹ m. Entre 400 y 700 nm es luz visible; menos es ultravioleta." },
    ],
    tips: [
      "Carga positiva = perdió electrones; carga negativa = ganó. Los protones nunca cambian.",
      "Los iones de transición pierden primero los electrones 4s: Fe²⁺ = [Ar] 3d⁶, no [Ar] 4s² 3d⁴.",
      "En isótopos, si te falta una abundancia: llama x a una y (100 − x) a la otra.",
      "Electrones de valencia = los del último nivel n (s + p): O = 2s² 2p⁴ → 6.",
    ],
  },

  "qui-tabla": {
    formulas: [
      { f: "Periodo = nivel n más alto ocupado", name: "Ubicar la fila de un elemento por su configuración", vars: "[Ne] 3s² 3p³ → n = 3 → periodo 3" },
      { f: "Grupo 1–2 = e⁻ de valencia  ·  Grupo 13–18 = e⁻ de valencia + 10", name: "Ubicar la columna (bloques s y p)", vars: "3s² 3p³ → 5 e⁻ de valencia → grupo 15 (fósforo)" },
      { f: "Radio atómico ↑ hacia abajo y hacia la izquierda", name: "Tendencia del tamaño", vars: "Li < Na < K · F < O < Mg < Na" },
      { f: "Electronegatividad y energía de ionización ↑ hacia arriba y a la derecha", name: "Tendencia de la atracción de electrones", vars: "F es el más electronegativo; Cl tiene más energía de ionización que Na" },
      { f: "Carga del ion: grupos 1, 2, 13 → +1, +2, +3  ·  grupos 15, 16, 17 → −3, −2, −1", name: "Ion más probable (para llegar a 8 e⁻ como un gas noble)", vars: "Ca → Ca²⁺ · O → O²⁻ · Br → Br⁻" },
      { f: "Aᵃ⁺ + Bᵇ⁻ → A_b B_a (se cruzan las cargas)", name: "Fórmula de un compuesto iónico", vars: "Al³⁺ + O²⁻ → Al₂O₃ · Na⁺ + S²⁻ → Na₂S · Ca²⁺ + Br⁻ → CaBr₂" },
      { f: "Δχ = |χA − χB|", name: "Tipo de enlace por diferencia de electronegatividad", vars: "Δχ > 1,7: iónico · 0,4 a 1,7: covalente polar · < 0,4: covalente apolar" },
      { f: "Isoelectrónicos: mayor Z → menor radio", name: "Comparar iones con los mismos electrones", vars: "Mg²⁺ < Na⁺ < F⁻ < O²⁻ (todos con 10 e⁻)" },
      { f: "Salto grande entre EIₖ y EIₖ₊₁ → k e⁻ de valencia", name: "Leer energías de ionización sucesivas", vars: "738, 1451, 7733 kJ/mol → salto tras la 2.ª → grupo 2 (Mg en el periodo 3)" },
    ],
    constants: [
      { name: "Electronegatividad (Pauling)", value: "F 3,98 · O 3,44 · Cl 3,16 · N 3,04 · Br 2,96 · C 2,55 · H 2,20 · Si 1,90 · Mg 1,31 · Ca 1,00 · Na 0,93 · K 0,82" },
      { name: "Familias", value: "Grupo 1: alcalinos · 2: alcalinotérreos · 17: halógenos (7 e⁻ de valencia) · 18: gases nobles" },
      { name: "Metaloides", value: "B, Si, Ge, As, Sb, Te (en la «escalera» entre metales y no metales)" },
      { name: "Radios del ejemplo (pm)", value: "Na 186 · Mg 160 · O 66 · F 64 · Na⁺ 102 · Cl⁻ 181" },
    ],
    units: [
      { mag: "Radio atómico o iónico", unit: "pm (picómetro)", note: "1 pm = 10⁻¹² m · 1 Å = 100 pm." },
      { mag: "Energía de ionización", unit: "kJ/mol", note: "Energía para quitar 1 mol de electrones." },
      { mag: "Electronegatividad", unit: "Sin unidad (escala de Pauling)", note: "Va de 0,7 (Cs) a 3,98 (F)." },
    ],
    tips: [
      "Un catión es más pequeño que su átomo (pierde una capa o repulsión); un anión es más grande.",
      "Excepciones de la energía de ionización: Mg > Al (el 3p está más apantallado) y N > O (2p³ semilleno es estable).",
      "Los gases nobles casi no forman enlaces: no se usan para comparar electronegatividad.",
      "La distancia entre dos iones vecinos es la suma de sus radios: Na⁺ + Cl⁻ = 102 + 181 = 283 pm.",
    ],
  },

  "qui-enlaces": {
    formulas: [
      { f: "Δχ > 1,7 iónico  ·  0,4–1,7 covalente polar  ·  < 0,4 apolar", name: "Clasificar un enlace por diferencia de electronegatividad", vars: "Na–Cl: 3,16 − 0,93 = 2,23 → iónico · Cl–Cl: 0 → apolar" },
      { f: "e⁻ totales = Σ e⁻ de valencia − carga del ion", name: "Electrones para la estructura de Lewis", vars: "H₂O = 2·1 + 6 = 8 · NH₄⁺ = 5 + 4 − 1 = 8 · SO₄²⁻ = 6 + 4·6 + 2 = 32" },
      { f: "2 dominios lineal 180° · 3 trigonal plana 120° · 4 tetraédrica 109,5° · 6 octaédrica 90°", name: "Geometría según los pares alrededor del átomo central (TRPECV)", vars: "CO₂ lineal · BF₃ trigonal plana · CH₄ tetraédrica · SF₆ octaédrica" },
      { f: "4 dominios con 1 par libre → piramidal (≈107°) · con 2 pares libres → angular (≈104,5°)", name: "Los pares libres cierran el ángulo", vars: "NH₃ piramidal · H₂O angular" },
      { f: "2 dominios → sp · 3 → sp² · 4 → sp³", name: "Hibridación del átomo central", vars: "C₂H₂ sp · C₂H₄ sp² · CH₄ sp³" },
      { f: "Simple = 1σ · doble = 1σ + 1π · triple = 1σ + 2π", name: "Contar enlaces σ y π", vars: "H–C≡C–H: 3σ y 2π" },
      { f: "CF = V − L − E/2", name: "Carga formal de un átomo en la estructura de Lewis", vars: "V: e⁻ de valencia · L: e⁻ libres (no enlazantes) · E: e⁻ compartidos" },
      { f: "ΔH = Σ E(enlaces rotos) − Σ E(enlaces formados)", name: "Entalpía de reacción con energías de enlace", vars: "E en kJ/mol · ΔH < 0: libera energía (exotérmica)" },
      { f: "% iónico = μ_exp / (e·d) × 100", name: "Carácter iónico de un enlace", vars: "μ_exp: momento dipolar (D) · e·d = 4,803 D/Å × d (Å)" },
      { f: "ΔHf = ΔHsub + EI + ½ΔHdis + AE + U", name: "Ciclo de Born–Haber (despeja U, la energía reticular)", vars: "NaCl: U = −411 − (107 + 496 + 122 − 349) = −787 kJ/mol" },
    ],
    constants: [
      { name: "Electrones de valencia", value: "H 1 · C 4 · N 5 · O 6 · S 6 · F y Cl 7" },
      { name: "Energías de enlace (kJ/mol)", value: "H–H 436 · Cl–Cl 243 · H–Cl 431 · C–H 413 · O–H 463 · O=O 498 · C=O 799 · N≡N 945" },
      { name: "e·d (carga del electrón × distancia)", value: "4,803 D por cada Å" },
      { name: "Electronegatividad (Pauling)", value: "F 3,98 · O 3,44 · Cl 3,16 · N 3,04 · C 2,55 · H 2,20 · Na 0,93" },
    ],
    units: [
      { mag: "Momento dipolar", unit: "D (debye)", note: "Mide qué tan separadas están las cargas." },
      { mag: "Longitud de enlace", unit: "pm o Å", note: "1 Å = 100 pm = 10⁻¹⁰ m: 127,4 pm = 1,274 Å." },
      { mag: "Energía de enlace y reticular", unit: "kJ/mol", note: "Romper enlaces cuesta energía (+); formarlos la libera (−)." },
    ],
    tips: [
      "Enlaces polares no implican molécula polar: si la forma es simétrica (CO₂, BF₃, CH₄, SF₆) los dipolos se cancelan.",
      "Hay puentes de hidrógeno solo si el H está unido a N, O o F; suben mucho el punto de ebullición (H₂O > H₂S).",
      "Orden de enlace mayor (triple > doble > simple) → enlace más corto y más fuerte.",
      "La energía reticular crece con la carga de los iones y baja con su tamaño: NaCl < LiF < MgO.",
    ],
  },

  "qui-estequiometria": {
    formulas: [
      { f: "n = m / M", name: "Pasar de gramos a moles", vars: "n: moles (mol) · m: masa (g) · M: masa molar (g/mol)" },
      { f: "m = n · M", name: "Pasar de moles a gramos", vars: "0,5 mol de NaCl × 58,5 g/mol = 29,25 g" },
      { f: "M = Σ (subíndice × masa atómica)", name: "Masa molar de un compuesto", vars: "H₂SO₄ = 2·1 + 32 + 4·16 = 98 g/mol" },
      { f: "N = n · NA", name: "Número de partículas (moléculas o átomos)", vars: "NA = 6,022 × 10²³ /mol" },
      { f: "n_B = n_A × (coef. B / coef. A)", name: "Puente entre dos sustancias de la ecuación balanceada", vars: "lo que buscas arriba, lo que tienes abajo" },
      { f: "Limitante: el de menor n / coeficiente", name: "Encontrar el reactivo limitante", vars: "2 H₂ + O₂: 10 g H₂ → 5/2 = 2,5 · 10 g O₂ → 0,3125/1 → limita el O₂" },
      { f: "% rendimiento = (real / teórico) × 100", name: "Rendimiento de una reacción", vars: "real y teórico en las mismas unidades (g o mol)" },
      { f: "% masa = (masa del elemento en 1 mol / M) × 100", name: "Composición porcentual (y pureza: masa pura / masa muestra × 100)", vars: "O en H₂O: 16/18 × 100 = 88,9 %" },
      { f: "C = n / V  ·  C₁V₁ = C₂V₂", name: "Molaridad y dilución", vars: "C: mol/L (M) · V: volumen en L (en la dilución basta que V₁ y V₂ tengan la misma unidad)" },
      { f: "% → g (base 100 g) → mol → ÷ el menor", name: "Fórmula empírica; molecular = empírica × (M real / M empírica)", vars: "40 % C, 6,7 % H, 53,3 % O → CH₂O; con M = 180 → C₆H₁₂O₆" },
      { f: "V = n · 22,4 L", name: "Volumen de un gas en condiciones normales (0 °C y 1 atm)", vars: "n: moles de gas" },
    ],
    constants: [
      { name: "Masas atómicas (g/mol)", value: "H 1 · C 12 · N 14 · O 16 · Na 23 · Mg 24,3 · Al 27 · S 32 · Cl 35,5 · Ca 40 · Fe 56 · Cu 63,5 · Zn 65" },
      { name: "Masas molares frecuentes", value: "H₂O 18 · CO₂ 44 · NH₃ 17 · NaCl 58,5 · NaOH 40 · CaCO₃ 100 · H₂SO₄ 98 g/mol" },
      { name: "Número de Avogadro (NA)", value: "6,022 × 10²³ /mol" },
      { name: "Volumen molar (0 °C y 1 atm)", value: "22,4 L/mol" },
    ],
    units: [
      { mag: "Cantidad", unit: "mol", note: "Los coeficientes de la ecuación son moles, no gramos." },
      { mag: "Masa molar", unit: "g/mol", note: "Mismo número que la masa atómica en u." },
      { mag: "Molaridad", unit: "M = mol/L", note: "1 L = 1000 mL: 250 mL = 0,250 L." },
      { mag: "Masa", unit: "g", note: "1 g = 1000 mg · 1 kg = 1000 g." },
    ],
    tips: [
      "Primero balancea la ecuación; sin eso las razones de moles están mal.",
      "Nunca compares gramos de sustancias distintas: pasa siempre por moles (g → mol → mol → g).",
      "Para pasar de gramos a moles se DIVIDE por M; si multiplicas, las unidades quedan g²/mol.",
      "En la fórmula empírica, si el cociente da ≈ 1,5 o 1,33, multiplica todo por 2 o 3 hasta tener enteros.",
    ],
  },

  "qui-gases": {
    formulas: [
      { f: "PV = nRT", name: "Ecuación de los gases ideales", vars: "P: presión (atm) · V: volumen (L) · n: moles (mol) · R: 0,082 atm·L/(mol·K) · T: temperatura (K)" },
      { f: "P₁V₁ / T₁ = P₂V₂ / T₂", name: "Ley combinada (misma cantidad de gas, cambian las condiciones)", vars: "T siempre en K; P y V en la misma unidad a ambos lados" },
      { f: "P₁V₁ = P₂V₂ · V₁/T₁ = V₂/T₂ · P₁/T₁ = P₂/T₂", name: "Boyle (T fija) · Charles (P fija) · Gay-Lussac (V fijo, recipiente rígido)", vars: "Casos particulares de la ley combinada" },
      { f: "V₁ / n₁ = V₂ / n₂", name: "Avogadro: a igual P y T, el volumen es proporcional a los moles", vars: "En reacciones entre gases, los volúmenes siguen los coeficientes" },
      { f: "M = mRT / (PV)  ·  d = PM / (RT)", name: "Masa molar y densidad de un gas", vars: "m: masa (g) · M: masa molar (g/mol) · d: densidad (g/L)" },
      { f: "P_total = P₁ + P₂ + …  ·  Pᵢ = xᵢ · P_total  ·  xᵢ = nᵢ / n_total", name: "Ley de Dalton (mezclas de gases)", vars: "Pᵢ: presión parcial · xᵢ: fracción molar (sin unidad)" },
      { f: "P_gas = P_total − P_vapor del agua", name: "Gas recogido sobre agua", vars: "A 25 °C, P_vapor = 0,0313 atm" },
      { f: "v₁ / v₂ = √(M₂ / M₁) = t₂ / t₁", name: "Ley de Graham (difusión y efusión)", vars: "v: rapidez · t: tiempo · M: masa molar; el más liviano es más rápido" },
    ],
    constants: [
      { name: "R (con atm y L)", value: "0,082 atm·L/(mol·K)" },
      { name: "R (en el SI)", value: "8,314 J/(mol·K) — úsala con Pa y m³" },
      { name: "Volumen molar", value: "22,4 L/mol a 0 °C y 1 atm · ≈ 24,6 L/mol a 27 °C (300 K) y 1 atm" },
      { name: "Presión de vapor del agua", value: "0,0313 atm a 25 °C" },
      { name: "Masas molares de gases", value: "H₂ 2 · He 4 · NH₃ 17 · N₂ 28 · O₂ 32 · CO₂ 44 · Cl₂ 71 g/mol" },
    ],
    units: [
      { mag: "Temperatura", unit: "K = °C + 273,15", note: "En los ejercicios se usa 273: 27 °C = 300 K." },
      { mag: "Presión", unit: "1 atm = 760 mmHg", note: "= 101 325 Pa ≈ 1,013 bar." },
      { mag: "Volumen", unit: "1 L = 1000 mL = 1 dm³", note: "1 m³ = 1000 L." },
      { mag: "Densidad de un gas", unit: "g/L", note: "Mucho menor que la de líquidos (g/mL)." },
    ],
    tips: [
      "La temperatura SIEMPRE en kelvin: pasar de 20 °C a 40 °C no duplica la temperatura (293 K → 313 K).",
      "Usa P en atm y V en litros con R = 0,082; si te dan mmHg o mL, conviértelos primero.",
      "Recipiente rígido = volumen constante; globo o pistón libre = presión constante.",
      "Si un gas se vuelve líquido (como el agua formada a temperatura ambiente), sus moles ya no cuentan para la presión.",
    ],
  },

  "qui-ph": {
    formulas: [
      { f: "pH = −log[H⁺]", name: "pH a partir de la concentración de H⁺", vars: "[H⁺]: concentración de iones hidrógeno (mol/L)" },
      { f: "[H⁺] = 10^(−pH)", name: "Concentración a partir del pH", vars: "pH 4,30 → [H⁺] = 10^(−4,30) = 5,01 × 10⁻⁵ M" },
      { f: "pOH = −log[OH⁻]  ·  pH + pOH = 14", name: "Para bases: calcula pOH y luego pH (a 25 °C)", vars: "[OH⁻]: concentración de iones hidróxido (mol/L)" },
      { f: "Kw = [H⁺]·[OH⁻] = 1,0 × 10⁻¹⁴", name: "Producto iónico del agua (25 °C); también Kw = Ka · Kb", vars: "Sirve para pasar de [OH⁻] a [H⁺]" },
      { f: "Ácido fuerte: [H⁺] = C · a  ·  Base fuerte: [OH⁻] = C · b", name: "Se disocian por completo", vars: "C: concentración (M) · a: H⁺ por fórmula (H₂SO₄: 2) · b: OH⁻ por fórmula (Ba(OH)₂: 2)" },
      { f: "[H⁺] ≈ √(Ka · C)  ·  [OH⁻] ≈ √(Kb · C)", name: "Ácido o base débil (aproximación)", vars: "Ka, Kb: constantes de acidez y basicidad · % ionización = [H⁺] / C × 100" },
      { f: "Ka = [H⁺]² / (C − [H⁺])", name: "Ka de un ácido débil a partir del pH medido", vars: "[H⁺] = 10^(−pH)" },
      { f: "Cₐ · Vₐ · a = C_b · V_b · b", name: "Neutralización y titulación (moles de H⁺ = moles de OH⁻)", vars: "a, b: H⁺ y OH⁻ por fórmula · V en la misma unidad a ambos lados" },
      { f: "pH = pKa + log([A⁻] / [HA])  ·  pKa = −log Ka", name: "Henderson–Hasselbalch (disoluciones tampón)", vars: "[A⁻]: base conjugada (sal) · [HA]: ácido débil" },
      { f: "C_exceso = (n_H⁺ − n_OH⁻) / (Vₐ + V_b)", name: "Mezcla de ácido fuerte y base fuerte", vars: "Lo que sobra se divide por el volumen TOTAL; si sobra OH⁻, calcula pOH" },
    ],
    constants: [
      { name: "Kw (25 °C)", value: "1,0 × 10⁻¹⁴" },
      { name: "Ácido acético", value: "Ka = 1,8 × 10⁻⁵ · pKa = 4,74" },
      { name: "Amoníaco", value: "Kb = 1,8 × 10⁻⁵" },
      { name: "Agua pura (25 °C)", value: "pH = 7 · [H⁺] = [OH⁻] = 10⁻⁷ M" },
      { name: "Ácidos y bases fuertes", value: "HCl, HNO₃, H₂SO₄ · NaOH, KOH, Ba(OH)₂" },
      { name: "Masas molares", value: "NaOH 40 · HCl 36,5 · Mg(OH)₂ 58 · Al(OH)₃ 78 g/mol" },
    ],
    units: [
      { mag: "Concentración", unit: "M = mol/L", note: "n = C · V con V en litros: 25 mL = 0,025 L." },
      { mag: "Atajo", unit: "M × mL = mmol", note: "0,1 M × 25 mL = 2,5 mmol (1 mmol = 10⁻³ mol)." },
      { mag: "pH y pOH", unit: "Sin unidad", note: "< 7 ácido · 7 neutro · > 7 básico (a 25 °C)." },
    ],
    tips: [
      "Cada unidad de pH es un factor 10: pH 3 es 100 veces más ácido que pH 5.",
      "Para una base calcula primero pOH con [OH⁻] y después pH = 14 − pOH.",
      "Cuenta cuántos H⁺ u OH⁻ libera cada fórmula: H₂SO₄ da 2 H⁺ y Ba(OH)₂ da 2 OH⁻.",
      "Al mezclar disoluciones, los volúmenes se suman antes de calcular la concentración final.",
    ],
  },
};
