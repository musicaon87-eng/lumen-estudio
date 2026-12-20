import type { TopicFormulario } from "./tipos";

/** Formulario de Inglés técnico: estructuras, palabras clave y reglas de forma de cada tema. */
const TITLES = { formulas: "Estructuras", constants: "Palabras clave", units: "Formas y reglas" };

export const FORMULARIO_INGLES: Record<string, TopicFormulario> = {
  "ing-vocab": {
    titles: TITLES,
    formulas: [
      { f: "raíz + -ment / -tion = sustantivo", name: "Formar el sustantivo (la cosa o la acción)", vars: "measure → measurement: «The measurement is accurate» (La medición es precisa)." },
      { f: "raíz + -able / -ible = adjetivo", name: "Formar el adjetivo (que se puede…)", vars: "adjust → adjustable: «The screw is adjustable» (El tornillo es ajustable)." },
      { f: "raíz + -er / -or = máquina o persona", name: "Quién o qué hace la acción", vars: "test → tester: «Use a voltage tester» (Usa un probador de voltaje)." },
      { f: "adjetivo + -en = verbo", name: "Convertir una cualidad en acción", vars: "tight → tighten: «Tighten the bolt» (Aprieta el perno)." },
    ],
    constants: [
      { name: "actually", value: "en realidad (no «actualmente», que es currently)" },
      { name: "assist", value: "ayudar (asistir a clase es attend)" },
      { name: "carpet", value: "alfombra (carpeta es folder)" },
      { name: "sensible", value: "sensato (sensible es sensitive)" },
      { name: "eventually", value: "finalmente, con el tiempo (no «eventualmente»)" },
      { name: "loosen / remove", value: "aflojar / retirar" },
    ],
    units: [
      { mag: "inch (in)", unit: "pulgada", note: "2,54 cm" },
      { mag: "foot (ft)", unit: "pie", note: "30,48 cm = 12 inches" },
      { mag: "pound (lb)", unit: "libra", note: "≈ 0,454 kg" },
      { mag: "gauge (AWG)", unit: "calibre de cable", note: "número mayor = cable más delgado" },
      { mag: "psi", unit: "libras por pulgada cuadrada", note: "1 psi ≈ 6,9 kPa" },
    ],
    tips: [
      "No traduzcas palabra por palabra: busca el verbo y el objeto y deduce el resto.",
      "Si una palabra se parece mucho al español, sospecha: puede ser un falso amigo.",
      "Aprende cada palabra con su familia (verbo, sustantivo, adjetivo).",
    ],
  },

  "ing-present": {
    titles: TITLES,
    formulas: [
      { f: "Sujeto (he/she/it) + verbo-s (+ complemento)", name: "Afirmativa en tercera persona: procesos y hechos", vars: "«The motor converts energy» (El motor convierte energía)." },
      { f: "Sujeto (I/you/we/they) + verbo base", name: "Afirmativa en plural u otras personas", vars: "«The sensors measure pressure» (Los sensores miden la presión)." },
      { f: "Sujeto + does / do + not + verbo base", name: "Negativa (la -s pasa a does)", vars: "«The fan does not stop» (El ventilador no se detiene)." },
      { f: "Does / Do + sujeto + verbo base …?", name: "Pregunta", vars: "«Does the valve close automatically?» (¿La válvula se cierra sola?)." },
    ],
    constants: [
      { name: "always / usually / often", value: "siempre / normalmente / a menudo" },
      { name: "every day / every cycle", value: "todos los días / en cada ciclo" },
      { name: "first, then, next, finally", value: "primero, luego, después, finalmente (para ordenar pasos)" },
      { name: "when / as soon as", value: "cuando / en cuanto («When the tank is full, the pump stops»)" },
    ],
    units: [
      { mag: "Regla general", unit: "+ -s", note: "measure → measures, convert → converts" },
      { mag: "Termina en -s, -sh, -ch, -x, -o", unit: "+ -es", note: "push → pushes, reach → reaches, go → goes" },
      { mag: "Consonante + y", unit: "y → -ies", note: "carry → carries (pero play → plays)" },
      { mag: "Irregular", unit: "have → has", note: "«The circuit has two resistors»" },
    ],
    tips: [
      "Una máquina, un sensor o un sistema = it → el verbo lleva -s.",
      "En la negativa y la pregunta la -s se va a does: «does not measure», no «does not measures».",
      "Si el sujeto es plural (the sensors = they), el verbo va sin -s.",
    ],
  },

  "ing-pasiva": {
    titles: TITLES,
    formulas: [
      { f: "Sujeto + is / are + participio", name: "Pasiva en presente: procesos y normas", vars: "«The data is stored in the cloud» (Los datos se guardan en la nube)." },
      { f: "Sujeto + was / were + participio", name: "Pasiva en pasado: métodos de un informe", vars: "«The samples were heated to 200 °C» (Las muestras se calentaron a 200 °C)." },
      { f: "Sujeto + will be + participio", name: "Pasiva en futuro: planes", vars: "«The bridge will be inspected next week» (El puente será inspeccionado la próxima semana)." },
      { f: "Sujeto + modal + be + participio", name: "Pasiva con modal: instrucciones", vars: "«The filter must be replaced» (El filtro debe cambiarse)." },
      { f: "… + by + quién", name: "Agente (opcional, solo si importa)", vars: "«The bridge was designed by a local firm» (El puente fue diseñado por una empresa local)." },
    ],
    constants: [
      { name: "by", value: "por (quién hizo la acción)" },
      { name: "is / are", value: "presente (singular / plural)" },
      { name: "was / were", value: "pasado (singular / plural)" },
      { name: "will be", value: "futuro" },
      { name: "has been / have been", value: "present perfect pasivo («The test has been completed»)" },
    ],
    units: [
      { mag: "Regulares", unit: "+ -ed", note: "test → tested, heat → heated, store → stored" },
      { mag: "build / make", unit: "built / made", note: "«The bridge was built in 1990»" },
      { mag: "write / take", unit: "written / taken", note: "«The measurement was taken at 20 °C»" },
      { mag: "send / cut", unit: "sent / cut", note: "«The files were sent»" },
      { mag: "Negativa / pregunta", unit: "be + not · Be + sujeto…?", note: "«was not saved» · «Was it saved?»" },
    ],
    tips: [
      "Be va en el mismo tiempo que el verbo de la frase activa; el participio no cambia.",
      "El «se» impersonal del español («se calentó», «se mide») casi siempre se traduce con pasiva.",
      "Error típico: «is test» o «was build»; siempre va el participio: «is tested», «was built».",
    ],
  },

  "ing-manuales": {
    titles: TITLES,
    formulas: [
      { f: "Verbo base + complemento (sin sujeto)", name: "Imperativo: instrucciones de un manual", vars: "«Connect the ground wire first» (Conecta primero el cable de tierra)." },
      { f: "Do not + verbo base", name: "Prohibición en un manual", vars: "«Do not exceed 5 V» (No superes 5 V)." },
      { f: "Skimming → sección → scanning", name: "Estrategia de lectura de un datasheet", vars: "Títulos y tablas → «Electrical Characteristics» → buscar «Supply current»." },
    ],
    constants: [
      { name: "Absolute Maximum Ratings", value: "límites que no se deben superar (daño permanente)" },
      { name: "Recommended Operating Conditions", value: "rango de uso normal" },
      { name: "Electrical Characteristics", value: "valores Min, Typ y Max en funcionamiento" },
      { name: "Pin Configuration / Pinout", value: "función de cada pin" },
      { name: "Warning / Caution / Note", value: "peligro para personas / riesgo para el equipo / información útil" },
      { name: "Supply voltage / current", value: "voltaje / corriente de alimentación" },
    ],
    units: [
      { mag: "Min / Typ / Max", unit: "mínimo / típico / máximo" },
      { mag: "Ta = 25 °C", unit: "temperatura ambiente de la prueba" },
      { mag: "Vcc / VDD", unit: "voltaje de alimentación" },
      { mag: "GND", unit: "tierra (ground)" },
      { mag: "N/C", unit: "no connection: pin sin conectar" },
    ],
    tips: [
      "No uses el componente en el valor de «Absolute Maximum Ratings»: usa el rango recomendado.",
      "Lee primero títulos, tablas y negritas; no el texto completo.",
      "Fíjate en las condiciones de cada tabla (temperatura, voltaje): el dato cambia si cambian.",
    ],
  },

  "ing-comparatives": {
    titles: TITLES,
    formulas: [
      { f: "Adjetivo corto + -er + than", name: "Comparativo de adjetivos de una sílaba", vars: "«Motor A is lighter than Motor B» (El motor A es más liviano que el B)." },
      { f: "more + adjetivo largo + than", name: "Comparativo de adjetivos de dos sílabas o más", vars: "«LED lamps are more efficient than halogen lamps» (Las LED son más eficientes que las halógenas)." },
      { f: "the + adjetivo corto + -est", name: "Superlativo corto (grupo de tres o más)", vars: "«This is the fastest processor» (Este es el procesador más rápido)." },
      { f: "the most + adjetivo largo", name: "Superlativo largo", vars: "«the most reliable design» (el diseño más confiable)." },
      { f: "as + adjetivo + as", name: "Igualdad (tan … como)", vars: "«This pump is as powerful as the old one» (Esta bomba es tan potente como la antigua)." },
    ],
    constants: [
      { name: "than", value: "que (en comparaciones)" },
      { name: "of the three / on the market", value: "de los tres / del mercado (pistas de superlativo)" },
      { name: "not as … as", value: "no tan … como" },
      { name: "less … than", value: "menos … que («less expensive than»)" },
      { name: "much / slightly + comparativo", value: "mucho / un poco más («much lighter», «slightly faster»)" },
    ],
    units: [
      { mag: "Consonante-vocal-consonante", unit: "se dobla la consonante", note: "big → bigger → the biggest; hot → hotter" },
      { mag: "Termina en -e", unit: "solo -r / -st", note: "safe → safer → the safest" },
      { mag: "Consonante + y", unit: "y → -ier / -iest", note: "easy → easier, heavy → the heaviest" },
      { mag: "good / bad", unit: "better, the best / worse, the worst", note: "irregulares" },
      { mag: "far", unit: "farther (further), the farthest", note: "irregular" },
    ],
    tips: [
      "Nunca juntes more con -er: «more faster» ✗ → «faster» ✓.",
      "Comparativo = dos cosas (than); superlativo = el extremo de un grupo (the).",
      "Es «than», no «that»: «bigger than».",
    ],
  },

  "ing-past-perfect": {
    titles: TITLES,
    formulas: [
      { f: "Sujeto + verbo-ed / irregular (+ cuándo)", name: "Past simple: acción terminada con fecha", vars: "«We installed the sensors on Monday» (Instalamos los sensores el lunes)." },
      { f: "Sujeto + did not + verbo base · Did + sujeto + verbo base?", name: "Past simple: negativa y pregunta", vars: "«We did not test it» · «Did you test it?» (No lo probamos · ¿Lo probaste?)." },
      { f: "Sujeto + have / has + participio", name: "Present perfect: resultado que importa hoy, sin fecha", vars: "«The team has completed 80 % of the tasks» (El equipo ya completó el 80 % de las tareas)." },
      { f: "Sujeto + have / has + participio + since / for", name: "Present perfect: algo que sigue hasta hoy", vars: "«The machine has worked since 2019» (La máquina funciona desde 2019)." },
    ],
    constants: [
      { name: "yesterday, last week, ago, in 2020", value: "piden past simple (hay fecha)" },
      { name: "already", value: "ya («I have already sent it»)" },
      { name: "yet", value: "todavía (negativa) / ya (pregunta), al final: «Has it arrived yet?»" },
      { name: "just", value: "recién, acabo de («We have just finished»)" },
      { name: "since", value: "desde (un momento): since 2019, since Monday" },
      { name: "for", value: "durante (una duración): for two years" },
    ],
    units: [
      { mag: "Regulares", unit: "+ -ed", note: "test → tested → tested" },
      { mag: "build", unit: "built · built" },
      { mag: "send", unit: "sent · sent" },
      { mag: "write", unit: "wrote · written" },
      { mag: "do / go", unit: "did · done / went · gone" },
      { mag: "find / make", unit: "found · found / made · made" },
    ],
    tips: [
      "Nunca pongas fecha al present perfect: «I have sent it yesterday» ✗ → «I sent it yesterday» ✓.",
      "«Trabajo aquí desde 2022» = «I have worked here since 2022», no «I work here since».",
      "Con does/did el verbo vuelve a la forma base: «did not test», no «did not tested».",
    ],
  },

  "ing-future": {
    titles: TITLES,
    formulas: [
      { f: "Sujeto + am / is / are + going to + verbo base", name: "Going to: plan decidido o predicción con evidencia", vars: "«We are going to replace the pump next week» (Vamos a cambiar la bomba la próxima semana)." },
      { f: "Sujeto + will + verbo base", name: "Will: decisión del momento, promesa u opinión", vars: "«I will send you the file now» (Te envío el archivo ahora)." },
      { f: "Sujeto + will not (won't) + verbo base · Will + sujeto + verbo?", name: "Will: negativa y pregunta", vars: "«It will not start» · «Will it work?» (No arrancará · ¿Funcionará?)." },
      { f: "Sujeto + am / is / are + verbo-ing + fecha", name: "Present continuous: cita ya acordada", vars: "«We are meeting the client on Friday» (Nos reunimos con el cliente el viernes)." },
      { f: "The system + shall + verbo base", name: "Shall: requisito en una especificación", vars: "«The system shall operate at 220 V» (El sistema deberá operar a 220 V)." },
    ],
    constants: [
      { name: "I think / probably", value: "creo que / probablemente → will" },
      { name: "I promise", value: "lo prometo → will" },
      { name: "next week / tomorrow / in March", value: "la próxima semana / mañana / en marzo" },
      { name: "schedule / deadline", value: "cronograma / fecha límite" },
      { name: "Look! / evidencia visible", value: "→ going to («It is going to fail»)" },
    ],
    units: [
      { mag: "I", unit: "am going to · will" },
      { mag: "he / she / it", unit: "is going to · will", note: "will nunca lleva -s" },
      { mag: "we / you / they", unit: "are going to · will" },
      { mag: "Contracciones", unit: "won't = will not", note: "en textos formales, mejor sin contraer" },
    ],
    tips: [
      "Going to siempre necesita be: «We are going to test», no «We going to test».",
      "Después de will no va to: «I will call you», no «I will to call you».",
      "Pregúntate: ¿ya estaba decidido? Sí → going to; lo decido ahora → will.",
    ],
  },

  "ing-modals": {
    titles: TITLES,
    formulas: [
      { f: "Sujeto + must + verbo base", name: "Obligación (requisito)", vars: "«Operators must wear goggles» (Los operarios deben usar gafas)." },
      { f: "Sujeto + must not + verbo base", name: "Prohibición", vars: "«You must not open the panel while it is powered» (No debes abrir el panel con energía)." },
      { f: "Sujeto + should + verbo base", name: "Recomendación (buena práctica)", vars: "«You should check the oil weekly» (Deberías revisar el aceite cada semana)." },
      { f: "Sujeto + can / may + verbo base", name: "Capacidad / posibilidad", vars: "«The robot can lift 20 kg» · «The device may overheat» (puede levantar · puede sobrecalentarse)." },
      { f: "Sujeto + modal + be + participio", name: "Modal en pasiva", vars: "«The fuse must be replaced» (El fusible debe cambiarse)." },
    ],
    constants: [
      { name: "must", value: "deber (obligatorio)" },
      { name: "must not (mustn't)", value: "prohibido" },
      { name: "don't have to", value: "no es necesario (pero se puede)" },
      { name: "should", value: "debería (recomendado)" },
      { name: "can / cannot (can't)", value: "puede / no puede, no está permitido" },
      { name: "may", value: "puede que, podría (posibilidad) o permiso formal" },
    ],
    units: [
      { mag: "Forma", unit: "modal + verbo base", note: "sin to, sin -s: «it must be», «she can work»" },
      { mag: "Negativa", unit: "modal + not", note: "should not, cannot (una palabra), may not" },
      { mag: "Pregunta", unit: "Modal + sujeto + verbo?", note: "«Can the motor run at 3000 rpm?»" },
      { mag: "Fuerza", unit: "must > should > may / can", note: "de obligatorio a posible" },
    ],
    tips: [
      "must not = prohibido; don't have to = no hace falta. No son lo mismo.",
      "Nunca «must to» ni «cans»: modal + verbo base.",
      "En una etiqueta de seguridad, should no obliga: si es obligatorio, usa must.",
    ],
  },

  "ing-conditionals": {
    titles: TITLES,
    formulas: [
      { f: "If + presente, presente", name: "Zero conditional: hechos que siempre se cumplen", vars: "«If you heat water to 100 °C, it boils» (Si calientas agua a 100 °C, hierve)." },
      { f: "If + presente, will + verbo base", name: "First conditional: posibilidad real futura", vars: "«If the voltage drops, the system will shut down» (Si el voltaje baja, el sistema se apagará)." },
      { f: "If + pasado, would + verbo base", name: "Second conditional: situación imaginaria", vars: "«If we had more budget, we would buy a 3D printer» (Si tuviéramos más presupuesto, compraríamos una impresora 3D)." },
      { f: "Resultado + unless + condición", name: "Unless = if … not", vars: "«The motor will not start unless the door is closed» (El motor no arranca a menos que la puerta esté cerrada)." },
    ],
    constants: [
      { name: "if", value: "si (condición)" },
      { name: "unless", value: "a menos que (= if not)" },
      { name: "when", value: "cuando (algo que seguro pasará)" },
      { name: "would", value: "auxiliar de lo hipotético (-ría)" },
      { name: "If I were you", value: "yo que tú (consejo)" },
    ],
    units: [
      { mag: "Coma", unit: "solo si el if va primero", note: "«If it overheats, it stops» · «It stops if it overheats»" },
      { mag: "be en el tipo 2", unit: "were (formal) para todas las personas", note: "«If it were cheaper, we would buy it»" },
      { mag: "Tipo 0", unit: "siempre (hechos)" },
      { mag: "Tipo 1", unit: "probable (real)" },
      { mag: "Tipo 2", unit: "imaginario o improbable" },
    ],
    tips: [
      "Nunca pongas will ni would en la parte del if: «If it rains», no «If it will rain».",
      "En el tipo 2 el pasado no es pasado: indica que es hipotético.",
      "Decide primero qué tan real es la situación y después elige el tipo.",
    ],
  },

  "ing-prepositions": {
    titles: TITLES,
    formulas: [
      { f: "at + punto · on + superficie · in + espacio cerrado", name: "Preposiciones de lugar", vars: "«The fuse is on the left side of the panel» (El fusible está en el lado izquierdo del panel)." },
      { f: "at + hora · on + día · in + mes / año / período", name: "Preposiciones de tiempo", vars: "«The inspection is on Monday at 9:00» (La inspección es el lunes a las 9:00)." },
      { f: "for + duración · since + momento de inicio", name: "Duración y comienzo", vars: "«The test has run for three hours, since 8:00» (La prueba lleva tres horas, desde las 8:00)." },
      { f: "Idea 1; therefore / however, idea 2", name: "Unir dos ideas con un conector", vars: "«The test failed; therefore, the design must be revised» (La prueba falló; por lo tanto, hay que revisar el diseño)." },
    ],
    constants: [
      { name: "under / above", value: "debajo / encima (sin tocar)" },
      { name: "next to / between", value: "al lado de / entre (dos cosas)" },
      { name: "because", value: "porque (causa)" },
      { name: "therefore / so", value: "por lo tanto / así que (consecuencia)" },
      { name: "however / although / whereas", value: "sin embargo / aunque / mientras que (contraste)" },
      { name: "in addition / moreover", value: "además (adición)" },
    ],
    units: [
      { mag: "at", unit: "at 9:00, at noon, at night, at the station" },
      { mag: "on", unit: "on Monday, on May 3, on the table, on the left" },
      { mag: "in", unit: "in May, in 2025, in the morning, in the box" },
      { mag: "Expresiones fijas", unit: "on time (puntual) · in time (a tiempo, con margen)" },
      { mag: "Puntuación", unit: "; however, … / . Therefore, …", note: "coma después del conector" },
    ],
    tips: [
      "Los días van con on: «on Monday», nunca «in Monday».",
      "since + momento (since 8:00), for + duración (for two hours).",
      "However y therefore no unen dos frases con solo una coma: usa punto o punto y coma antes.",
    ],
  },

  "ing-emails": {
    titles: TITLES,
    formulas: [
      { f: "Subject → Greeting → Purpose → Details → Request → Closing", name: "Estructura de un correo profesional", vars: "«Quotation request – 10 pressure sensors» → «Dear Mr. Lee,» → … → «Best regards,»." },
      { f: "I am writing to + verbo base …", name: "Decir el propósito en la primera línea", vars: "«I am writing to request an extension» (Le escribo para solicitar una prórroga)." },
      { f: "Could you please + verbo base …?", name: "Pedir algo con cortesía", vars: "«Could you please confirm the delivery date?» (¿Podría confirmar la fecha de entrega?)." },
      { f: "Abstract → Introduction → Method → Results → Discussion → Conclusion", name: "Estructura de un informe técnico", vars: "Method, en pasiva: «The samples were tested at 20 °C» (Las muestras se probaron a 20 °C)." },
    ],
    constants: [
      { name: "Dear Professor Smith, / Dear Sir or Madam,", value: "saludo formal / si no sabes el nombre" },
      { name: "Please find attached…", value: "adjunto… (le envío adjunto)" },
      { name: "I would appreciate it if you could…", value: "le agradecería que…" },
      { name: "I look forward to your reply.", value: "quedo atento a su respuesta" },
      { name: "Best regards, / Kind regards,", value: "saludos cordiales" },
      { name: "quotation / deadline / extension", value: "cotización / fecha límite / prórroga" },
    ],
    units: [
      { mag: "I'm / don't", unit: "I am / do not", note: "sin contracciones en textos formales" },
      { mag: "pls / u / thx", unit: "please / you / thank you", note: "nada de abreviaturas de chat" },
      { mag: "Send me…", unit: "Could you please send me…?", note: "de orden a petición" },
      { mag: "Asunto", unit: "concreto y corto", note: "«Lab report 3 – submission»" },
    ],
    tips: [
      "«I attach you the report» es un calco del español: usa «Please find attached the report».",
      "Di para qué escribes en la primera línea, no al final.",
      "Una petición concreta por correo: así te responden más rápido.",
    ],
  },
};
