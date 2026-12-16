export type ComponentId =
  | "resistencia"
  | "led"
  | "bateria"
  | "interruptor"
  | "pulsador"
  | "potenciometro"
  | "ceramico"
  | "electrolitico"
  | "diodo"
  | "transistor"
  | "zumbador"
  | "portapilas"
  | "ldr"
  | "termistor"
  | "zener"
  | "ledrgb"
  | "motor"
  | "rele"
  | "fusible"
  | "ic555"
  | "ic7805"
  | "logica"
  | "lm358"
  | "protoboard";

export interface ComponentInfo {
  id: ComponentId;
  name: string;
  short: string;
  what: string;
  read: string[];
  typical: string;
  symbolNote: string;
}

export const CATALOG: ComponentInfo[] = [
  {
    id: "resistencia",
    name: "Resistencia",
    short: "Limita la corriente",
    what: "Se opone al paso de la corriente. Sirve para proteger componentes (como un LED), dividir voltajes y fijar corrientes.",
    read: ["No tiene polaridad: se puede conectar en cualquier sentido.", "Las bandas de color indican su valor: 2 cifras, multiplicador y tolerancia (o 3 cifras en las de 5 bandas).", "Lee desde el lado contrario a la banda dorada o plateada (la tolerancia queda a la derecha)."],
    typical: "220 Ω, 330 Ω, 1 kΩ, 10 kΩ · potencia ¼ W",
    symbolNote: "IEC: rectángulo. ANSI: línea en zigzag.",
  },
  {
    id: "led",
    name: "LED",
    short: "Diodo que emite luz",
    what: "Diodo que brilla cuando la corriente lo atraviesa en el sentido correcto. Siempre necesita una resistencia en serie.",
    read: ["Ánodo (+): la pata más larga.", "Cátodo (−): la pata corta y el lado plano del borde de la cápsula.", "Dentro, la pieza más grande (yunque) suele ser el cátodo.", "Voltaje directo típico: rojo ≈ 2 V, verde ≈ 2,2 V, azul/blanco ≈ 3 V. Corriente: 10–20 mA."],
    typical: "5 mm · 20 mA · rojo 2 V",
    symbolNote: "Triángulo (sentido de la corriente) con una barra (cátodo) y dos flechas de luz hacia afuera.",
  },
  {
    id: "bateria",
    name: "Batería / pila",
    short: "Fuente de energía",
    what: "Entrega un voltaje continuo (DC). Es la «bomba» que empuja a los electrones por el circuito.",
    read: ["El borne marcado + es el positivo; en la pila AA es el extremo con botón.", "El voltaje está impreso: AA 1,5 V, batería cuadrada 9 V.", "Pilas en serie suman voltajes: 2 × 1,5 V = 3 V."],
    typical: "1,5 V (AA), 3,7 V (litio), 9 V",
    symbolNote: "Placas paralelas: la larga es el + y la corta el −.",
  },
  {
    id: "interruptor",
    name: "Interruptor",
    short: "Abre o cierra el circuito",
    what: "Mantiene su posición: cerrado deja pasar la corriente, abierto la corta. Como el de la luz de tu pieza.",
    read: ["Deslizante SPDT de 3 patas: la central es común y se conecta a una u otra lateral.", "Con un multímetro en modo continuidad puedes ver qué patas se unen en cada posición."],
    typical: "Deslizante SPDT, palanca",
    symbolNote: "Línea con una «compuerta» inclinada que se abre.",
  },
  {
    id: "pulsador",
    name: "Pulsador",
    short: "Conecta solo mientras lo presionas",
    what: "Cierra el circuito solo mientras lo mantienes presionado (normalmente abierto). Se usa como botón de entrada.",
    read: ["Los de 4 patas tienen las patas unidas de a pares: las que están del mismo lado largo ya están conectadas entre sí.", "Al presionar se unen los dos pares.", "Colócalo atravesando la canaleta central de la protoboard."],
    typical: "6 × 6 mm, 4 patas",
    symbolNote: "Contacto con un pulsador encima (T invertida).",
  },
  {
    id: "potenciometro",
    name: "Potenciómetro",
    short: "Resistencia ajustable",
    what: "Resistencia que cambias girando una perilla. Regula brillo, volumen o sirve como entrada analógica.",
    read: ["Tiene 3 patas: las extremas son la resistencia total; la central (cursor) se mueve entre ellas.", "El valor impreso (por ejemplo B10K = 10 kΩ lineal) es la resistencia entre las patas extremas.", "Para usarlo como resistencia variable conecta una extrema y la central."],
    typical: "1 kΩ, 10 kΩ (B = lineal, A = logarítmico)",
    symbolNote: "Resistencia con una flecha que apunta al cursor.",
  },
  {
    id: "ceramico",
    name: "Capacitor cerámico",
    short: "Pequeño almacén de carga",
    what: "Guarda energía por un instante. Se usa para filtrar ruido y estabilizar la alimentación. No tiene polaridad.",
    read: ["El código de 3 cifras está en picofaradios: 2 cifras + cantidad de ceros. 104 = 10 + 0000 pF = 100 000 pF = 100 nF.", "Una letra al final indica tolerancia: J ±5 %, K ±10 %, M ±20 %."],
    typical: "100 nF (104), 22 pF (22)",
    symbolNote: "Dos placas paralelas iguales.",
  },
  {
    id: "electrolitico",
    name: "Capacitor electrolítico",
    short: "Capacitor grande con polaridad",
    what: "Almacena más carga que el cerámico. Se usa en fuentes de poder. ¡Tiene polaridad: al revés puede inflarse o explotar!",
    read: ["La franja clara con signos «−» marca la pata negativa.", "La pata larga es la positiva.", "Trae impresos capacidad (µF) y voltaje máximo (V): usa uno con voltaje mayor al del circuito."],
    typical: "100 µF 25 V, 1000 µF 16 V",
    symbolNote: "Una placa recta (+) y una curva (−), o placas con un signo +.",
  },
  {
    id: "diodo",
    name: "Diodo rectificador",
    short: "Deja pasar la corriente en un solo sentido",
    what: "Como una válvula: conduce de ánodo a cátodo y bloquea al revés. Protege contra conexiones invertidas.",
    read: ["La banda gris o blanca marca el cátodo (−).", "Al conducir «gasta» ≈ 0,7 V (silicio).", "Código impreso, por ejemplo 1N4007: 1 A, 1000 V."],
    typical: "1N4007, 1N4148",
    symbolNote: "Triángulo que apunta hacia una barra: la barra es el cátodo, igual que la banda.",
  },
  {
    id: "transistor",
    name: "Transistor NPN",
    short: "Interruptor o amplificador controlado",
    what: "Una corriente pequeña en la base (B) controla una corriente grande entre colector (C) y emisor (E). Permite que una placa como Arduino encienda motores.",
    read: ["Cápsula TO-92: con la cara plana hacia ti y las patas hacia abajo, en el 2N2222A/BC547 el orden es E-B-C (verifica siempre el datasheet de tu modelo).", "Emisor (E): sale la corriente (va a tierra en un NPN).", "La flecha del símbolo está en el emisor y apunta hacia afuera en los NPN."],
    typical: "BC547, 2N2222A, 2N3904",
    symbolNote: "Círculo con base a la izquierda; la flecha del emisor apunta hacia afuera (NPN).",
  },
  {
    id: "zumbador",
    name: "Zumbador (buzzer)",
    short: "Hace sonido",
    what: "Convierte electricidad en sonido. Los activos suenan solos al alimentarlos; los pasivos necesitan una señal que oscile.",
    read: ["Tiene polaridad: el + suele estar marcado y es la pata larga.", "Los activos traen a veces una etiqueta adhesiva que se retira antes de usar."],
    typical: "5 V activo, 12 mm",
    symbolNote: "Semicírculo (bocina) con dos terminales.",
  },
  {
    id: "portapilas",
    name: "Portapilas AA",
    short: "Varias pilas en serie",
    what: "Une 2, 3 o 4 pilas AA en serie: sus voltajes se suman (4 × 1,5 V = 6 V). Cada pila agrega un poco de resistencia interna.",
    read: ["El cable rojo es el + y el negro el −.", "Pilas en serie: los voltajes se suman y la corriente es la misma.", "Las recargables (NiMH) dan 1,2 V cada una, no 1,5 V."],
    typical: "2 × AA = 3 V · 4 × AA = 6 V",
    symbolNote: "Varias celdas seguidas (placa larga + y corta −).",
  },
  {
    id: "ldr",
    name: "LDR (fotorresistencia)",
    short: "Resistencia que cambia con la luz",
    what: "Su resistencia baja cuando recibe luz: ≈ 1 MΩ a oscuras y ≈ 200 Ω al sol. Con otra resistencia forma un divisor que convierte luz en voltaje (luces automáticas).",
    read: ["No tiene polaridad.", "La pista en zigzag de la cara es el material sensible (sulfuro de cadmio).", "No trae un valor impreso: se mide con el multímetro a oscuras y con luz."],
    typical: "GL5528: 10–20 kΩ con luz de oficina",
    symbolNote: "Resistencia dentro de un círculo con dos flechas de luz que entran.",
  },
  {
    id: "termistor",
    name: "Termistor NTC",
    short: "Resistencia que cambia con la temperatura",
    what: "NTC = coeficiente negativo: cuando se calienta su resistencia baja. Se usa en termómetros, cargadores y alarmas de temperatura.",
    read: ["El número impreso es su valor a 25 °C: 103 = 10 kΩ.", "No tiene polaridad.", "El dato β (por ejemplo 3950) dice qué tan rápido cambia con la temperatura."],
    typical: "NTC 10 kΩ, β = 3950",
    symbolNote: "Resistencia cruzada por una línea inclinada con una «t°».",
  },
  {
    id: "zener",
    name: "Diodo zener",
    short: "Mantiene un voltaje fijo",
    what: "En directa conduce como un diodo normal. Conectado al revés, conduce cuando el voltaje supera su valor (por ejemplo 5,1 V) y lo mantiene casi fijo: un regulador sencillo.",
    read: ["La banda marca el cátodo: en el uso típico va hacia el +.", "El voltaje viene impreso: 1N4733 = 5,1 V; o en el cuerpo «5V1».", "Siempre lleva una resistencia en serie que limite la corriente."],
    typical: "1N4733 (5,1 V, ½ W), 1N4742 (12 V)",
    symbolNote: "Como un diodo, pero la barra del cátodo tiene «alas» en forma de Z.",
  },
  {
    id: "ledrgb",
    name: "LED RGB",
    short: "Tres LED en uno",
    what: "Contiene un LED rojo, uno verde y uno azul. Mezclando su brillo se logran casi todos los colores.",
    read: ["4 patas: la más larga es el común.", "Cátodo común: la larga va al −; ánodo común: va al +.", "Cada color necesita su propia resistencia (rojo ≈ 2 V; verde y azul ≈ 3 V)."],
    typical: "5 mm, cátodo común, 20 mA por color",
    symbolNote: "Tres símbolos de LED unidos por el cátodo.",
  },
  {
    id: "motor",
    name: "Motor DC",
    short: "Convierte electricidad en giro",
    what: "Al pasar corriente, un electroimán empuja al eje y lo hace girar. Si inviertes la polaridad gira al revés.",
    read: ["No tiene polaridad fija: el sentido depende de cómo lo conectes.", "Consume mucha corriente (cientos de mA): se maneja con un transistor o un relé, nunca directo desde un integrado.", "Al arrancar pide aún más corriente (corriente de arranque)."],
    typical: "Motor 3–6 V, 100–500 mA",
    symbolNote: "Círculo con una M.",
  },
  {
    id: "rele",
    name: "Relé",
    short: "Interruptor movido por un electroimán",
    what: "Una corriente pequeña por la bobina mueve un contacto que puede encender cargas grandes (un foco, una bomba). Los dos circuitos quedan separados.",
    read: ["Bobina: 2 patas (el voltaje viene impreso: 5 V, 12 V).", "COM es el común; NO está abierto en reposo; NC está cerrado en reposo.", "El dato «10 A 250 VAC» es lo que aguantan sus contactos.", "Siempre lleva un diodo en paralelo con la bobina."],
    typical: "SRD-05VDC-SL-C (bobina 5 V, contactos 10 A)",
    symbolNote: "Un rectángulo (bobina) y un interruptor unido por una línea de trazos.",
  },
  {
    id: "fusible",
    name: "Fusible",
    short: "Protege contra sobrecorriente",
    what: "Un hilo fino que se funde si pasa más corriente de la que aguanta y abre el circuito antes de que algo se queme o se incendie.",
    read: ["El valor viene grabado en la tapa: 250 mA, 1 A, 5 A.", "«F» significa rápido y «T», retardado (aguanta picos de arranque).", "Si se fundió, el hilo se ve cortado o el vidrio ennegrecido."],
    typical: "5 × 20 mm, 250 mA a 5 A",
    symbolNote: "Rectángulo con una línea que lo atraviesa.",
  },
  {
    id: "ic555",
    name: "Temporizador NE555",
    short: "Hace pulsos y parpadeos",
    what: "Integrado de 8 patas que genera señales que cambian solas en el tiempo: hace parpadear LED, produce tonos y temporiza. Su frecuencia la fijan dos resistencias y un capacitor.",
    read: ["La muesca o el punto marcan la pata 1; se cuenta en sentido antihorario visto desde arriba.", "8 = VCC (+), 1 = GND (−), 3 = salida, 4 = reset (al +).", "Frecuencia en modo astable: f = 1,44 / ((R1 + 2·R2)·C)."],
    typical: "NE555P (DIP-8), 4,5 a 16 V",
    symbolNote: "Rectángulo con sus 8 patas numeradas.",
  },
  {
    id: "ic7805",
    name: "Regulador 7805",
    short: "Saca 5 V fijos",
    what: "Recibe de 7 a 35 V y entrega 5 V estables, aunque la batería se descargue. El sobrante se convierte en calor.",
    read: ["Con las letras hacia ti: IN – GND – OUT (izquierda a derecha).", "La aleta metálica está unida a GND y sirve para atornillar un disipador.", "Se recomiendan capacitores en la entrada (0,33 µF) y en la salida (0,1 µF)."],
    typical: "LM7805 (TO-220), 1,5 A",
    symbolNote: "Rectángulo con IN, GND y OUT.",
  },
  {
    id: "logica",
    name: "Compuertas lógicas 74HC",
    short: "Toman decisiones con 0 y 1",
    what: "Un chip de 14 patas con 4 compuertas. La AND (74HC08) da 1 solo si ambas entradas son 1; la OR (74HC32), si alguna lo es; la NAND (74HC00) es la AND invertida.",
    read: ["Pata 14 = VCC (5 V) y pata 7 = GND.", "Cada compuerta tiene 2 entradas (A, B) y una salida (Y).", "Familia HC: aguanta máximo 6 V. Las entradas nunca se dejan al aire."],
    typical: "74HC08, 74HC00, 74HC32 (DIP-14)",
    symbolNote: "AND: forma de «D». OR: forma de escudo. NAND: «D» con un circulito en la salida.",
  },
  {
    id: "lm358",
    name: "Amplificador LM358",
    short: "Compara o amplifica voltajes",
    what: "Contiene dos amplificadores operacionales. Usado como comparador, su salida sube si la entrada + es mayor que la −: sirve para alarmas de luz o temperatura.",
    read: ["8 = VCC, 4 = GND.", "Amplificador A: 1 = salida, 2 = entrada −, 3 = entrada +. El B usa 5, 6 y 7.", "Funciona con una sola batería (3 a 32 V)."],
    typical: "LM358N (DIP-8)",
    symbolNote: "Triángulo con entradas + y − y la salida en la punta.",
  },
  {
    id: "protoboard",
    name: "Protoboard",
    short: "Arma circuitos sin soldar",
    what: "Placa con agujeros conectados por dentro. Permite probar circuitos rápido y cambiarlos sin soldar.",
    read: ["Las columnas numeradas: los 5 agujeros a-e de una misma columna están unidos (y f-j entre sí).", "La canaleta central separa las dos mitades: ahí se ponen los circuitos integrados.", "Los rieles laterales (+ rojo / − azul) están unidos a lo largo: ahí va la alimentación."],
    typical: "830 o 400 puntos",
    symbolNote: "No aparece en el diagrama: solo es el soporte. En el esquema, cada columna conectada es simplemente un cable.",
  },
];
