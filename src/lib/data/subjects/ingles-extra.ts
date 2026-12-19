import type { Topic } from "@/lib/types";

/** Temas nuevos de Inglés técnico (se agregan al final de la materia). */
export const INGLES_EXTRA_TOPICS: Topic[] = [
  {
    id: "ing-past-perfect",
    title: "Past simple vs present perfect",
    summary: "Contar qué pasó y qué ya está hecho en un proyecto.",
    difficulty: 2,
    minutes: 20,
    theory: [
      "Past simple = acción terminada en un momento concreto del pasado: «We tested the prototype yesterday».",
      "Present perfect (have/has + participio) = acción pasada que importa AHORA, sin decir cuándo: «We have tested the prototype» (ya está probado).",
      "Palabras que piden past simple: yesterday, last week, in 2020, ago. Palabras que suelen ir con present perfect: already, yet, ever, never, since, just y for cuando la acción sigue hasta hoy («for two years» también sirve en past simple si ya terminó: «I worked there for two years»).",
      "En informes de avance (progress reports) se usa mucho present perfect: «The team has completed 80 % of the tasks».",
    ],
    deep: {
      origin: "El inglés distingue entre un pasado «cerrado» (con fecha) y un pasado «conectado» con el presente. El auxiliar have indica que el resultado todavía está con nosotros.",
      why: "Si dices cuándo pasó, la acción queda encerrada en ese momento → past simple. Si no dices cuándo y lo que importa es el resultado actual → present perfect.",
      useFor: "Escribir reportes de avance, correos de seguimiento («Have you received the files?») y la sección de resultados de un informe.",
    },
    videos: [{ title: "Past simple vs present perfect", channel: "Inglés para Ingenieros", duration: "9:20", query: "past simple vs present perfect explicacion español" }],
    exercises: [
      {
        id: "ipp-1",
        type: "choice",
        prompt: "«We ___ the new firmware last Monday.»",
        options: [
          { text: "installed", correct: true, why: "«last Monday» es un momento concreto y terminado → past simple." },
          { text: "have installed", why: "Con una fecha concreta (last Monday) no se usa present perfect." },
          { text: "install", why: "La acción ya ocurrió: hace falta un tiempo pasado." },
        ],
      },
      {
        id: "ipp-2",
        type: "choice",
        prompt: "Tu jefe pregunta si ya enviaste el informe. Respondes: «Yes, I ___ it.»",
        options: [
          { text: "sent", why: "En inglés americano se oye, pero sin fecha y con el resultado importando ahora, lo estándar (sobre todo en textos formales) es present perfect." },
          { text: "have already sent", correct: true, why: "«already» + resultado que importa ahora → present perfect." },
          { text: "have sent yesterday", why: "Nunca combines present perfect con una fecha (yesterday)." },
        ],
      },
      {
        id: "ipp-3",
        type: "choice",
        prompt: "«The machine ___ since 2019.» (sigue funcionando)",
        options: [
          { text: "worked", why: "Past simple diría que ya dejó de funcionar." },
          { text: "has worked", correct: true, why: "«since» + algo que sigue hasta hoy → present perfect." },
          { text: "works", why: "«since 2019» une el pasado con el presente: necesitas present perfect." },
        ],
      },
    ],
  },
  {
    id: "ing-future",
    title: "Future: will vs going to",
    summary: "Planes, predicciones y decisiones en reuniones de proyecto.",
    difficulty: 1,
    minutes: 15,
    theory: [
      "Going to = plan ya decidido o predicción con evidencia: «We are going to replace the pump next week», «Look at those clouds, it is going to rain».",
      "Will = decisión en el momento, promesa u opinión: «I will send you the file now», «I think the test will pass».",
      "En especificaciones y normas, will/shall describen lo que el sistema hará: «The valve will close automatically».",
      "Present continuous también expresa planes con fecha: «We are meeting the client on Friday».",
    ],
    deep: {
      origin: "«Going to» viene literalmente de «ir hacia»: ya estás en camino hacia esa acción. «Will» viene de «querer»: expresa voluntad o decisión.",
      why: "Si ya hay un plan o pruebas visibles, usa going to; si decides o predices sin pruebas, usa will.",
      useFor: "Reuniones de planificación, cronogramas, correos con compromisos y especificaciones de funcionamiento.",
    },
    videos: [{ title: "Will vs going to", channel: "Inglés para Ingenieros", duration: "8:10", query: "will vs going to explicacion español" }],
    exercises: [
      {
        id: "ifu-1",
        type: "choice",
        prompt: "El teléfono suena y decides contestar: «I ___ answer it.»",
        options: [
          { text: "will", correct: true, why: "Decisión tomada en el momento → will." },
          { text: "am going to", why: "Going to es para planes decididos antes, no para decisiones del momento." },
          { text: "answer", why: "Hace falta una forma de futuro." },
        ],
      },
      {
        id: "ifu-2",
        type: "choice",
        prompt: "El cronograma ya está aprobado: «We ___ install the sensors in March.»",
        options: [
          { text: "will", why: "Funciona, pero para un plan ya decidido suena más natural going to." },
          { text: "are going to", correct: true, why: "Plan decidido de antemano → going to." },
          { text: "going to", why: "Falta el verbo be: «are going to»." },
        ],
      },
    ],
  },
  {
    id: "ing-modals",
    title: "Modals: must, should, can, may",
    summary: "Obligación, recomendación y posibilidad en normas y manuales.",
    difficulty: 2,
    minutes: 20,
    theory: [
      "Must = obligación fuerte (normas de seguridad): «Operators must wear goggles».",
      "Must not = prohibición: «You must not open the panel while it is powered».",
      "Should = recomendación: «The filter should be cleaned every month».",
      "Can = capacidad o permiso: «The robot can lift 20 kg». May = posibilidad o permiso formal: «The device may overheat».",
      "Después de un modal el verbo va SIEMPRE en forma base (sin to, sin -s): «it must be», «she can work».",
    ],
    deep: {
      origin: "Los modales son verbos auxiliares que cambian el «tono» del verbo principal: de obligatorio a recomendado o posible.",
      why: "En un manual, la diferencia entre must y should es legal: must es un requisito; should es buena práctica. Confundirlos cambia la responsabilidad.",
      useFor: "Leer normas (ISO, IEC), etiquetas de seguridad, datasheets y escribir procedimientos.",
    },
    videos: [{ title: "Modal verbs en manuales", channel: "Inglés para Ingenieros", duration: "10:05", query: "modal verbs must should can may explicacion" }],
    exercises: [
      {
        id: "imo-1",
        type: "choice",
        prompt: "Etiqueta de seguridad: «You ___ disconnect the power before opening.» (es obligatorio)",
        options: [
          { text: "should", why: "Should es solo una recomendación; aquí es obligatorio." },
          { text: "must", correct: true, why: "Obligación de seguridad → must." },
          { text: "may", why: "May indica posibilidad o permiso, no obligación." },
        ],
      },
      {
        id: "imo-2",
        type: "choice",
        prompt: "¿Cuál es correcta?",
        options: [
          { text: "The motor can to run at 3000 rpm.", why: "Después de un modal no va «to»." },
          { text: "The motor cans run at 3000 rpm.", why: "Los modales no llevan -s." },
          { text: "The motor can run at 3000 rpm.", correct: true, why: "Modal + verbo base." },
        ],
      },
    ],
  },
  {
    id: "ing-conditionals",
    title: "Conditionals 0, 1 and 2",
    summary: "«Si pasa esto, entonces…»: causa y efecto en inglés.",
    difficulty: 2,
    hard: true,
    minutes: 25,
    theory: [
      "Zero conditional (hechos científicos): If + present, present. «If you heat water to 100 °C, it boils».",
      "First conditional (posibilidad real futura): If + present, will + verbo. «If the voltage drops, the system will shut down».",
      "Second conditional (hipotético o improbable): If + past, would + verbo. «If we had more budget, we would buy a 3D printer».",
      "La coma va solo cuando la cláusula con if va primero: «The system will stop if it overheats» (sin coma).",
    ],
    deep: {
      origin: "Cada tipo combina tiempos verbales para mostrar qué tan real es la condición: siempre (0), probable (1) o imaginaria (2).",
      why: "Correr el tiempo verbal hacia el pasado (had, would) «aleja» la situación de la realidad: por eso el segundo condicional suena hipotético.",
      useFor: "Describir el comportamiento de sistemas, escribir alarmas y modos de falla, y plantear alternativas en propuestas.",
    },
    videos: [{ title: "Conditionals 0, 1, 2", channel: "Inglés para Ingenieros", duration: "12:30", query: "zero first second conditional explicacion español" }],
    exercises: [
      {
        id: "ico-1",
        type: "choice",
        prompt: "«If the temperature exceeds 80 °C, the fan ___ on.»",
        options: [
          { text: "will turn", correct: true, why: "Posibilidad real futura → first conditional: will + verbo." },
          { text: "would turn", why: "Would es para situaciones hipotéticas (second conditional)." },
          { text: "turned", why: "La cláusula principal del first conditional usa will." },
        ],
      },
      {
        id: "ico-2",
        type: "choice",
        prompt: "«If I ___ a drone, I would map the whole campus.» (no tengo uno)",
        options: [
          { text: "have", why: "Have sería first conditional (situación real)." },
          { text: "had", correct: true, why: "Situación imaginaria → If + past (had), would + verbo." },
          { text: "will have", why: "Nunca va will en la cláusula con if." },
        ],
      },
      {
        id: "ico-3",
        type: "choice",
        prompt: "«If you mix an acid and a base, they ___ salt and water.»",
        options: [
          { text: "form", correct: true, why: "Hecho científico que siempre ocurre → zero conditional: present, present." },
          { text: "would form", why: "No es hipotético: siempre pasa." },
          { text: "formed", why: "Para hechos generales se usa presente." },
        ],
      },
    ],
  },
  {
    id: "ing-prepositions",
    title: "Prepositions & connectors",
    summary: "In, on, at… y las palabras que unen ideas en un texto técnico.",
    difficulty: 1,
    minutes: 15,
    theory: [
      "Lugar: in (dentro de: in the box), on (sobre una superficie: on the table), at (en un punto: at the station), under, above, next to, between.",
      "Tiempo: at + hora (at 9:00), on + día (on Monday), in + mes/año (in May, in 2025), for + duración (for two hours), since + inicio (since 8:00).",
      "Conectores: however (sin embargo), therefore (por lo tanto), although (aunque), because (porque), in addition (además), whereas (mientras que).",
      "Los conectores organizan un informe: causa → because, consecuencia → therefore, contraste → however.",
    ],
    deep: {
      origin: "Las preposiciones de lugar y tiempo comparten la misma lógica: at = punto, on = superficie / día, in = espacio cerrado / período largo.",
      why: "Pensar en «punto, superficie, recipiente» te ayuda a elegir sin memorizar listas: at 5 pm (punto en el reloj), on Monday (un día «plano»), in 2025 (un año que «contiene» meses).",
      useFor: "Describir la ubicación de componentes en planos, escribir cronogramas y unir ideas en informes y abstracts.",
    },
    videos: [{ title: "Preposiciones in, on, at", channel: "Inglés para Ingenieros", duration: "7:30", query: "preposiciones in on at explicacion español" }],
    exercises: [
      {
        id: "ipr-1",
        type: "choice",
        prompt: "«The fuse is ___ the left side of the panel.»",
        options: [
          { text: "in", why: "In es para dentro de un espacio cerrado." },
          { text: "on", correct: true, why: "On the left/right side: sobre una superficie o lado." },
          { text: "at", why: "At se usa para un punto preciso." },
        ],
      },
      {
        id: "ipr-2",
        type: "choice",
        prompt: "«The test failed; ___, the design must be revised.»",
        options: [
          { text: "however", why: "However muestra contraste, y aquí hay una consecuencia." },
          { text: "therefore", correct: true, why: "Consecuencia lógica → therefore (por lo tanto)." },
          { text: "although", why: "Although (aunque) introduce una concesión, no una consecuencia." },
        ],
      },
    ],
  },
  {
    id: "ing-emails",
    title: "Technical emails & reports",
    summary: "Escribir correos y reportes claros a clientes y profesores.",
    difficulty: 2,
    minutes: 20,
    theory: [
      "Estructura de un correo: Subject (asunto concreto) → Greeting (Dear Dr. Smith,) → Purpose (I am writing to…) → Details → Request (Could you…?) → Closing (Best regards,).",
      "Frases útiles: «Please find attached…» (adjunto…), «I would appreciate it if…», «Could you please confirm…?», «Looking forward to your reply».",
      "Un informe técnico sigue: Abstract → Introduction → Method → Results → Discussion → Conclusion.",
      "Registro formal: evita contracciones (I'm → I am), abreviaturas de chat (u, pls) y frases demasiado directas («Send me the file»).",
    ],
    deep: {
      origin: "El inglés profesional prefiere la cortesía indirecta: pedir con «Could you…?» suena más respetuoso que una orden.",
      why: "Un asunto claro y una petición concreta hacen que te respondan más rápido: la otra persona sabe en segundos qué necesitas.",
      useFor: "Pedir información a proveedores, escribir a profesores o empresas para prácticas, y entregar informes de laboratorio.",
    },
    videos: [{ title: "Cómo escribir emails formales en inglés", channel: "Inglés para Ingenieros", duration: "11:40", query: "como escribir email formal en ingles" }],
    exercises: [
      {
        id: "iem-1",
        type: "choice",
        prompt: "¿Cuál es el mejor inicio para un correo a un proveedor que no conoces?",
        options: [
          { text: "Hey! What's up?", why: "Demasiado informal para un contacto profesional." },
          { text: "Dear Mr. Lee, I am writing to request a quotation for…", correct: true, why: "Saludo formal + propósito claro desde la primera línea." },
          { text: "Send me the price.", why: "Es una orden directa: suena descortés." },
        ],
      },
      {
        id: "iem-2",
        type: "choice",
        prompt: "Para decir «te adjunto el informe» escribes:",
        options: [
          { text: "Please find attached the report.", correct: true, why: "Frase estándar en correos profesionales." },
          { text: "I attach you the report.", why: "Calco del español; no se usa así." },
          { text: "Here go the report.", why: "Gramaticalmente incorrecto e informal." },
        ],
      },
    ],
  },
];
