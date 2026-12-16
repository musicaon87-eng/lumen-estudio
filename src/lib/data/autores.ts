/** Breves biografías de las personas citadas en la app (la clave coincide con el retrato en /public/autores). */
export interface Autor {
  id: string;
  name: string;
  dates: string;
  field: string;
  /** Lugar de nacimiento. */
  origin: string;
  bio: string[];
  contributions: string[];
  /** Por qué le importa a un estudiante de ingeniería. */
  forYou: string;
}

export const AUTORES: Autor[] = [
  {
    id: "franklin",
    name: "Benjamin Franklin",
    dates: "1706–1790",
    field: "Inventor, científico y estadista",
    origin: "Boston (actual EE. UU.)",
    bio: [
      "Fue el decimoquinto de diecisiete hijos de un fabricante de velas y dejó la escuela a los diez años.",
      "Aprendió el oficio de impresor y se educó leyendo por su cuenta; con su imprenta publicó el popular «Almanaque del pobre Richard».",
      "Estudió la electricidad con experimentos célebres, como el de la cometa en una tormenta, y mostró que el rayo es una descarga eléctrica.",
      "Participó en la redacción y firma de la Declaración de Independencia y de la Constitución de Estados Unidos, y fue embajador en Francia.",
    ],
    contributions: [
      "El pararrayos, que protege edificios guiando el rayo a tierra.",
      "Los términos «positivo» y «negativo» para la carga eléctrica.",
      "Inventos prácticos como las gafas bifocales y la estufa Franklin.",
    ],
    forYou: "Muestra que la curiosidad metódica y la constancia pueden suplir una educación formal corta: experimentar, anotar y mejorar.",
  },
  {
    id: "descartes",
    name: "René Descartes",
    dates: "1596–1650",
    field: "Filósofo y matemático",
    origin: "La Haye en Touraine (Francia)",
    bio: [
      "Se educó en el colegio jesuita de La Flèche y luego estudió derecho en Poitiers.",
      "Vivió buena parte de su vida en los Países Bajos, donde escribió sus obras principales.",
      "En 1637 publicó el «Discurso del método», con un apéndice, «La geometría», que une el álgebra con la geometría.",
      "Murió en Estocolmo, adonde había viajado para enseñar filosofía a la reina Cristina de Suecia.",
    ],
    contributions: [
      "La geometría analítica: describir curvas con ecuaciones usando coordenadas (el plano «cartesiano»).",
      "Un método para pensar: dudar, dividir los problemas en partes y avanzar de lo simple a lo complejo.",
      "La notación que aún usamos: x, y, z para incógnitas y exponentes como x².",
    ],
    forYou: "Cada vez que graficas una función en un plano x-y estás usando su idea. Su método de dividir problemas es la base de cómo se resuelve un ejercicio largo.",
  },
  {
    id: "curie",
    name: "Marie Curie",
    dates: "1867–1934",
    field: "Física y química",
    origin: "Varsovia (Polonia)",
    bio: [
      "Nació como Maria Skłodowska en una Polonia donde las mujeres no podían entrar a la universidad, así que estudió en la clandestina «Universidad Flotante».",
      "Se mudó a París, estudió en la Sorbona y allí trabajó junto a su esposo, Pierre Curie.",
      "Descubrieron el polonio y el radio en 1898 y ella acuñó el término «radiactividad».",
      "Fue la primera mujer en ganar un Premio Nobel (Física, 1903) y la primera persona en ganar dos (Química, 1911).",
      "En la Primera Guerra Mundial organizó unidades móviles de rayos X para atender a soldados heridos.",
    ],
    contributions: [
      "El descubrimiento de dos elementos químicos: polonio y radio.",
      "El estudio de la radiactividad como propiedad de los átomos.",
      "Las unidades móviles de radiografía, las «pequeñas Curie».",
    ],
    forYou: "Es un ejemplo de rigor experimental y perseverancia: midió con cuidado durante años antes de poder demostrar lo que intuía.",
  },
  {
    id: "newton",
    name: "Isaac Newton",
    dates: "1643–1727",
    field: "Físico y matemático",
    origin: "Woolsthorpe (Inglaterra)",
    bio: [
      "Estudió en Trinity College, Cambridge, donde más tarde fue catedrático lucasiano de matemáticas.",
      "Durante los años de la peste (1665–1666), estudiando en casa, desarrolló ideas clave sobre el cálculo, la luz y la gravedad.",
      "En 1687 publicó los «Principia», donde presentó sus tres leyes del movimiento y la ley de gravitación universal.",
      "Fue director de la Casa de la Moneda inglesa y presidente de la Royal Society.",
    ],
    contributions: [
      "Las tres leyes del movimiento (F = m·a) y la gravitación universal.",
      "El cálculo diferencial e integral, desarrollado de forma independiente a Leibniz.",
      "La descomposición de la luz blanca en colores y el telescopio reflector.",
    ],
    forYou: "Casi toda la estática, la dinámica y el cálculo que estudias en los primeros semestres parte de su trabajo.",
  },
  {
    id: "aristoteles",
    name: "Aristóteles",
    dates: "384–322 a. C.",
    field: "Filósofo y científico",
    origin: "Estagira (Grecia)",
    bio: [
      "A los diecisiete años entró en la Academia de Platón en Atenas, donde estudió unos veinte años.",
      "Fue tutor del joven Alejandro Magno.",
      "Fundó su propia escuela, el Liceo, donde investigaba y enseñaba caminando con sus alumnos.",
      "Escribió sobre lógica, física, biología, ética, política y retórica, e influyó en el pensamiento occidental durante siglos.",
    ],
    contributions: [
      "La lógica formal: el silogismo como forma de razonar correctamente.",
      "La observación y clasificación sistemática de seres vivos.",
      "La ética de las virtudes: el carácter se forma con la práctica.",
    ],
    forYou: "Su lógica está detrás de cómo se construye un argumento o un algoritmo, y su idea de aprender haciendo es la base de la práctica deliberada.",
  },
  {
    id: "vangogh",
    name: "Vincent van Gogh",
    dates: "1853–1890",
    field: "Pintor",
    origin: "Zundert (Países Bajos)",
    bio: [
      "Antes de dedicarse al arte trabajó como marchante de cuadros, profesor y predicador.",
      "Empezó a pintar a los veintisiete años y en apenas una década hizo unas 860 pinturas al óleo.",
      "Su hermano Theo lo apoyó toda la vida; sus cientos de cartas cuentan cómo pensaba y trabajaba.",
      "Vendió muy poco en vida; hoy obras como «La noche estrellada» (1889) están entre las más conocidas del mundo.",
    ],
    contributions: [
      "Un uso expresivo del color y de la pincelada que influyó en el arte moderno.",
      "Un registro escrito, en sus cartas, de su proceso de trabajo.",
      "Un ejemplo de práctica constante: dibujaba y pintaba casi a diario.",
    ],
    forYou: "Aprendió tarde y casi por su cuenta, a fuerza de ejercicios diarios: la mejora viene de muchas pequeñas cosas reunidas.",
  },
  {
    id: "feynman",
    name: "Richard Feynman",
    dates: "1918–1988",
    field: "Físico",
    origin: "Nueva York (EE. UU.)",
    bio: [
      "Estudió en el MIT y en Princeton, y participó en el Proyecto Manhattan durante la Segunda Guerra Mundial.",
      "Fue profesor en Caltech, donde sus clases dieron origen a «Lecciones de física de Feynman».",
      "Recibió el Premio Nobel de Física en 1965 por su trabajo en electrodinámica cuántica.",
      "En 1986, en la comisión que investigó el accidente del transbordador Challenger, mostró con un vaso de agua helada que el material de las juntas perdía elasticidad con el frío.",
    ],
    contributions: [
      "Los diagramas de Feynman, para representar interacciones entre partículas.",
      "La electrodinámica cuántica, una de las teorías más precisas de la física.",
      "Una forma de enseñar clara y entusiasta, explicando ideas difíciles con ejemplos cotidianos.",
    ],
    forYou: "Su técnica de entender algo explicándolo con palabras simples es uno de los mejores métodos de estudio que existen.",
  },
  {
    id: "einstein",
    name: "Albert Einstein",
    dates: "1879–1955",
    field: "Físico teórico",
    origin: "Ulm (Alemania)",
    bio: [
      "Estudió en el Politécnico de Zúrich y trabajó varios años en la oficina de patentes de Berna.",
      "En 1905 publicó cuatro artículos que cambiaron la física: el efecto fotoeléctrico, el movimiento browniano, la relatividad especial y E = mc².",
      "En 1915 completó la teoría de la relatividad general, que explica la gravedad como curvatura del espacio-tiempo.",
      "Recibió el Premio Nobel de Física de 1921 por el efecto fotoeléctrico y pasó sus últimos años en Princeton.",
    ],
    contributions: [
      "La relatividad especial y general.",
      "La explicación del efecto fotoeléctrico, base de las celdas solares.",
      "La equivalencia entre masa y energía, E = mc².",
    ],
    forYou: "El GPS de tu teléfono corrige su reloj con la relatividad, y los paneles solares funcionan gracias al efecto fotoeléctrico.",
  },
  {
    id: "galileo",
    name: "Galileo Galilei",
    dates: "1564–1642",
    field: "Astrónomo, físico e ingeniero",
    origin: "Pisa (Italia)",
    bio: [
      "Fue profesor de matemáticas en Pisa y en Padua.",
      "En 1609 perfeccionó el telescopio y, poco después, descubrió cuatro lunas de Júpiter, las fases de Venus y las montañas de la Luna.",
      "Estudió la caída de los cuerpos con planos inclinados y midió el movimiento con cuidado.",
      "Por defender que la Tierra gira alrededor del Sol fue juzgado en 1633 y pasó sus últimos años bajo arresto domiciliario, donde escribió «Dos nuevas ciencias».",
    ],
    contributions: [
      "El uso de experimentos y mediciones para comprobar ideas: el método científico moderno.",
      "Las leyes de la caída libre y del movimiento uniformemente acelerado.",
      "Los primeros estudios sobre la resistencia de materiales, en «Dos nuevas ciencias» (1638).",
    ],
    forYou: "La cinemática que estudias (posición, velocidad, aceleración) y la resistencia de materiales empiezan con él.",
  },
  {
    id: "arquimedes",
    name: "Arquímedes",
    dates: "c. 287–212 a. C.",
    field: "Matemático, físico e ingeniero",
    origin: "Siracusa (Sicilia)",
    bio: [
      "Vivió en Siracusa, una ciudad griega de Sicilia, y probablemente estudió en Alejandría.",
      "Calculó áreas y volúmenes con métodos que se adelantaron al cálculo integral.",
      "Según la tradición, gritó «¡Eureka!» al descubrir en el baño cómo medir el volumen de un objeto irregular.",
      "Diseñó máquinas para defender Siracusa durante el asedio romano y murió cuando la ciudad cayó.",
    ],
    contributions: [
      "El principio de Arquímedes (flotación) y la ley de la palanca.",
      "Una aproximación de π entre 3 10/71 y 3 1/7.",
      "El tornillo de Arquímedes, usado para elevar agua.",
    ],
    forYou: "Palancas, poleas, empuje y fluidos: buena parte de la mecánica que verás en física e hidráulica tiene su nombre.",
  },
  {
    id: "confucio",
    name: "Confucio",
    dates: "551–479 a. C.",
    field: "Filósofo y maestro",
    origin: "Estado de Lu (actual Qufu, China)",
    bio: [
      "Creció en una familia modesta y trabajó en cargos administrativos menores.",
      "Se dedicó a enseñar a discípulos de cualquier origen, algo poco común en su época.",
      "Sus enseñanzas fueron reunidas por sus discípulos en las «Analectas».",
      "Su pensamiento sobre el estudio, la ética y el buen gobierno marcó durante siglos la educación en China y Asia oriental.",
    ],
    contributions: [
      "Una ética basada en el estudio, el respeto y la mejora personal.",
      "La idea de que la educación debe estar abierta a todos.",
      "Las «Analectas», uno de los textos más influyentes de la historia.",
    ],
    forYou: "Insistía en combinar aprender y pensar: leer teoría sin practicar ni reflexionar no basta, y practicar sin teoría es arriesgado.",
  },
  {
    id: "davinci",
    name: "Leonardo da Vinci",
    dates: "1452–1519",
    field: "Artista, ingeniero e inventor",
    origin: "Vinci (Italia)",
    bio: [
      "Se formó en Florencia en el taller del artista Andrea del Verrocchio.",
      "Trabajó para el duque de Milán como pintor e ingeniero, y allí pintó «La última cena».",
      "Llenó miles de páginas de cuadernos con dibujos de anatomía, máquinas, agua y vuelo, escritos en espejo.",
      "Pintó la «Mona Lisa» y pasó sus últimos años en Francia, invitado por el rey Francisco I.",
    ],
    contributions: [
      "Dibujos anatómicos de enorme precisión basados en disecciones.",
      "Diseños de máquinas: puentes, engranajes, máquinas voladoras.",
      "La costumbre de pensar dibujando: el boceto como herramienta de ingeniería.",
    ],
    forYou: "Sus cuadernos son el antecedente del dibujo técnico: observar, medir y dibujar para entender cómo funciona algo.",
  },
  {
    id: "euclides",
    name: "Euclides",
    dates: "c. 300 a. C.",
    field: "Matemático",
    origin: "Probablemente Alejandría (Egipto)",
    bio: [
      "Enseñó matemáticas en Alejandría en la época de Ptolomeo I.",
      "Se sabe muy poco de su vida; casi todo lo que conocemos viene de autores posteriores.",
      "Escribió los «Elementos», trece libros que reúnen la geometría y la teoría de números de su tiempo.",
      "Los «Elementos» se usaron como libro de texto durante más de dos mil años.",
    ],
    contributions: [
      "El método axiomático: partir de definiciones y postulados y demostrar todo lo demás.",
      "La geometría plana que aún se enseña (triángulos, círculos, paralelas).",
      "Resultados como el algoritmo de Euclides para el máximo común divisor.",
    ],
    forYou: "Las construcciones con regla y compás del dibujo técnico vienen directamente de sus «Elementos».",
  },
  {
    id: "lovelace",
    name: "Ada Lovelace",
    dates: "1815–1852",
    field: "Matemática",
    origin: "Londres (Inglaterra)",
    bio: [
      "Era hija del poeta Lord Byron; su madre se aseguró de que recibiera una sólida formación en matemáticas.",
      "Conoció al inventor Charles Babbage y se interesó por su máquina analítica, una calculadora programable que nunca llegó a construirse.",
      "En 1843 tradujo un artículo sobre esa máquina y le añadió notas propias más largas que el original.",
      "En la «Nota G» describió paso a paso cómo la máquina calcularía los números de Bernoulli.",
    ],
    contributions: [
      "Lo que se considera el primer programa publicado para una computadora.",
      "La idea de que una máquina podría manipular símbolos, no solo números (por ejemplo, música).",
      "El lenguaje de programación Ada lleva su nombre en su honor.",
    ],
    forYou: "Cada vez que escribes un algoritmo con bucles y pasos ordenados, haces lo que ella imaginó antes de que existieran los computadores.",
  },
  {
    id: "edison",
    name: "Thomas Edison",
    dates: "1847–1931",
    field: "Inventor y empresario",
    origin: "Milan, Ohio (EE. UU.)",
    bio: [
      "Tuvo poca escolarización formal y trabajó desde joven como telegrafista.",
      "En Menlo Park creó uno de los primeros laboratorios de investigación industrial, con equipos trabajando en muchos inventos a la vez.",
      "En 1877 inventó el fonógrafo y en 1879 desarrolló una bombilla incandescente práctica y duradera.",
      "En 1882 inauguró en Nueva York la central de Pearl Street, uno de los primeros sistemas de distribución eléctrica.",
    ],
    contributions: [
      "El fonógrafo, el primer aparato que grababa y reproducía sonido.",
      "La bombilla incandescente práctica y su sistema de distribución eléctrica.",
      "Más de mil patentes y el modelo de laboratorio de investigación en equipo.",
    ],
    forYou: "Enseña el valor de probar, medir y descartar: cada intento fallido da información útil.",
  },
  {
    id: "tesla",
    name: "Nikola Tesla",
    dates: "1856–1943",
    field: "Ingeniero eléctrico e inventor",
    origin: "Smiljan (actual Croacia)",
    bio: [
      "Estudió ingeniería en Graz y emigró a Estados Unidos en 1884, donde trabajó brevemente para Edison.",
      "Desarrolló el motor de inducción y el sistema polifásico de corriente alterna, cuyas patentes licenció a Westinghouse.",
      "La corriente alterna se impuso y en 1895 se usó en la central hidroeléctrica de las cataratas del Niágara.",
      "Murió en Nueva York con pocos recursos; la unidad de densidad de flujo magnético del Sistema Internacional, el tesla, lleva su nombre.",
    ],
    contributions: [
      "El motor de inducción de corriente alterna.",
      "El sistema polifásico que hoy distribuye la electricidad.",
      "La bobina de Tesla, para producir altos voltajes a alta frecuencia.",
    ],
    forYou: "La electricidad que llega a tu casa es corriente alterna, y los motores de casi todas las máquinas usan su idea.",
  },
  {
    id: "epicteto",
    name: "Epicteto",
    dates: "c. 50–135",
    field: "Filósofo estoico",
    origin: "Hierápolis (actual Turquía)",
    bio: [
      "Nació esclavo y vivió en Roma, donde pudo estudiar filosofía estoica.",
      "Ya liberado, enseñó filosofía en Roma hasta que el emperador Domiciano expulsó a los filósofos.",
      "Fundó una escuela en Nicópolis, en Grecia, donde enseñó el resto de su vida.",
      "No escribió nada: su alumno Arriano recogió sus enseñanzas en las «Disertaciones» y el «Enquiridión».",
    ],
    contributions: [
      "La distinción entre lo que depende de nosotros y lo que no.",
      "Una filosofía práctica para manejar la frustración y el miedo.",
      "El «Enquiridión», un manual breve de vida estoica.",
    ],
    forYou: "Antes de un examen no controlas las preguntas, pero sí cómo te preparas: concentrarte en eso reduce la ansiedad.",
  },
  {
    id: "nietzsche",
    name: "Friedrich Nietzsche",
    dates: "1844–1900",
    field: "Filósofo y filólogo",
    origin: "Röcken (Alemania)",
    bio: [
      "Estudió filología clásica y con solo 24 años fue nombrado profesor en la Universidad de Basilea.",
      "Problemas de salud lo obligaron a dejar la docencia en 1879; desde entonces escribió viajando por Suiza e Italia.",
      "Escribió obras como «Así habló Zaratustra», «Más allá del bien y del mal» y «El ocaso de los ídolos».",
      "En 1889 sufrió un colapso mental del que no se recuperó.",
    ],
    contributions: [
      "Una crítica profunda de los valores morales de su época.",
      "Un estilo filosófico en aforismos: frases breves y potentes.",
      "Una gran influencia en la filosofía, la literatura y la psicología del siglo XX.",
    ],
    forYou: "Tener un propósito claro (el porqué) ayuda a sostener el esfuerzo en las semanas difíciles del semestre.",
  },
  {
    id: "rousseau",
    name: "Jean-Jacques Rousseau",
    dates: "1712–1778",
    field: "Filósofo y escritor",
    origin: "Ginebra (Suiza)",
    bio: [
      "Perdió a su madre al nacer y se educó en gran parte por su cuenta, leyendo.",
      "Se hizo conocido en París con su «Discurso sobre las ciencias y las artes» (1750).",
      "En 1762 publicó «El contrato social», sobre la legitimidad política, y «Emilio», sobre la educación.",
      "También fue compositor y escribió una autobiografía, las «Confesiones».",
    ],
    contributions: [
      "Ideas sobre la soberanía popular que influyeron en la Revolución francesa.",
      "Una pedagogía centrada en el alumno y en aprender por la experiencia.",
      "Las «Confesiones», una de las primeras autobiografías modernas.",
    ],
    forYou: "En «Emilio» defendía aprender haciendo y observando, la misma idea detrás de laboratorios y ejercicios prácticos.",
  },
  {
    id: "monet",
    name: "Claude Monet",
    dates: "1840–1926",
    field: "Pintor",
    origin: "París (Francia)",
    bio: [
      "Creció en Le Havre, en la costa de Normandía, donde empezó haciendo caricaturas.",
      "Pintaba al aire libre para capturar cómo cambian la luz y el color a lo largo del día.",
      "Su cuadro «Impresión, sol naciente» (1872) dio nombre al movimiento impresionista.",
      "En Giverny diseñó un jardín con un estanque de nenúfares que pintó durante sus últimas décadas.",
    ],
    contributions: [
      "Fundador del impresionismo.",
      "Las series: el mismo motivo pintado a distintas horas (almiares, la catedral de Ruan).",
      "Los grandes paneles de nenúfares, precursores del arte abstracto.",
    ],
    forYou: "Sus series son un experimento controlado: mismo objeto, una sola variable (la luz). Así se diseña un buen ensayo.",
  },
];

export function getAutor(id: string): Autor | undefined {
  return AUTORES.find((a) => a.id === id);
}
