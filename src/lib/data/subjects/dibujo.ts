import type { Subject } from "@/lib/types";

export const dibujo: Subject = {
  id: "dibujo",
  name: "Dibujo Técnico",
  tagline: "Comunicar ideas con precisión",
  accent: "#D4A59A",
  icon: "ruler",
  topics: [
    {
      id: "dib-lineas",
      title: "Tipos de líneas",
      summary: "Cada línea tiene un significado: visible, oculta, eje, cota.",
      difficulty: 1,
      minutes: 15,
      drawing: "lineas",
      theory: [
        "Línea continua gruesa: aristas y contornos visibles. Es la más importante del plano.",
        "Línea discontinua (trazos cortos): aristas ocultas, las que existen pero no se ven desde esa vista.",
        "Línea de trazo y punto fina: ejes de simetría y centros de circunferencias.",
        "Línea continua fina: cotas, líneas auxiliares de cota, rayados y líneas de construcción.",
      ],
      deep: {
        origin: "Las normas ISO 128 (y sus equivalentes nacionales) estandarizan las líneas para que un plano se lea igual en cualquier país.",
        why: "El grosor crea jerarquía visual: el ojo ve primero el contorno grueso (la pieza) y después la información fina (medidas, ejes).",
        useFor: "Cualquier plano de fabricación: si confundes una oculta con una visible, el taller fabrica otra pieza.",
      },
      videos: [{ title: "Tipos de líneas según norma", channel: "Dibujo Técnico Fácil", duration: "8:20", query: "tipos de lineas dibujo tecnico norma ISO 128" }],
      exercises: [
        {
          id: "lin-1",
          type: "choice",
          prompt: "¿Qué línea usas para el eje de un agujero?",
          options: [
            { text: "Continua gruesa", why: "Esa es para aristas visibles; un eje no es una arista física." },
            { text: "Trazo y punto fina", correct: true, why: "Los ejes y centros se marcan con trazo y punto fina." },
            { text: "Discontinua", why: "La discontinua indica aristas ocultas." },
          ],
        },
      ],
    },
    {
      id: "dib-hexagono",
      title: "Hexágono regular inscrito",
      summary: "Construcción clásica con compás: el lado mide lo mismo que el radio.",
      difficulty: 2,
      minutes: 20,
      drawing: "hexagono",
      keyFormula: "lado = radio  ·  A = (3√3/2)·r²",
      theory: [
        "Un hexágono regular inscrito en una circunferencia tiene sus seis vértices sobre ella.",
        "La propiedad clave: el lado del hexágono es igual al radio. Por eso basta con el compás sin cambiar su abertura.",
        "Su área es la de seis triángulos equiláteros de lado r: A = 6 · (√3/4)r² = (3√3/2)r².",
      ],
      deep: {
        origin:
          "Une el centro con dos vértices consecutivos: los 360° se reparten en 6 → cada ángulo central mide 60°. El triángulo tiene dos lados iguales (son radios) y un ángulo de 60°, así que los otros dos también suman 120° y miden 60° cada uno: es equilátero.",
        why:
          "Si el triángulo es equilátero, sus tres lados miden r: el lado del hexágono = r. Por eso, apoyando el compás con abertura r en un punto de la circunferencia, cortas exactamente el siguiente vértice.",
        useFor: "Tuercas y cabezas de tornillo, llaves, panales estructurales (paneles honeycomb), baldosas y piezas mecanizadas.",
        formula: "360° / 6 = 60° → triángulo equilátero → lado = r",
      },
      videos: [{ title: "Hexágono con compás en 2 minutos", channel: "Dibujo Técnico Fácil", duration: "4:10", query: "hexagono inscrito en circunferencia compas" }],
      exercises: [
        {
          id: "hex-1",
          type: "numeric",
          prompt: "Una circunferencia tiene Ø 60 mm. ¿Cuánto mide el lado del hexágono inscrito (mm)?",
          answer: 30,
          unit: "mm",
          hint: "Ø es el diámetro. El lado es igual al RADIO.",
          why: "Radio = 60/2 = 30 mm, y el lado del hexágono inscrito es igual al radio: 30 mm.",
          commonMistakes: [{ value: 60, why: "Usaste el diámetro. El lado es igual al radio (la mitad)." }],
        },
      ],
    },
    {
      id: "dib-proyecciones",
      title: "Proyecciones ortogonales",
      summary: "Alzado, planta y perfil: tres vistas que describen un objeto 3D.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      drawing: "proyecciones",
      theory: [
        "Imagina la pieza dentro de una caja de vidrio. Cada vista es lo que «se proyecta» perpendicularmente sobre una cara de la caja.",
        "Sistema europeo (ISO-E): la planta va DEBAJO del alzado y el perfil izquierdo va a la DERECHA del alzado.",
        "Las vistas están alineadas: alzado y planta comparten el ancho; alzado y perfil comparten la altura; planta y perfil comparten la profundidad (se traslada con una línea a 45°).",
      ],
      deep: {
        origin:
          "Gaspard Monge (s. XVIII) sistematizó la geometría descriptiva: representar un objeto 3D en un plano 2D proyectando rayos perpendiculares sobre planos perpendiculares entre sí y luego «abriendo» la caja.",
        why:
          "Como los rayos son perpendiculares (ortogonales), las medidas paralelas al plano se conservan en verdadera magnitud. Por eso puedes medir directamente sobre las vistas, cosa que no puedes hacer en una perspectiva.",
        useFor: "Es el lenguaje universal de fabricación: planos de taller, piezas CNC, arquitectura, moldes y cualquier pieza que alguien deba fabricar.",
        formula: "Alzado ↔ Planta: ancho · Alzado ↔ Perfil: alto · Planta ↔ Perfil: profundidad",
      },
      videos: [
        { title: "Vistas de una pieza paso a paso", channel: "Dibujo Técnico Fácil", duration: "14:35", query: "vistas alzado planta perfil sistema europeo" },
        { title: "La caja de vidrio: entender las proyecciones", channel: "Geometría Descriptiva", duration: "9:50", query: "proyecciones ortogonales caja de vidrio explicacion" },
      ],
      exercises: [
        {
          id: "pro-1",
          type: "choice",
          prompt: "En el sistema europeo, ¿dónde se ubica la planta?",
          options: [
            { text: "Encima del alzado", why: "Eso corresponde al sistema americano (ISO-A)." },
            { text: "Debajo del alzado", correct: true, why: "En ISO-E miras desde arriba y proyectas hacia el plano de abajo." },
            { text: "A la izquierda del alzado", why: "A los lados van los perfiles, no la planta." },
          ],
        },
        {
          id: "pro-2",
          type: "choice",
          prompt: "Una arista que existe pero queda tapada en esa vista se dibuja…",
          options: [
            { text: "No se dibuja", why: "Debe dibujarse para no perder información de la pieza." },
            { text: "Con línea discontinua", correct: true, why: "Las aristas ocultas usan línea discontinua de trazos cortos." },
            { text: "Con trazo y punto", why: "Esa se reserva para ejes de simetría." },
          ],
        },
      ],
    },
    {
      id: "dib-acotacion",
      title: "Acotación",
      summary: "Poner medidas en el plano de forma clara y sin ambigüedad.",
      difficulty: 2,
      minutes: 25,
      drawing: "acotacion",
      theory: [
        "Elementos de una cota: líneas auxiliares (salen de la pieza), línea de cota (con flechas), cifra de cota (encima de la línea).",
        "Las cotas se expresan en milímetros sin escribir «mm». Cada medida se indica una sola vez.",
        "Diámetros con Ø, radios con R. Los agujeros se acotan desde sus ejes.",
      ],
      videos: [{ title: "Reglas de acotación ISO", channel: "Dibujo Técnico Fácil", duration: "11:15", query: "normas de acotacion dibujo tecnico" }],
      exercises: [
        {
          id: "aco-1",
          type: "choice",
          prompt: "¿Cuál es una regla correcta de acotación?",
          options: [
            { text: "Repetir medidas importantes en varias vistas", why: "Duplicar cotas genera contradicciones si el plano cambia." },
            { text: "Cada medida se indica una sola vez", correct: true, why: "Así evitas inconsistencias y el plano queda limpio." },
            { text: "Escribir siempre «mm» después de la cifra", why: "En planos ISO la unidad por defecto es mm y no se escribe." },
          ],
        },
      ],
    },
    {
      id: "dib-isometrico",
      title: "Perspectiva isométrica",
      summary: "Dibujar en 3D con tres ejes a 120°.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      drawing: "isometrico",
      theory: [
        "Los tres ejes (ancho, profundidad, alto) forman 120° entre sí: uno vertical y dos a 30° de la horizontal.",
        "Las medidas sobre los ejes se dibujan a escala real (dibujo isométrico simplificado).",
        "Las aristas paralelas en la pieza siguen paralelas en el dibujo. Las aristas ocultas no se dibujan.",
      ],
      deep: {
        origin: "«Isométrico» significa «igual medida»: los tres ejes se acortan en la misma proporción porque el cubo se ve desde la diagonal, con sus tres caras igual de inclinadas.",
        why: "Al mirar un cubo justo por su diagonal, los tres ejes forman ángulos iguales: 360°/3 = 120°. Por eso basta con una escuadra de 30°-60°.",
        useFor: "Bocetos rápidos, manuales de montaje, planos de tuberías (isométricos de piping), catálogos de piezas.",
        formula: "360° / 3 ejes = 120°",
      },
      videos: [{ title: "Isométrico desde cero", channel: "Dibujo Técnico Fácil", duration: "12:05", query: "perspectiva isometrica paso a paso cubo" }],
      exercises: [
        {
          id: "iso-1",
          type: "numeric",
          prompt: "¿Qué ángulo forman con la horizontal los ejes inclinados del isométrico (°)?",
          answer: 30,
          unit: "°",
          hint: "Uno de los ejes es vertical (90°) y los ángulos entre ejes son 120°.",
          why: "Entre el eje vertical y cada eje inclinado hay 120°. Como el vertical ya está a 90° de la horizontal, el inclinado queda a 120° − 90° = 30° de ella. Por eso se dibuja con la escuadra de 30°.",
          commonMistakes: [{ value: 45, why: "45° corresponde a la perspectiva caballera, no al isométrico." }],
        },
      ],
    },
    {
      id: "dib-cortes",
      title: "Cortes y secciones",
      summary: "Mostrar el interior de una pieza como si la cortaras.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      theory: [
        "Un corte imagina que un plano atraviesa la pieza y retiramos la parte que queda delante. Así lo interior se ve con líneas visibles en lugar de discontinuas.",
        "Las superficies cortadas se rayan con líneas finas a 45°, paralelas y equidistantes. Los huecos (agujeros) no se rayan.",
        "El plano de corte se indica en otra vista con una línea de trazo y punto con extremos gruesos, flechas que señalan la dirección de vista y letras (A–A).",
      ],
      deep: {
        origin: "Cuando una pieza tiene muchos detalles internos, las líneas ocultas se enredan y el plano se vuelve ilegible. El corte nace para reemplazar esas líneas discontinuas por una vista clara del interior.",
        why: "El rayado distingue al instante lo que es material macizo de lo que es aire: tu ojo entiende la forma interior sin imaginarla.",
        useFor: "Planos de carcasas, bridas, poleas, moldes, ejes con chaveteros, tuberías y cualquier pieza hueca.",
        formula: "Material cortado = rayado a 45° · Hueco = sin rayar",
      },
      videos: [{ title: "Cortes y secciones en dibujo técnico", channel: "Dibujo Técnico Fácil", duration: "13:40", query: "cortes y secciones dibujo tecnico rayado" }],
      exercises: [
        {
          id: "cor-1",
          type: "choice",
          prompt: "En una vista en corte, ¿qué se raya?",
          options: [
            { text: "Los agujeros", why: "Los huecos no tienen material: no se rayan." },
            { text: "Las superficies de material que toca el plano de corte", correct: true, why: "Solo lo macizo cortado lleva rayado a 45°." },
            { text: "Toda la pieza", why: "Lo que no toca el plano se dibuja normal." },
          ],
        },
        {
          id: "cor-2",
          type: "numeric",
          prompt: "¿A cuántos grados se dibuja normalmente el rayado de un corte?",
          answer: 45,
          unit: "°",
          hint: "Es el ángulo de la escuadra que divide el ángulo recto en dos.",
          why: "El rayado general es a 45° respecto a la horizontal o al eje de la pieza.",
          commonMistakes: [{ value: 30, why: "30° es el ángulo de los ejes isométricos, no del rayado." }],
        },
      ],
    },
  ],
};
