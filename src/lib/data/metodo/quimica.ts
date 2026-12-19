import type { TopicMethod } from "./tipos";

export const METODO_QUIMICA: Record<string, TopicMethod> = {
  "qui-atomo": {
    terms: [
      { term: "Número atómico (Z)", def: "Cantidad de protones del núcleo. Identifica al elemento: todo átomo con Z = 6 es carbono." },
      { term: "Número másico (A)", def: "Suma de protones y neutrones del núcleo. Los neutrones se calculan como A − Z." },
      { term: "Ion", def: "Átomo con carga eléctrica porque ganó o perdió electrones; el número de protones no cambia." },
      { term: "Anión", def: "Ion negativo: ganó electrones. Ej.: Cl⁻ tiene un electrón más que protones." },
      { term: "Catión", def: "Ion positivo: perdió electrones. Ej.: Na⁺ tiene un electrón menos que protones." },
      { term: "Isótopo", def: "Átomos del mismo elemento (igual Z) con distinto número de neutrones, por eso tienen distinta A. Ej.: C-12 y C-14." },
    ],
    keys: ["protones", "neutrones", "electrones", "iones", "aniones", "cationes"],
    questions: [
      "¿Por qué el número de protones define qué elemento es y no los neutrones?",
      "Si un átomo gana electrones, ¿por qué queda con carga negativa?",
      "¿Un ion puede cambiar su número de protones?",
      "¿Cómo puede haber dos átomos del mismo elemento con distinta masa?",
    ],
    why: {
      origin: "Viene de experimentos de fines del siglo XIX e inicios del XX: Thomson descubrió el electrón (1897), Rutherford el núcleo y Chadwick el neutrón.",
      why: "Los protones (+) atraen a los electrones (−); cuando sus cantidades son iguales, las cargas se cancelan y el átomo es neutro.",
      useFor: "Sirve para entender iones en soluciones, enlaces químicos, datación con carbono-14 y el funcionamiento de baterías.",
    },
    challenge: "El cloro-37 tiene Z = 17. ¿Cuántos neutrones tiene y cuántos electrones tiene el ion Cl⁻?",
    challengeAnswer: "Neutrones = 37 − 17 = 20. El Cl⁻ ganó un electrón: 17 + 1 = 18 electrones.",
    move: "Arma un átomo sobre la mesa: monedas grandes como protones, monedas pequeñas como neutrones (al centro) y clips como electrones alrededor. Construye un átomo neutro y luego quita o agrega clips para formar un catión y un anión.",
    draw: "Dibuja el modelo de un átomo de litio (Z = 3, A = 7): núcleo con 3 protones y 4 neutrones, y 3 electrones en órbitas. Al lado dibuja el Li⁺ y anota qué cambió.",
  },

  "qui-tabla": {
    terms: [
      { term: "Grupo", def: "Columna vertical de la tabla. Sus elementos tienen los mismos electrones de valencia y propiedades químicas parecidas." },
      { term: "Periodo", def: "Fila horizontal de la tabla. Indica cuántos niveles de energía (capas) tienen los electrones del átomo." },
      { term: "Electrones de valencia", def: "Electrones de la capa más externa; son los que participan en los enlaces químicos." },
      { term: "Radio atómico", def: "Tamaño del átomo. Aumenta al bajar en un grupo (más capas) y al ir hacia la izquierda en un periodo." },
      { term: "Electronegatividad", def: "Capacidad de un átomo para atraer electrones de un enlace. Aumenta hacia arriba y a la derecha; el flúor es el máximo." },
    ],
    keys: ["grupos", "periodos", "valencia", "radio", "electronegatividad", "flúor"],
    questions: [
      "¿Por qué los elementos de una misma columna se comportan parecido?",
      "Si bajar en un grupo agrega capas, ¿por qué el átomo se hace más grande?",
      "¿Por qué el radio disminuye hacia la derecha si hay más electrones?",
      "¿Por qué el flúor atrae electrones más que cualquier otro elemento?",
    ],
    why: {
      origin: "Mendeléiev ordenó los elementos en 1869 por masa y propiedades, dejando huecos para elementos aún no descubiertos que luego se encontraron.",
      why: "Las propiedades se repiten porque dependen de la configuración de los electrones de valencia, que se repite en cada periodo.",
      useFor: "Permite predecir qué tipo de enlace formarán dos elementos, su reactividad y su tamaño sin memorizar cada elemento.",
    },
    challenge: "Ordena Na, K y Cl de mayor a menor radio atómico. ¿Cuál de los tres es el más electronegativo?",
    challengeAnswer: "Radio: K > Na > Cl. El más electronegativo es el Cl (está más arriba y a la derecha).",
    move: "Usa tus brazos como flechas de tendencia: señala hacia abajo y a la izquierda mientras dices «radio crece», y hacia arriba y a la derecha diciendo «electronegatividad crece». Repítelo 5 veces cada vez más rápido.",
    draw: "Dibuja un rectángulo que represente la tabla periódica. Traza una flecha roja hacia abajo-izquierda (radio) y una azul hacia arriba-derecha (electronegatividad). Marca con una estrella la posición del flúor.",
  },

  "qui-enlaces": {
    terms: [
      { term: "Enlace iónico", def: "Unión por transferencia de electrones entre un metal y un no metal; se forman iones que se atraen. Ej.: NaCl." },
      { term: "Enlace covalente", def: "Unión en la que dos no metales comparten pares de electrones. Ej.: H₂O, Cl₂, CH₄." },
      { term: "Covalente polar", def: "Enlace covalente donde los electrones se comparten de forma desigual porque un átomo es más electronegativo. Ej.: O−H." },
      { term: "Covalente apolar", def: "Enlace covalente con reparto igual de electrones, típico entre átomos iguales. Ej.: Cl₂, O₂." },
      { term: "Enlace metálico", def: "Cationes metálicos rodeados de un «mar» de electrones deslocalizados; explica la conductividad y el brillo de los metales." },
    ],
    keys: ["iónico", "covalente", "metálico", "transferencia", "compartición", "polar"],
    questions: [
      "¿Por qué un metal le cede electrones a un no metal en vez de compartirlos?",
      "¿Qué hace que un enlace covalente sea polar o apolar?",
      "¿Por qué el agua es polar si sus átomos comparten electrones?",
      "¿Cómo es que los electrones de un metal pueden moverse libremente?",
    ],
    why: {
      origin: "Lewis propuso en 1916 que los átomos se unen compartiendo o transfiriendo electrones para completar su capa externa (regla del octeto).",
      why: "Los átomos se unen porque así alcanzan una configuración de menor energía, más estable que estando separados.",
      useFor: "Explica por qué la sal se disuelve en agua, por qué el cobre conduce electricidad y por qué el aceite no se mezcla con agua.",
    },
    challenge: "Clasifica el enlace en: KBr, CH₄ y un cable de cobre (Cu).",
    challengeAnswer: "KBr: iónico (metal + no metal). CH₄: covalente (no metales). Cu: metálico.",
    move: "Con un compañero o con dos objetos: para el iónico, pasa un lápiz de una mano a la otra persona (transferencia); para el covalente, sostengan el lápiz entre los dos (compartición). Para el polar, uno tira un poco más fuerte.",
    draw: "Dibuja tres cuadros: en el primero un Na⁺ y un Cl⁻ con una flecha de electrón entre ellos; en el segundo dos H unidos a un O con pares compartidos; en el tercero esferas + rodeadas de puntos (mar de electrones).",
  },

  "qui-estequiometria": {
    terms: [
      { term: "Mol", def: "Cantidad de sustancia que contiene 6.022 × 10²³ partículas (número de Avogadro)." },
      { term: "Masa molar (M)", def: "Masa de 1 mol de una sustancia en g/mol. Se suma desde la tabla periódica: H₂O = 2(1) + 16 = 18 g/mol." },
      { term: "Ecuación balanceada", def: "Ecuación con la misma cantidad de átomos de cada elemento a ambos lados; sus coeficientes dan proporciones en moles." },
      { term: "Razón estequiométrica", def: "Cociente entre coeficientes de la ecuación que convierte moles de una sustancia en moles de otra." },
      { term: "Reactivo limitante", def: "Reactivo que se agota primero y determina la cantidad máxima de producto que se puede formar." },
    ],
    keys: ["reactivo", "producto", "moles", "gramos", "balanceada", "coeficientes"],
    questions: [
      "¿Por qué los coeficientes indican moles y no gramos?",
      "¿Por qué siempre hay que pasar por moles en vez de convertir gramos directamente?",
      "¿Cómo sé cuál reactivo se va a acabar primero?",
      "¿Qué pasa con el reactivo que sobra al final de la reacción?",
    ],
    challenge: "Con H = 1 y O = 16: ¿cuántos gramos de agua se forman con 4 g de H₂ y oxígeno en exceso? (2H₂ + O₂ → 2H₂O)",
    challengeAnswer: "4 g ÷ 2 g/mol = 2 mol H₂ → 2 mol H₂O → 2 × 18 g/mol = 36 g de agua.",
    move: "Haz «sándwiches» estequiométricos con objetos: si 1 sándwich = 2 panes + 1 queso, junta 7 panes y 3 quesos y arma todos los que puedas. Identifica qué ingrediente fue el limitante y cuánto sobró.",
    draw: "Dibuja el camino de conversión como un diagrama de flechas: [gramos A] → ÷ M → [moles A] → × razón → [moles B] → × M → [gramos B]. Escribe sobre cada flecha la operación.",
  },

  "qui-gases": {
    terms: [
      { term: "Gas ideal", def: "Modelo de gas cuyas partículas no ocupan volumen ni se atraen; describe bien gases reales a baja presión y alta temperatura." },
      { term: "Ecuación de estado", def: "PV = nRT relaciona presión (atm), volumen (L), moles (n) y temperatura (K) de un gas ideal." },
      { term: "Constante R", def: "Constante universal de los gases: R = 0.082 atm·L/(mol·K) cuando P está en atm y V en litros." },
      { term: "Ley de Boyle", def: "A temperatura constante, P·V es constante: si la presión se duplica, el volumen se reduce a la mitad." },
      { term: "Ley de Charles", def: "A presión constante, V/T es constante: el volumen crece en proporción a la temperatura absoluta (en kelvin)." },
    ],
    keys: ["presión", "volumen", "temperatura", "kelvin", "boyle", "charles"],
    questions: [
      "¿Por qué la temperatura tiene que estar en kelvin y no en grados Celsius?",
      "¿De dónde sale el valor 0.082 de la constante R?",
      "¿Por qué al apretar un gas su presión sube?",
      "¿Por qué un globo se infla más cuando se calienta?",
    ],
    challenge: "¿Qué volumen ocupa 1 mol de gas ideal a 273 K y 1 atm? (R = 0.082 atm·L/(mol·K))",
    challengeAnswer: "V = nRT/P = 1 × 0.082 × 273 / 1 ≈ 22.4 L.",
    move: "Tapa con el dedo la punta de una jeringa sin aguja (o un lápiz pasta vacío con tapa) y empuja el émbolo: siente cómo aumenta la resistencia al bajar el volumen (Boyle). Suelta y observa cómo vuelve.",
    draw: "Dibuja dos gráficos: P versus V (curva que baja, hipérbola de Boyle) y V versus T en kelvin (recta que pasa por el origen, Charles). Rotula los ejes con sus unidades.",
  },

  "qui-ph": {
    terms: [
      { term: "Ácido", def: "Sustancia que libera iones H⁺ en agua. Ej.: HCl → H⁺ + Cl⁻." },
      { term: "Base", def: "Sustancia que libera OH⁻ en agua o capta H⁺. Ej.: NaOH → Na⁺ + OH⁻." },
      { term: "pH", def: "Medida de acidez: pH = −log[H⁺]. Menor que 7 es ácido, 7 es neutro y mayor que 7 es básico (a 25 °C)." },
      { term: "Neutralización", def: "Reacción ácido + base → sal + agua. Ej.: HCl + NaOH → NaCl + H₂O." },
      { term: "Indicador", def: "Sustancia que cambia de color según el pH. Ej.: la fenolftaleína es incolora en ácido y rosada en medio básico." },
    ],
    keys: ["ácido", "base", "ph", "neutro", "logarítmico", "concentración"],
    questions: [
      "¿Qué significa exactamente que un ácido «libere» H⁺?",
      "¿Por qué la escala de pH va de 0 a 14?",
      "Si es logarítmica, ¿cuánto más ácido es un pH 2 que un pH 4?",
      "¿Por qué al mezclar un ácido con una base se obtiene agua?",
    ],
    why: {
      origin: "Sørensen creó la escala de pH en 1909 en el laboratorio de la cervecería Carlsberg para controlar la acidez de forma precisa.",
      why: "Las concentraciones de H⁺ abarcan muchos órdenes de magnitud; el logaritmo las transforma en números simples de 0 a 14.",
      useFor: "Se usa en tratamiento de agua, piscinas, alimentos, suelos agrícolas, medicina y control de corrosión.",
    },
    challenge: "Una solución A tiene pH 3 y una solución B tiene pH 5. ¿Cuántas veces más ácida es A? ¿Cuál es la [H⁺] de A?",
    challengeAnswer: "Diferencia de 2 unidades: 10² = 100 veces más ácida. [H⁺] de A = 10⁻³ mol/L.",
    move: "Busca en la cocina limón, vinagre, agua, bicarbonato y jabón. Ordénalos físicamente en la mesa de más ácido a más básico, dejando el agua al centro como neutro.",
    draw: "Dibuja una regla del 0 al 14 coloreada de rojo (ácido) a verde (7) y azul (básico). Ubica en ella el limón (~2), el agua (7), el bicarbonato (~8) y la lejía (~13).",
  },
};
