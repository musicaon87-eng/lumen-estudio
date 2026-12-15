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
    id: "protoboard",
    name: "Protoboard",
    short: "Arma circuitos sin soldar",
    what: "Placa con agujeros conectados por dentro. Permite probar circuitos rápido y cambiarlos sin soldar.",
    read: ["Las columnas numeradas: los 5 agujeros a-e de una misma columna están unidos (y f-j entre sí).", "La canaleta central separa las dos mitades: ahí se ponen los circuitos integrados.", "Los rieles laterales (+ rojo / − azul) están unidos a lo largo: ahí va la alimentación."],
    typical: "830 o 400 puntos",
    symbolNote: "No aparece en el diagrama: solo es el soporte. En el esquema, cada columna conectada es simplemente un cable.",
  },
];
