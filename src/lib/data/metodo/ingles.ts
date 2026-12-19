import type { TopicMethod } from "./tipos";

export const METODO_INGLES: Record<string, TopicMethod> = {
  "ing-vocab": {
    terms: [
      { term: "Word family", def: "Grupo de palabras con la misma raíz: verbo, sustantivo y adjetivo. Ej.: measure, measurement, measurable." },
      { term: "False friend", def: "Palabra que se parece a una en español pero significa otra cosa. Ej.: «actually» = en realidad, no «actualmente»." },
      { term: "Measurement", def: "Medición: el resultado de medir. Ej.: «The measurement was taken at 20 °C»." },
      { term: "Assist", def: "Ayudar, no «asistir» a un lugar (eso es «attend»). Ej.: «The software assists the operator»." },
      { term: "Gauge", def: "Calibre o instrumento indicador; también el grosor de un cable. Ej.: «Use a 12-gauge wire»." },
      { term: "Inch / foot", def: "Pulgada (2.54 cm) y pie (30.48 cm), unidades comunes en manuales de EE. UU. Ej.: «The pipe is 2 inches wide»." },
    ],
    keys: ["familias", "measurement", "falsos", "actually", "assist", "manuales"],
    questions: [
      "¿Por qué conviene aprender palabras en familias y no sueltas?",
      "¿Cómo reconozco un falso amigo si se parece tanto al español?",
      "¿Qué significa «actually» en una frase de un manual?",
      "¿Por qué los manuales en inglés siguen usando pulgadas y libras?",
    ],
    why: {
      origin: "Gran parte del vocabulario técnico en inglés viene del latín y del francés, por eso muchas palabras se parecen al español, aunque no siempre signifiquen lo mismo.",
      why: "Con sufijos regulares (-ment, -able, -er) una sola raíz te da varias palabras, así que aprender familias multiplica tu vocabulario con poco esfuerzo.",
      useFor: "Leer manuales, datasheets y papers sin traducir palabra por palabra, y evitar errores graves de interpretación.",
    },
    challenge: "Traduce: «Actually, the measurement is not measurable with this gauge».",
    challengeAnswer: "«En realidad, la medición no se puede medir con este calibre» (o «no es medible con este instrumento»).",
    move: "Busca 5 objetos de tu escritorio y nómbralos en inglés en voz alta mientras los tocas (ruler, wire, screen, battery, screw). Para cada uno di también un verbo relacionado: «I measure with the ruler».",
    draw: "Dibuja un árbol de palabras: en la raíz escribe «measure», y en tres ramas «measurement (sustantivo)», «measurable (adjetivo)» y «measuring tape (objeto)». Haz otro árbol para «calculate».",
  },

  "ing-present": {
    terms: [
      { term: "Present simple", def: "Tiempo para hechos generales, rutinas y procesos. Ej.: «The pump moves water»." },
      { term: "Third person -s", def: "Con he, she, it o un sujeto singular, el verbo lleva -s. Ej.: «The motor converts energy»." },
      { term: "-es ending", def: "Verbos que terminan en -s, -sh, -ch, -x, -z u -o agregan -es. Ej.: «The piston pushes», «It reaches 90 °C»." },
      { term: "Does not (doesn't)", def: "Negación en tercera persona; el verbo vuelve a forma base. Ej.: «The fan does not stop»." },
      { term: "Sequence words", def: "Conectores para describir pasos: first, then, next, finally. Ej.: «First, the sensor reads the value»." },
    ],
    keys: ["sistema", "procesos", "present", "tercera", "singular", "converts"],
    questions: [
      "¿Por qué los procesos técnicos se describen en presente y no en pasado?",
      "¿Cuándo tengo que agregarle la -s al verbo?",
      "¿Por qué en la negación se pierde la -s del verbo?",
      "¿Cómo ordeno los pasos de un proceso para que se entiendan?",
    ],
    why: {
      origin: "El present simple en inglés expresa lo que es siempre verdadero, igual que el presente atemporal del español: «el agua hierve a 100 °C».",
      why: "Un proceso técnico ocurre cada vez que el sistema funciona, no solo una vez, por eso se describe como verdad general.",
      useFor: "Explicar cómo funciona una máquina, un circuito o un algoritmo en informes, presentaciones y manuales.",
    },
    challenge: "Corrige: «The sensor measure the temperature and send a signal to the controller».",
    challengeAnswer: "«The sensor measures the temperature and sends a signal to the controller».",
    move: "Actúa un proceso con las manos mientras lo narras en inglés: «The pump takes water… it moves the water… it sends it to the tank». Exagera la -s cada vez que la digas, golpeando la mesa con el dedo.",
    draw: "Dibuja un diagrama de bloques de un sistema simple (sensor → controller → motor) y escribe bajo cada flecha una frase en present simple: «The sensor detects…», «The controller sends…», «The motor turns…».",
  },

  "ing-pasiva": {
    terms: [
      { term: "Passive voice", def: "Estructura en que el sujeto recibe la acción: sujeto + be + participio. Ej.: «The samples were heated»." },
      { term: "Past participle", def: "Forma del verbo usada en la pasiva: tested, heated, made, built. Ej.: «The bridge was built in 1990»." },
      { term: "Agent (by)", def: "Quien hace la acción en la pasiva, introducido con «by»; suele omitirse. Ej.: «tested by the team»." },
      { term: "Present passive", def: "is/are + participio, para procesos. Ej.: «The data is stored in the cloud»." },
      { term: "Past passive", def: "was/were + participio, para métodos ya realizados. Ej.: «The circuit was assembled on a breadboard»." },
    ],
    keys: ["pasiva", "sujeto", "be", "participio", "proceso", "informes"],
    questions: [
      "¿Cómo sé si una frase está en voz pasiva?",
      "¿Qué forma de be uso según el tiempo de la frase?",
      "¿Por qué en los informes casi nunca se dice quién hizo el experimento?",
      "¿Cuándo sí conviene usar la voz activa?",
    ],
    challenge: "Pasa a voz pasiva: «The technician calibrated the sensor».",
    challengeAnswer: "«The sensor was calibrated (by the technician)».",
    move: "Toma un objeto y haz algo con él mientras lo describes en activa («I lift the bottle») y luego en pasiva («The bottle is lifted»). Repite con 3 acciones: open, move, turn.",
    draw: "Dibuja dos filas de cajas: activa [The team] → [tested] → [the motor], y pasiva [The motor] → [was tested] → [by the team]. Une con flechas curvas los elementos que cambian de lugar.",
  },

  "ing-manuales": {
    terms: [
      { term: "Skimming", def: "Lectura rápida de títulos, tablas y negritas para captar la idea general y ubicar secciones." },
      { term: "Scanning", def: "Búsqueda rápida de un dato específico (un número, una palabra) sin leer todo el texto." },
      { term: "Datasheet", def: "Hoja de datos de un componente con sus especificaciones, límites y conexiones." },
      { term: "Absolute Maximum Ratings", def: "Valores límite que, si se superan, pueden dañar el componente. No son condiciones normales de uso." },
      { term: "Electrical Characteristics", def: "Tabla con los valores típicos, mínimos y máximos de funcionamiento normal (voltaje, corriente, consumo)." },
      { term: "Pin Configuration", def: "Diagrama que muestra la ubicación y función de cada pin del componente." },
    ],
    keys: ["datasheets", "manuales", "skimming", "títulos", "tablas", "negritas"],
    questions: [
      "¿Por qué no conviene leer un datasheet de principio a fin?",
      "¿Qué diferencia hay entre skimming y scanning?",
      "¿Puedo usar un componente justo en el valor de «Absolute Maximum Ratings»?",
      "¿Dónde busco cómo conectar cada pata de un chip?",
    ],
    why: {
      origin: "Los fabricantes de componentes usan un formato de datasheet casi estándar desde hace décadas, con las mismas secciones y en inglés.",
      why: "Como la estructura se repite, saber dónde está cada sección te permite encontrar un dato en segundos sin entender cada palabra.",
      useFor: "Elegir y conectar sensores, chips y motores correctamente en proyectos de electrónica y laboratorios.",
    },
    challenge: "Necesitas saber el voltaje máximo que aguanta un chip antes de dañarse y cómo conectar sus patas. ¿Qué dos secciones del datasheet buscas?",
    challengeAnswer: "«Absolute Maximum Ratings» para el voltaje límite y «Pin Configuration» para las conexiones.",
    move: "Toma cualquier manual o envase con texto en inglés y pon un cronómetro de 60 segundos: recorre con el dedo solo títulos, tablas y negritas. Al terminar, di en voz alta de qué trata y dónde está cada sección.",
    draw: "Dibuja el «mapa» de un datasheet como una columna de bloques: Features → Pin Configuration → Absolute Maximum Ratings → Electrical Characteristics → Typical Application. Al lado de cada uno anota qué pregunta responde.",
  },

  "ing-comparatives": {
    terms: [
      { term: "Comparative (-er)", def: "Para adjetivos cortos se agrega -er + than. Ej.: «Aluminum is lighter than steel»." },
      { term: "Comparative (more)", def: "Para adjetivos largos se usa more + adjetivo + than. Ej.: «LED lamps are more efficient than halogen lamps»." },
      { term: "Superlative", def: "El grado máximo: the + -est o the most. Ej.: «the fastest processor», «the most reliable design»." },
      { term: "as … as", def: "Igualdad entre dos cosas. Ej.: «This pump is as powerful as the old one»." },
      { term: "Irregular forms", def: "good → better → the best; bad → worse → the worst. Ej.: «Copper is a better conductor than iron»." },
    ],
    keys: ["adjetivos", "than", "superlativo", "more", "most", "efficient"],
    questions: [
      "¿Cómo sé si un adjetivo es corto o largo para elegir -er o more?",
      "¿Por qué no se puede decir «more faster»?",
      "¿Cuándo uso as … as en vez de than?",
      "¿Hay otros adjetivos irregulares además de good y bad?",
    ],
    why: {
      origin: "El inglés mezcla raíces germánicas, que usan -er/-est, con raíces latinas largas, que usan more/most como el español «más».",
      why: "Las palabras largas con -er sonarían difíciles de pronunciar, por eso el idioma las compara con more y the most.",
      useFor: "Comparar especificaciones de equipos, justificar la elección de un material o diseño y leer reseñas técnicas.",
    },
    challenge: "Completa: «Motor A (2 kW) is ___ (powerful) motor B (1 kW)» y «Copper is ___ (good) conductor of the three».",
    challengeAnswer: "«more powerful than» y «the best».",
    move: "Compara tres objetos que tengas a mano levantándolos: di «The phone is heavier than the pen», «The book is the heaviest» y «The pen is as light as the eraser». Ordénalos en la mesa según lo que dijiste.",
    draw: "Haz una tabla de tres columnas (adjetivo, comparativo, superlativo) con fast, light, efficient, reliable, good y bad. Colorea de un color los que usan -er/-est y de otro los que usan more/most.",
  },

  "ing-past-perfect": {
    terms: [
      { term: "Past simple", def: "Acción terminada en un momento concreto del pasado. Ej.: «We tested the prototype yesterday»." },
      { term: "Present perfect", def: "have/has + participio: acción pasada con resultado que importa ahora, sin decir cuándo. Ej.: «We have tested it»." },
      { term: "Time markers (past)", def: "Expresiones que piden past simple: yesterday, last week, in 2020, two days ago." },
      { term: "Time markers (perfect)", def: "Palabras que suelen ir con present perfect: already, yet, ever, never, just, since y for (cuando la acción sigue hasta hoy)." },
      { term: "Progress report", def: "Informe de avance de un proyecto; usa mucho present perfect. Ej.: «The team has completed 80 % of the tasks»." },
    ],
    keys: ["past", "perfect", "terminada", "participio", "yesterday", "have"],
    questions: [
      "Si las dos hablan del pasado, ¿cómo elijo entre past simple y present perfect?",
      "¿Por qué no puedo decir «I have finished it yesterday»?",
      "¿Dónde van already y yet dentro de la frase?",
      "¿Por qué los informes de avance usan tanto el present perfect?",
    ],
    challenge: "Completa: «We ___ (finish) the wiring last Monday, and we ___ already ___ (test) the motor».",
    challengeAnswer: "«finished» (hay fecha: last Monday) y «have already tested» (resultado actual, sin fecha).",
    move: "Haz algo y luego descríbelo: cierra un cuaderno y di «I have closed the notebook» (resultado visible ahora). Después di cuándo lo hiciste: «I closed it ten seconds ago». Repite con 3 acciones.",
    draw: "Dibuja una línea de tiempo con «ahora» a la derecha. Marca un punto fijo para el past simple («yesterday») y una flecha que llega hasta «ahora» para el present perfect («already»). Escribe un ejemplo en cada uno.",
  },

  "ing-future": {
    terms: [
      { term: "Going to", def: "Plan ya decidido o predicción con evidencia. Ej.: «We are going to replace the pump next week»." },
      { term: "Will", def: "Decisión en el momento, promesa u opinión sobre el futuro. Ej.: «I will send you the file now»." },
      { term: "Shall", def: "En normas y especificaciones indica un requisito obligatorio. Ej.: «The system shall operate at 220 V»." },
      { term: "Present continuous (future)", def: "Plan con fecha y hora ya acordadas. Ej.: «We are meeting the client on Friday»." },
      { term: "Prediction", def: "Afirmación sobre el futuro: con evidencia visible usa going to; si es opinión, usa will (I think it will…)." },
    ],
    keys: ["planes", "predicciones", "decisión", "evidencia", "will", "promesa"],
    questions: [
      "¿Cómo sé si una decisión es «del momento» o un plan ya hecho?",
      "¿Por qué con evidencia visible se prefiere going to?",
      "¿Qué diferencia hay entre will y shall en una especificación?",
      "¿Cuándo uso el present continuous para hablar del futuro?",
    ],
    challenge: "Completa: (suena el teléfono) «I ___ answer it!» y «We ___ replace the pump next week; it is in the schedule».",
    challengeAnswer: "«will» (decisión en el momento) y «are going to» (plan ya decidido).",
    move: "Abre tu agenda o calendario del teléfono y di en voz alta tres planes reales con going to o present continuous. Luego mira alrededor, toma una decisión espontánea («I will drink some water») y hazla.",
    draw: "Dibuja un diagrama de decisión: «¿Ya estaba planeado o hay evidencia?» → Sí → going to; No → «¿Es decisión del momento, promesa u opinión?» → will. Agrega una rama para planes con fecha → present continuous.",
  },

  "ing-modals": {
    terms: [
      { term: "Must", def: "Obligación fuerte, típica de normas de seguridad. Ej.: «Operators must wear goggles»." },
      { term: "Must not", def: "Prohibición. Ej.: «You must not open the panel while it is powered». No confundir con «don't have to» (no es necesario)." },
      { term: "Should", def: "Recomendación o buena práctica. Ej.: «The filter should be cleaned every month»." },
      { term: "Can", def: "Capacidad o permiso. Ej.: «The robot can lift 20 kg»." },
      { term: "May", def: "Posibilidad o permiso formal. Ej.: «The device may overheat if the vents are blocked»." },
      { term: "Base form", def: "Después de un modal el verbo va sin to y sin -s. Ej.: «it must be», «she can work»." },
    ],
    keys: ["obligación", "recomendación", "posibilidad", "must", "prohibición", "normas"],
    questions: [
      "¿Qué tan fuerte es must comparado con should?",
      "¿Por qué must not no significa «no es necesario»?",
      "¿Cuál es la diferencia entre can y may en un manual?",
      "¿Por qué después de un modal el verbo nunca lleva -s ni to?",
    ],
    challenge: "Corrige: «Operators must to wear gloves and the panel should is cleaned daily».",
    challengeAnswer: "«Operators must wear gloves and the panel should be cleaned daily».",
    move: "Recorre tu pieza o sala y dicta en voz alta una regla de seguridad para 4 objetos usando un modal distinto en cada uno: must (enchufe), must not (ventana), should (escritorio), can (silla). Señala el objeto al decirla.",
    draw: "Dibuja cuatro señales de seguridad: círculo azul (must), círculo rojo tachado (must not), triángulo amarillo (may: posible peligro) y un cuadro verde (should). Escribe debajo una frase en inglés para cada una.",
  },

  "ing-conditionals": {
    terms: [
      { term: "Zero conditional", def: "If + present, present: hechos científicos que siempre se cumplen. Ej.: «If you heat water to 100 °C, it boils»." },
      { term: "First conditional", def: "If + present, will + verbo: posibilidad real futura. Ej.: «If the voltage drops, the system will shut down»." },
      { term: "Second conditional", def: "If + past, would + verbo: situación hipotética o improbable. Ej.: «If we had more budget, we would buy a printer»." },
      { term: "If clause", def: "Parte de la frase que expresa la condición. Si va primero, lleva coma antes de la consecuencia." },
      { term: "Unless", def: "Equivale a «if … not». Ej.: «The motor will not start unless the door is closed»." },
    ],
    keys: ["causa", "efecto", "zero", "first", "posibilidad", "will"],
    questions: [
      "¿Por qué el zero conditional usa presente en las dos partes?",
      "¿Por qué en el first conditional no se pone will después de if?",
      "Si el second conditional habla del presente, ¿por qué usa pasado?",
      "¿Cuándo lleva coma una frase con if?",
    ],
    challenge: "Completa: «If the battery ___ (be) below 10 %, the robot ___ (return) to its base» (posibilidad real).",
    challengeAnswer: "«is» y «will return»: «If the battery is below 10 %, the robot will return to its base».",
    move: "Haz experimentos de causa y efecto con objetos y nárralos: suelta un lápiz y di «If you drop a pencil, it falls» (zero). Luego toma un vaso con agua y di «If I tilt the glass, the water will spill» (first), sin derramarlo.",
    draw: "Dibuja una tabla de tres filas (zero, first, second) con columnas «estructura», «uso» y «ejemplo técnico». Dibuja al lado de cada fila un ícono: un matraz (hecho), una flecha al futuro (posible) y una nube de pensamiento (hipotético).",
  },

  "ing-prepositions": {
    terms: [
      { term: "In / on / at (place)", def: "in = dentro (in the box), on = sobre una superficie (on the table), at = en un punto (at the station)." },
      { term: "In / on / at (time)", def: "at + hora (at 9:00), on + día (on Monday), in + mes o año (in May, in 2025)." },
      { term: "For vs since", def: "for + duración (for two hours); since + momento de inicio (since 8:00)." },
      { term: "However", def: "Conector de contraste: sin embargo. Ej.: «The design is cheap. However, it is heavy»." },
      { term: "Therefore", def: "Conector de consecuencia: por lo tanto. Ej.: «The voltage was too high; therefore, the fuse blew»." },
      { term: "Whereas", def: "Contraste entre dos datos: mientras que. Ej.: «Steel is strong, whereas aluminum is light»." },
    ],
    keys: ["lugar", "tiempo", "under", "between", "since", "duración"],
    questions: [
      "¿Por qué se dice «on the table» pero «in the box»?",
      "¿Cómo recuerdo cuándo usar at, on o in con el tiempo?",
      "¿Cuál es la diferencia entre for y since?",
      "¿Dónde pongo la coma con however y therefore?",
    ],
    challenge: "Completa: «The meeting is ___ Monday ___ 10:00 ___ room 3» y «The test failed; ___, we repeated it».",
    challengeAnswer: "on, at, in; y «therefore».",
    move: "Toma un lápiz y una caja o taza y muévelo mientras dices la preposición: in the cup, on the cup, under the cup, next to the cup, between the cup and the phone. Hazlo dos veces más rápido.",
    draw: "Dibuja una pirámide invertida del tiempo: arriba la parte ancha «in» (meses, años), al medio «on» (días, fechas) y abajo la punta «at» (horas exactas). Escribe dos ejemplos en cada nivel.",
  },

  "ing-emails": {
    terms: [
      { term: "Subject line", def: "Asunto del correo: corto y concreto. Ej.: «Lab report 3 – submission»." },
      { term: "Greeting", def: "Saludo formal al inicio. Ej.: «Dear Dr. Smith,» o «Dear Sir or Madam,» si no conoces el nombre." },
      { term: "Purpose statement", def: "Frase que explica para qué escribes. Ej.: «I am writing to request an extension»." },
      { term: "Please find attached", def: "Fórmula para avisar que adjuntas un archivo. Ej.: «Please find attached the final report»." },
      { term: "Closing", def: "Despedida formal antes de tu nombre. Ej.: «Best regards,» o «Kind regards,»." },
      { term: "Abstract", def: "Resumen corto al inicio de un informe técnico con objetivo, método, resultados y conclusión principal." },
    ],
    keys: ["subject", "greeting", "purpose", "request", "closing", "attached"],
    questions: [
      "¿Qué debe decir un buen asunto para que el profesor abra el correo?",
      "¿Por qué hay que explicar el propósito al principio y no al final?",
      "¿Qué tan formal debo ser con un profesor o un cliente?",
      "¿En qué orden van las partes de un informe técnico?",
    ],
    challenge: "Reescribe en registro formal: «hi, send me the file pls».",
    challengeAnswer: "Por ejemplo: «Dear Dr. Smith, Could you please send me the file? Best regards, Ana».",
    move: "Usa los dedos de una mano para recitar la estructura de un correo: pulgar Subject, índice Greeting, medio Purpose, anular Request, meñique Closing. Luego dicta en voz alta un correo completo tocando cada dedo.",
    draw: "Dibuja un sobre abierto y dentro un correo en bloques de colores: Subject, Greeting, Purpose, Details, Request, Closing. Escribe en cada bloque una frase útil en inglés.",
  },
};
