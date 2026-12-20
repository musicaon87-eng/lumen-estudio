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
        steps: [
          "Busca la palabra pista: «last Monday» es un momento concreto y ya terminado.",
          "Regla: si dices cuándo pasó, la acción queda encerrada en ese momento → past simple.",
          "install + ed = installed → «We installed the new firmware last Monday.» = «Instalamos el firmware nuevo el lunes pasado».",
          "«have installed» falla porque el present perfect nunca va con una fecha concreta; «install» está en presente y la acción ya ocurrió.",
        ],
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
        steps: [
          "No hay fecha, y a tu jefe le importa el resultado ahora: ¿el informe ya está enviado o no?",
          "Pasado sin fecha con un resultado que importa hoy → present perfect (have + participio). «Already» (ya) refuerza esa idea.",
          "send → sent (participio irregular) → «Yes, I have already sent it.» = «Sí, ya lo envié».",
          "«sent» se oye en inglés americano informal, pero no es lo estándar en un contexto formal; «have sent yesterday» mezcla present perfect con una fecha, y eso nunca se hace.",
        ],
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
        steps: [
          "Palabras pista: «since 2019» (desde 2019), y el paréntesis aclara que la máquina sigue funcionando.",
          "Algo que empezó en el pasado y continúa hasta hoy → present perfect con since.",
          "Sujeto singular (the machine = it) → has + participio: «The machine has worked since 2019.» = «La máquina funciona desde 2019».",
          "«worked» diría que ya dejó de funcionar; «works» no se combina con since: en español decimos «funciona desde», pero en inglés se usa present perfect.",
        ],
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
        steps: [
          "Lee la situación: el teléfono suena y decides contestar en ese mismo instante. No había un plan previo.",
          "Regla: decisión tomada en el momento → will + verbo base.",
          "«I will answer it.» = «Yo contesto».",
          "«am going to» es para planes decididos antes; «answer» solo no expresa la decisión de hacerlo ahora.",
        ],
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
        steps: [
          "Pista: «el cronograma ya está aprobado» → es un plan decidido de antemano.",
          "Regla: plan decidido antes → be going to + verbo base.",
          "Sujeto «we» → are: «We are going to install the sensors in March.» = «Vamos a instalar los sensores en marzo».",
          "«will» no es un error grave, pero suena a decisión del momento; «going to» sin «are» está incompleto: siempre necesita el verbo be.",
        ],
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
        steps: [
          "El paréntesis lo dice: es obligatorio. Desconectar la energía antes de abrir es una regla de seguridad.",
          "Escala de los modales: must = obligación, should = recomendación, may = posibilidad o permiso.",
          "La obligación pide must: «You must disconnect the power before opening.» = «Debes desconectar la energía antes de abrir».",
          "«should» lo dejaría como un simple consejo y «may» diría que puedes hacerlo si quieres: en una etiqueta de seguridad eso sería peligroso.",
        ],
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
        steps: [
          "Regla de los modales: después de can, must, should o may va el verbo en forma base.",
          "Forma base significa sin «to» delante y sin -s al final, aunque el sujeto sea «it» (the motor).",
          "Por eso la correcta es «The motor can run at 3000 rpm.» = «El motor puede girar a 3000 rpm».",
          "«can to run» falla por el «to» y «cans» falla porque los modales nunca llevan -s.",
        ],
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
        steps: [
          "Analiza la situación: que la temperatura supere 80 °C es algo que de verdad puede pasar.",
          "Posibilidad real → first conditional: If + presente, will + verbo base.",
          "La parte del if ya está en presente (exceeds); en el resultado va «will turn»: «If the temperature exceeds 80 °C, the fan will turn on.» = «Si la temperatura supera 80 °C, el ventilador se encenderá».",
          "«would turn» es para situaciones imaginarias (second conditional) y «turned» no sirve para el resultado de una condición futura.",
        ],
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
        steps: [
          "Pista: «no tengo uno». La situación es imaginaria, no real.",
          "Situación imaginaria → second conditional: If + pasado, would + verbo base. La segunda mitad ya trae «would map».",
          "El pasado de have es had: «If I had a drone, I would map the whole campus.» = «Si tuviera un dron, mapearía todo el campus».",
          "«have» sería para una situación real (first conditional, que usa will) y «will have» nunca va en la parte del if.",
        ],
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
        steps: [
          "Mezclar un ácido y una base siempre produce sal y agua: es un hecho científico.",
          "Hechos que siempre se cumplen → zero conditional: If + presente, presente.",
          "Sujeto plural (they) → verbo sin -s: «If you mix an acid and a base, they form salt and water.» = «Si mezclas un ácido y una base, forman sal y agua».",
          "«would form» lo volvería hipotético y «formed» lo pondría en el pasado, cuando es una verdad general.",
        ],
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
        steps: [
          "Piensa en la imagen: un lado del panel es una superficie, no un recipiente ni un punto.",
          "Regla: at = punto, on = superficie, in = dentro de algo cerrado.",
          "Además, «on the left / right side» es una expresión fija: «The fuse is on the left side of the panel.» = «El fusible está en el lado izquierdo del panel».",
          "«in» indicaría que está dentro de algo; «at» se usa para un punto preciso (at the corner, at the station).",
        ],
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
        steps: [
          "Mira la relación entre las dos ideas: la prueba falló → por eso hay que revisar el diseño. La segunda es consecuencia de la primera.",
          "Conector de consecuencia: therefore (por lo tanto). La causa sería because y el contraste, however.",
          "«The test failed; therefore, the design must be revised.» = «La prueba falló; por lo tanto, hay que revisar el diseño».",
          "«however» (sin embargo) anunciaría algo contrario y «although» (aunque) introduce una concesión: ninguno expresa consecuencia.",
        ],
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
        steps: [
          "Situación: un proveedor que no conoces → necesitas registro formal y un propósito claro.",
          "Un buen inicio tiene saludo formal (Dear + Mr./Ms. + apellido) y la frase de propósito «I am writing to…».",
          "Por eso: «Dear Mr. Lee, I am writing to request a quotation for…» = «Estimado Sr. Lee: le escribo para solicitar una cotización de…».",
          "«Hey! What's up?» es de chat entre amigos, y «Send me the price» es una orden directa sin saludo: suena descortés.",
        ],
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
        steps: [
          "Buscas la fórmula fija para avisar que va un archivo adjunto.",
          "En correos profesionales se usa «Please find attached…» (literalmente: «por favor encuentre adjunto…»).",
          "«Please find attached the report.» = «Le adjunto el informe».",
          "«I attach you the report» es un calco del español («te adjunto»), y «Here go the report» tiene un error de concordancia (sería «Here is») y es informal.",
        ],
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
