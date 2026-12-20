import type { TopicExtras } from "@/lib/types";
import { F, arrow, box, txt, fx } from "./helpers";
import { withMotion } from "./motion";

/** Ejemplos prácticos + lecciones animadas de los temas nuevos de Dibujo Técnico. */
export const DIBUJO_EXTRA: Record<string, TopicExtras> = withMotion({
  "dib-escalas": {
    example: {
      title: "El plano de una mesa de taller",
      situation: "Debes entregar el plano de una mesa de 1 200 × 600 mm en una hoja A4 horizontal (área útil ≈ 267 × 160 mm).",
      steps: [
        "1:1 no cabe: 1 200 mm > 267 mm.",
        "1:5 → 240 × 120 mm: cabe, pero sin espacio para cotas a los lados.",
        "1:10 → 120 × 60 mm: cabe con margen para cotas y vistas.",
        "Dibujas a 1:10, acotas 1200 y 600 (medidas reales) y escribes «Escala 1:10» en el cajetín.",
      ],
      result: "La mesa ocupa la hoja de forma legible y cualquier persona del taller lee sus medidas reales sin hacer cuentas.",
    },
    lesson: [
      {
        title: "Formatos que se doblan",
        keywords: ["A3 = 297 × 420", "A4 = 210 × 297", "1 : √2"],
        say: "Un A3 doblado por la mitad da un A4 con la misma forma. Eso pasa porque los lados están en proporción uno a raíz de dos.",
        clear: true,
        els: [
          { t: "rect", x: 60, y: 40, w: 140, h: 99, c: "sky", label: "A3", fill: true, r: 2 },
          { t: "line", x1: 130, y1: 40, x2: 130, y2: 139, c: "sky", dash: true, tag: "doblez", tagX: 130, tagY: 34 },
          { t: "rect", x: 220, y: 54, w: 50, h: 70, c: "accent", label: "A4", fill: true, r: 2 },
          arrow(202, 90, 216, 90, "dim"),
          txt(160, 160, "mitad de un A3 = un A4", "dim", 11),
        ],
      },
      {
        title: "La escala compara",
        keywords: ["1:2 reduce", "2:1 amplía"],
        say: "La escala compara el dibujo con la realidad. Uno a dos: el dibujo es la mitad. Dos a uno: el dibujo es el doble.",
        clear: true,
        els: [
          { t: "rect", x: 30, y: 60, w: 100, h: 60, c: "text", label: "real 100", r: 2 },
          { t: "rect", x: 160, y: 75, w: 50, h: 30, c: "accent", fill: true, label: "1:2", r: 2 },
          { t: "rect", x: 230, y: 45, w: 80, h: 90, c: "terra", fill: true, label: "2:1 (detalle)", r: 2 },
          F(["dibujo", "accent", "lo que mides en el papel"], " = ", ["real", "text", "medida de la pieza"], " × ", ["escala", "terra", "1/2, 1/5, 2…"]),
        ],
        links: [
          { part: 0, graph: "Es el rectángulo verde: lo que de verdad trazas en la hoja." },
          { part: 4, graph: "Cambia el tamaño: 1:2 achica a la mitad, 2:1 agranda al doble." },
        ],
      },
      {
        title: "La cota dice la verdad",
        keywords: ["cota = medida real", "escala en el cajetín"],
        say: "Aunque dibujes la pieza a la mitad, en la cota escribes la medida real. La escala se anota una sola vez, en el cajetín.",
        clear: true,
        els: [
          { t: "rect", x: 90, y: 70, w: 100, h: 50, c: "text", r: 0, tag: "pieza a 1:2", tagAt: "l" },
          { t: "line", x1: 90, y1: 55, x2: 190, y2: 55, c: "lavender", arrow: true, tag: "línea de cota", tagAt: "r" },
          txt(140, 50, "200", "lavender", 13, "middle"),
          box(215, 130, 95, 34, "Escala 1:2", "accent"),
          txt(140, 140, "mides 100 mm, escribes 200", "dim", 10),
        ],
      },
    ],
  },

  "dib-construcciones": {
    example: {
      title: "Repartir 5 agujeros en una regleta",
      situation: "Una regleta de 130 mm necesita 5 tramos iguales para colocar separadores. 130 / 5 = 26 mm, pero tu regla vieja está gastada y no confías en sus marcas.",
      steps: [
        "Traza desde un extremo una semirrecta auxiliar a 30°.",
        "Con el compás marca 5 tramos iguales de cualquier tamaño (por ejemplo 20 mm).",
        "Une la última marca con el otro extremo de la regleta.",
        "Desliza la escuadra sobre la regla y traza paralelas por cada marca: cortan la regleta cada 26 mm exactos.",
      ],
      result: "Divisiones exactas sin depender de la regla graduada: el teorema de Tales hace la división por ti.",
    },
    lesson: [
      {
        title: "Mediatriz con dos arcos",
        keywords: ["abertura > mitad", "mismo radio"],
        say: "Desde A y desde B trazamos arcos del mismo radio, mayor que la mitad del segmento. La recta que une los cortes es la mediatriz.",
        clear: true,
        els: [
          { t: "line", x1: 100, y1: 110, x2: 220, y2: 110, c: "text", w: 2.4 },
          txt(96, 126, "A", "text", 12),
          txt(224, 126, "B", "text", 12),
          { t: "path", d: "M 135.9 54 A 80 80 0 0 1 135.9 166", c: "sky", dash: true, tag: "arco desde A", tagX: 100, tagY: 48 },
          { t: "path", d: "M 184.1 54 A 80 80 0 0 0 184.1 166", c: "terra", dash: true, tag: "arco desde B", tagX: 222, tagY: 48 },
          { t: "line", x1: 160, y1: 40, x2: 160, y2: 176, c: "accent", w: 2.4, tag: "mediatriz", tagX: 200, tagY: 176 },
          fx(txt(168, 104, "M", "accent", 12, "start"), { pulse: true, delay: 1.6 }),
          { t: "circle", cx: 160, cy: 42, r: 3.5, c: "accent", tag: "punto P", tagAt: "r", fx: { dy: 128, dur: 2.2, ease: "linear", loop: true, delay: 1 } },
        ],
      },
      {
        title: "¿Por qué funciona?",
        keywords: ["PA = PB", "equidistante"],
        say: "Cada corte está a la misma distancia de A y de B, porque los dos arcos tienen el mismo radio. Todos los puntos así forman la mediatriz.",
        els: [
          { t: "line", x1: 100, y1: 110, x2: 160, y2: 57, c: "sky" },
          { t: "line", x1: 220, y1: 110, x2: 160, y2: 57, c: "terra" },
          { t: "circle", cx: 100, cy: 110, r: 4, c: "sky", tag: "PA", tagAt: "l", fx: { dx: 58, dy: -51, dur: 1.8, ease: "linear", loop: true, delay: 0.6 } },
          { t: "circle", cx: 220, cy: 110, r: 4, c: "terra", tag: "PB", tagAt: "r", fx: { dx: -58, dy: -51, dur: 1.8, ease: "linear", loop: true, delay: 0.6 } },
          txt(160, 48, "P", "text", 11),
          F(["PA", "sky", "radio desde A"], " = ", ["PB", "terra", "radio desde B"]),
        ],
        links: [
          { part: 0, graph: "La línea azul: distancia del corte P al extremo A." },
          { part: 2, graph: "La línea terracota: distancia de P a B. Mide lo mismo." },
        ],
      },
      {
        title: "Tales reparte en partes iguales",
        keywords: ["auxiliar", "tramos iguales", "paralelas"],
        say: "Para dividir un segmento en partes iguales, marcamos tramos iguales en una línea auxiliar y trazamos paralelas. Las paralelas copian la división.",
        clear: true,
        els: [
          { t: "line", x1: 50, y1: 150, x2: 270, y2: 150, c: "text", w: 2.4, tag: "AB", tagAt: "r" },
          { t: "line", x1: 50, y1: 150, x2: 230, y2: 46, c: "dim", dash: true, tag: "auxiliar", tagAt: "r" },
          ...[1, 2, 3, 4, 5].map((k) => ({ t: "circle" as const, cx: 50 + 31.2 * k, cy: 150 - 18 * k, r: 3, c: "accent" as const, ...(k === 5 ? { tag: "tramos iguales", tagAt: "l" as const } : {}) })),
          { t: "line", x1: 206, y1: 60, x2: 270, y2: 150, c: "terra", tag: "unión", tagX: 258, tagY: 100 },
          ...[1, 2, 3, 4].map((k) => ({ t: "line" as const, x1: 50 + 31.2 * k, y1: 150 - 18 * k, x2: 50 + 44 * k, y2: 150, c: "sky" as const, dash: true })),
          txt(160, 172, "5 partes iguales", "sky", 11),
        ],
      },
    ],
  },

  "dib-tangencias": {
    example: {
      title: "El perfil de una llave de boca",
      situation: "Dibujas una llave: el cuerpo recto debe unirse con la cabeza redonda sin «escalones», o la pieza fundida tendría una esquina débil.",
      steps: [
        "Hallar el centro del enlace: a distancia R del borde recto del cuerpo (paralela a R) y a R + R₁ del centro de la cabeza (arco de radio R + R₁).",
        "T₁: pie de la perpendicular desde ese centro al borde recto. T₂: donde la recta que une ese centro con el de la cabeza corta la circunferencia.",
        "Trazar el arco solo entre T₁ y T₂.",
        "Repasar las rectas justo hasta los puntos de tangencia.",
      ],
      result: "Un contorno continuo y suave: el mismo principio de los redondeos de piezas, curvas de carretera y levas.",
    },
    lesson: [
      {
        title: "Tangente ⟂ radio",
        keywords: ["un solo punto", "90°"],
        say: "La tangente toca la circunferencia en un solo punto, y en ese punto forma noventa grados con el radio.",
        clear: true,
        els: [
          { t: "circle", cx: 140, cy: 100, r: 50, c: "sky", fill: true, tag: "circunferencia", tagAt: "l" },
          { t: "line", x1: 140, y1: 100, x2: 175.4, y2: 64.6, c: "terra", label: "r" },
          { t: "line", x1: 125, y1: 15, x2: 240, y2: 130, c: "accent", w: 2.4, tag: "tangente", tagAt: "r" },
          { t: "path", d: "M 168.3 57.5 L 175.4 50.4 L 182.5 57.5", c: "accent", tag: "90°", tagX: 196, tagY: 46 },
          txt(190, 60, "T", "accent", 12, "start"),
        ],
      },
      {
        title: "Centros alineados",
        keywords: ["R₁ + R₂", "tangentes exteriores"],
        say: "Dos circunferencias tangentes tienen sus centros y el punto de contacto en la misma recta. Por fuera, la distancia entre centros es la suma de los radios.",
        clear: true,
        els: [
          { t: "circle", cx: 110, cy: 100, r: 45, c: "sky", fill: true, tag: "R₁", tagAt: "b" },
          { t: "circle", cx: 185, cy: 100, r: 30, c: "terra", fill: true, tag: "R₂", tagAt: "b" },
          { t: "line", x1: 110, y1: 100, x2: 185, y2: 100, c: "dim", dash: true, tag: "d", tagX: 128, tagY: 96 },
          { t: "circle", cx: 155, cy: 100, r: 3.5, c: "accent", tag: "T", tagAt: "t" },
          F(["d", "dim", "distancia entre centros"], " = ", ["R₁", "sky", "radio grande"], " + ", ["R₂", "terra", "radio pequeño"]),
        ],
        links: [
          { part: 2, graph: "El radio de la circunferencia azul, desde su centro hasta el punto de contacto." },
          { part: 4, graph: "El radio de la terracota: sumado al azul da la línea punteada completa." },
        ],
      },
      {
        title: "Enlace: centro primero",
        keywords: ["centro", "T₁ y T₂", "arco"],
        say: "Para enlazar, primero se busca el centro del arco, después los puntos de tangencia y por último se traza el arco entre ellos.",
        clear: true,
        els: [
          { t: "line", x1: 60, y1: 150, x2: 230, y2: 150, c: "text", w: 2.4, tag: "recta 1", tagX: 85, tagY: 164 },
          { t: "line", x1: 230, y1: 150, x2: 230, y2: 30, c: "text", w: 2.4, tag: "recta 2", tagX: 262, tagY: 40 },
          { t: "circle", cx: 190, cy: 110, r: 3, c: "terra" },
          { t: "line", x1: 60, y1: 110, x2: 250, y2: 110, c: "dim", dash: true, tag: "paralela a distancia R", tagX: 110, tagY: 104 },
          { t: "line", x1: 190, y1: 30, x2: 190, y2: 170, c: "dim", dash: true, tag: "paralela", tagX: 168, tagY: 40 },
          { t: "path", d: "M 190 150 A 40 40 0 0 0 230 110", c: "accent", w: 3, tag: "arco de enlace", tagX: 252, tagY: 168 },
          txt(186, 166, "T₁", "accent", 11),
          txt(242, 124, "T₂", "accent", 11, "start"),
          txt(176, 104, "O", "terra", 11),
        ],
      },
    ],
  },

  "dib-poligonos": {
    example: {
      title: "Brida de 5 pernos",
      situation: "Una brida necesita 5 pernos repartidos en una circunferencia de Ø 80 mm. Debes marcar los centros de los agujeros en el plano.",
      steps: [
        "Ángulo central: 360° / 5 = 72°.",
        "Construye el pentágono inscrito en la circunferencia de R 40: el lado sale ≈ 47 mm.",
        "Los 5 vértices del pentágono son los centros de los pernos.",
        "Acota el diámetro de la circunferencia de centros (Ø 80) y el número de agujeros (5×).",
      ],
      result: "Los pernos quedan perfectamente repartidos: la carga se distribuye igual en todos.",
    },
    lesson: [
      {
        title: "Repartir la vuelta",
        keywords: ["360° / n", "ángulo central"],
        say: "Un polígono regular reparte la vuelta completa en partes iguales. En el pentágono, cada ángulo central mide setenta y dos grados.",
        clear: true,
        els: [
          { t: "circle", cx: 160, cy: 92, r: 60, c: "sky", hollow: true, tag: "circunferencia", tagX: 262, tagY: 50 },
          { t: "path", d: "M 160 32 L 217.1 73.5 L 195.3 140.5 L 124.7 140.5 L 102.9 73.5 Z", c: "accent", fill: true, tag: "pentágono", tagX: 160, tagY: 166 },
          { t: "line", x1: 160, y1: 92, x2: 160, y2: 32, c: "terra" },
          { t: "line", x1: 160, y1: 92, x2: 217.1, y2: 73.5, c: "terra" },
          fx(txt(176, 74, "72°", "terra", 12, "middle"), { pulse: true, delay: 1.2 }),
          { t: "circle", cx: 160, cy: 92, r: 3, c: "terra", tag: "radio", tagAt: "l", fx: { dy: -58, dur: 1.4, ease: "linear", loop: true, delay: 0.6 } },
          { t: "circle", cx: 160, cy: 92, r: 3, c: "terra", tag: "radio", tagAt: "b", fx: { dx: 55, dy: -18, dur: 1.4, ease: "linear", loop: true, delay: 0.6 } },
          F(["ángulo central", "terra", "en el centro"], " = 360° / ", ["n", "accent", "número de lados"]),
        ],
        links: [
          { part: 0, graph: "El ángulo entre las dos líneas terracota que salen del centro." },
          { part: 2, graph: "Cuántos vértices verdes hay: aquí 5, por eso 72°." },
        ],
      },
      {
        title: "El lado del pentágono",
        keywords: ["mediatriz del radio", "arco MC", "CN = lado"],
        say: "Con la mediatriz del radio obtienes M. Un arco de centro M y radio M C corta el eje en N. El segmento C N es exactamente el lado.",
        clear: true,
        els: [
          { t: "line", x1: 90, y1: 110, x2: 230, y2: 110, c: "dim", dash: true, tag: "eje", tagAt: "r" },
          { t: "line", x1: 160, y1: 40, x2: 160, y2: 175, c: "dim", dash: true },
          { t: "circle", cx: 160, cy: 110, r: 60, c: "sky", hollow: true, tag: "circunferencia", tagX: 262, tagY: 60 },
          { t: "circle", cx: 190, cy: 110, r: 3, c: "terra" },
          txt(194, 124, "M", "terra", 11, "start"),
          { t: "path", d: "M 160 50 A 67.1 67.1 0 0 0 122.9 110", c: "terra", dash: true, tag: "arco MC", tagX: 82, tagY: 70 },
          { t: "line", x1: 160, y1: 50, x2: 122.9, y2: 110, c: "accent", w: 3 },
          txt(116, 124, "N", "accent", 11),
          txt(166, 46, "C", "accent", 11, "start"),
          { t: "circle", cx: 160, cy: 50, r: 3.5, c: "accent", tag: "lado CN", tagAt: "l", fx: { dx: -36, dy: 58, dur: 1.6, ease: "linear", loop: true, delay: 1 } },
        ],
      },
      {
        title: "Octógono desde un cuadrado",
        keywords: ["media diagonal", "a(√2 − 1)"],
        say: "Si partes de un cuadrado, arcos con centro en cada esquina y radio igual a la mitad de la diagonal cortan los lados justo en los ocho vértices.",
        clear: true,
        els: [
          { t: "rect", x: 110, y: 40, w: 100, h: 100, c: "dim", r: 0, tag: "cuadrado", tagAt: "r" },
          { t: "path", d: "M 180.7 40 A 70.7 70.7 0 0 1 110 110.7", c: "sky", dash: true, tag: "radio = ½ diagonal", tagX: 62, tagY: 50 },
          { t: "path", d: "M 139.3 40 L 180.7 40 L 210 69.3 L 210 110.7 L 180.7 140 L 139.3 140 L 110 110.7 L 110 69.3 Z", c: "accent", fill: true, tag: "octógono", tagX: 160, tagY: 93 },
          txt(160, 172, "lado = 100 · (√2 − 1) ≈ 41,4", "accent", 11),
          ...[[139.3, 40], [180.7, 40], [210, 69.3], [210, 110.7], [180.7, 140], [139.3, 140], [110, 110.7], [110, 69.3]].map(([cx, cy], i) => ({ t: "circle" as const, cx, cy, r: 3.2, c: "terra" as const, tag: String(i + 1), tagAt: (["t", "t", "r", "r", "b", "b", "l", "l"] as const)[i], fx: { pulse: true, delay: 0.8 + i * 0.2 } })),
        ],
      },
    ],
  },

  "dib-caballera": {
    example: {
      title: "Boceto de una caja de conexiones",
      situation: "Necesitas mostrar rápido a un compañero una caja de 120 × 80 mm de frente y 60 mm de fondo, con un agujero Ø 20 en el frente.",
      steps: [
        "Dibuja el frente 120 × 80 con sus medidas reales y el agujero como círculo de Ø 20.",
        "Desde cada vértice, líneas a 45° con la escuadra.",
        "Profundidad: 60 × 0,5 = 30 mm sobre las líneas a 45°.",
        "Une los vértices posteriores y repasa solo las aristas visibles.",
      ],
      result: "En dos minutos tienes un dibujo en 3D claro, con el agujero redondo sin tener que trazar elipses.",
    },
    lesson: [
      {
        title: "El frente, tal cual",
        keywords: ["verdadera magnitud", "círculo = círculo"],
        say: "En la perspectiva caballera la cara frontal se dibuja con sus medidas reales. Un círculo del frente sigue siendo un círculo.",
        clear: true,
        els: [
          { t: "rect", x: 90, y: 70, w: 100, h: 80, c: "accent", fill: true, r: 0, fx: { growX: true, dur: 0.9 }, tag: "verdadera magnitud", tagAt: "b" },
          { t: "circle", cx: 140, cy: 110, r: 18, c: "text", hollow: true, fx: { pulse: true, delay: 1.2 }, tag: "círculo real", tagAt: "b" },
        ],
      },
      {
        title: "Fugas a 45°, a la mitad",
        keywords: ["45°", "coeficiente 0,5"],
        say: "La profundidad se dibuja con líneas paralelas a cuarenta y cinco grados y se acorta a la mitad, para que la pieza no parezca estirada.",
        els: [
          { t: "path", d: "M 90 70 L 115 45 L 215 45 L 190 70 Z", c: "sky", fill: true, tag: "cara superior", tagX: 160, tagY: 39 },
          { t: "path", d: "M 190 70 L 215 45 L 215 125 L 190 150 Z", c: "terra", fill: true, tag: "cara lateral", tagX: 258, tagY: 80 },
          { t: "circle", cx: 190, cy: 150, r: 3.5, c: "terra", tag: "fondo × 0,5", tagAt: "r", fx: { dx: 25, dy: -25, dur: 1.2, ease: "linear", loop: true, delay: 0.6 } },
          { t: "circle", cx: 90, cy: 70, r: 3.5, c: "sky", tag: "fuga a 45°", tagAt: "l", fx: { dx: 25, dy: -25, dur: 1.2, ease: "linear", loop: true, delay: 0.9 } },
          txt(232, 110, "45°, × 0,5", "terra", 10, "start"),
          F(["d dibujada", "terra", "lo que trazas a 45°"], " = ", ["d real", "text", "fondo de la pieza"], " × ", ["0,5", "sky", "coeficiente"]),
        ],
        links: [
          { part: 0, graph: "La longitud de las aristas inclinadas de la cara terracota." },
          { part: 4, graph: "Por este 0,5 la cara superior azul se ve aplastada en lugar de cuadrada." },
        ],
      },
      {
        title: "Caballera vs isométrico",
        keywords: ["frente real", "ejes a 120°"],
        say: "En el isométrico ninguna cara está en verdadera magnitud y los círculos se vuelven elipses. En caballera el frente es real: ideal para piezas con agujeros al frente.",
        clear: true,
        els: [
          box(20, 50, 130, 70, "Caballera: frente real", "accent"),
          box(170, 50, 130, 70, "Isométrico: 3 caras iguales", "sky"),
          txt(85, 140, "círculos → círculos", "accent", 11),
          txt(235, 140, "círculos → elipses", "sky", 11),
        ],
      },
    ],
  },
});
