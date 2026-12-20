export interface Quote {
  text: string;
  author: string;
  /** Descriptor corto bajo el nombre. */
  role: string;
  /** Archivo en /public/autores (retratos de dominio público, Wikimedia Commons) y clave en AUTORES. */
  portrait: string;
  /** De dónde sale la cita (obra, carta o testimonio). */
  source: string;
}

type Base = Omit<Quote, "text" | "source">;
const P: Record<string, Base> = {
  franklin: { author: "Benjamin Franklin", role: "Inventor y estadista · 1706–1790", portrait: "franklin" },
  descartes: { author: "René Descartes", role: "Filósofo y matemático · 1596–1650", portrait: "descartes" },
  curie: { author: "Marie Curie", role: "Física y química · 1867–1934", portrait: "curie" },
  newton: { author: "Isaac Newton", role: "Físico y matemático · 1643–1727", portrait: "newton" },
  aristoteles: { author: "Aristóteles", role: "Filósofo · 384–322 a. C.", portrait: "aristoteles" },
  vangogh: { author: "Vincent van Gogh", role: "Pintor · 1853–1890", portrait: "vangogh" },
  feynman: { author: "Richard Feynman", role: "Físico · 1918–1988", portrait: "feynman" },
  einstein: { author: "Albert Einstein", role: "Físico teórico · 1879–1955", portrait: "einstein" },
  galileo: { author: "Galileo Galilei", role: "Astrónomo y físico · 1564–1642", portrait: "galileo" },
  arquimedes: { author: "Arquímedes", role: "Matemático e ingeniero · c. 287–212 a. C.", portrait: "arquimedes" },
  confucio: { author: "Confucio", role: "Filósofo y maestro · 551–479 a. C.", portrait: "confucio" },
  davinci: { author: "Leonardo da Vinci", role: "Artista e inventor · 1452–1519", portrait: "davinci" },
  euclides: { author: "Euclides", role: "Matemático · c. 300 a. C.", portrait: "euclides" },
  lovelace: { author: "Ada Lovelace", role: "Matemática · 1815–1852", portrait: "lovelace" },
  edison: { author: "Thomas Edison", role: "Inventor · 1847–1931", portrait: "edison" },
  tesla: { author: "Nikola Tesla", role: "Ingeniero e inventor · 1856–1943", portrait: "tesla" },
  epicteto: { author: "Epicteto", role: "Filósofo estoico · c. 50–135", portrait: "epicteto" },
  nietzsche: { author: "Friedrich Nietzsche", role: "Filósofo · 1844–1900", portrait: "nietzsche" },
  rousseau: { author: "Jean-Jacques Rousseau", role: "Filósofo · 1712–1778", portrait: "rousseau" },
  monet: { author: "Claude Monet", role: "Pintor · 1840–1926", portrait: "monet" },
  // Venezuela
  rodriguez: { author: "Simón Rodríguez", role: "Maestro y pensador venezolano · 1769–1854", portrait: "rodriguez" },
  bello: { author: "Andrés Bello", role: "Humanista y educador venezolano · 1781–1865", portrait: "bello" },
  bolivar: { author: "Simón Bolívar", role: "Libertador venezolano · 1783–1830", portrait: "bolivar" },
  gallegos: { author: "Rómulo Gallegos", role: "Novelista y maestro venezolano · 1884–1969", portrait: "gallegos" },
  uslar: { author: "Arturo Uslar Pietri", role: "Escritor venezolano · 1906–2001", portrait: "uslar" },
};

const q = (key: keyof typeof P, text: string, source: string): Quote => ({ ...P[key], text, source });

/**
 * 49 citas de 25 personas (5 de ellas venezolanas). Solo citas documentadas (obra, carta o testimonio conocido),
 * traducidas al español; se evitan las frases populares de origen dudoso.
 */
export const QUOTES: Quote[] = [
  q("franklin", "Bien hecho es mejor que bien dicho.", "Almanaque del pobre Richard, 1737"),
  q("descartes", "Divide cada una de las dificultades en tantas partes como sea posible para resolverlas mejor.", "Discurso del método, 1637 (segunda regla)"),
  q("curie", "Uno nunca nota lo que ha sido hecho; solo ve lo que queda por hacer.", "Carta a su hermano Józef, 1894"),
  q("newton", "Si he visto más lejos es porque estoy sobre hombros de gigantes.", "Carta a Robert Hooke, 1675"),
  q("aristoteles", "Lo que tenemos que aprender a hacer, lo aprendemos haciéndolo.", "Ética a Nicómaco, libro II"),
  q("vangogh", "Las grandes cosas no se hacen por impulso, sino por una serie de pequeñas cosas reunidas.", "Carta a su hermano Theo, 1882"),
  q("feynman", "Lo que no puedo crear, no lo entiendo.", "Escrito en su pizarra, Caltech, 1988"),
  q("einstein", "Lo importante es no dejar de hacerse preguntas.", "Entrevista en la revista LIFE, 1955"),
  q("galileo", "La filosofía está escrita en ese grandísimo libro que está siempre abierto ante nuestros ojos, el universo, y está escrito en lenguaje matemático.", "El ensayador, 1623"),
  q("arquimedes", "Dadme un punto de apoyo y moveré el mundo.", "Según Papo de Alejandría, Colección matemática"),
  q("confucio", "Aprender sin pensar es inútil; pensar sin aprender es peligroso.", "Analectas, 2.15"),
  q("davinci", "La sabiduría es hija de la experiencia.", "Cuadernos (Códice Forster III)"),
  q("euclides", "No hay camino real hacia la geometría.", "Según Proclo, Comentario a los Elementos"),
  q("lovelace", "La máquina analítica teje patrones algebraicos, igual que el telar de Jacquard teje flores y hojas.", "Notas a la traducción de Menabrea, 1843"),
  q("edison", "El genio es uno por ciento inspiración y noventa y nueve por ciento transpiración.", "Declaración recogida en Harper's Monthly, 1932"),
  q("tesla", "El desarrollo del ser humano depende fundamentalmente de la invención.", "Mis inventos, 1919"),
  q("epicteto", "No nos perturban las cosas, sino las opiniones que tenemos de ellas.", "Enquiridión, 5"),
  q("nietzsche", "El que tiene un porqué para vivir puede soportar casi cualquier cómo.", "El ocaso de los ídolos, 1888"),
  q("rousseau", "Vivir no es respirar, es obrar.", "Emilio, o De la educación, 1762"),
  q("monet", "Tal vez debo a las flores haberme convertido en pintor.", "Declaración recogida en vida del pintor"),

  q("franklin", "El tiempo perdido nunca se vuelve a encontrar.", "Almanaque del pobre Richard, 1748"),
  q("franklin", "La pereza viaja tan despacio que la pobreza pronto la alcanza.", "El camino hacia la riqueza, 1758"),
  q("descartes", "No basta con tener un buen ingenio; lo principal es aplicarlo bien.", "Discurso del método, 1637"),
  q("descartes", "Pienso, luego existo.", "Discurso del método, 1637"),
  q("curie", "Tenemos que tener perseverancia y, sobre todo, confianza en nosotros mismos.", "Citado por su hija Ève Curie en «La señora Curie», 1937"),
  q("newton", "No invento hipótesis.", "Principia, Escolio general, 1713"),
  q("aristoteles", "Todos los seres humanos desean por naturaleza saber.", "Metafísica, libro I"),
  q("aristoteles", "Una golondrina no hace verano, ni tampoco un solo día.", "Ética a Nicómaco, libro I"),
  q("vangogh", "¿Qué sería de la vida si no tuviéramos el valor de intentar algo?", "Carta a su hermano Theo, 1881"),
  q("feynman", "El primer principio es que no debes engañarte a ti mismo, y tú eres la persona más fácil de engañar.", "Discurso «Ciencia de culto cargo», Caltech, 1974"),
  q("feynman", "Aprendí muy pronto la diferencia entre saber el nombre de algo y saber algo.", "¿Qué te importa lo que piensen los demás?, 1988"),
  q("einstein", "La imaginación es más importante que el conocimiento.", "Entrevista en The Saturday Evening Post, 1929"),
  q("einstein", "La vida es como andar en bicicleta: para mantener el equilibrio hay que seguir moviéndose.", "Carta a su hijo Eduard, 1930"),
  q("einstein", "Nunca pienso en el futuro: llega muy pronto.", "Entrevista de 1930"),
  q("arquimedes", "¡Eureka! (¡Lo encontré!)", "Según Vitruvio, De architectura, libro IX"),
  q("confucio", "Saber que se sabe lo que se sabe y que no se sabe lo que no se sabe: eso es el verdadero conocimiento.", "Analectas, 2.17"),
  q("confucio", "¿No es un placer aprender algo y practicarlo a su debido tiempo?", "Analectas, 1.1"),
  q("davinci", "Así como el hierro se oxida si no se usa, la inactividad destruye el intelecto.", "Cuadernos (Códice Atlántico)"),
  q("lovelace", "La máquina analítica no pretende crear nada por sí misma: puede hacer todo lo que sepamos ordenarle que haga.", "Nota G, 1843"),
  q("edison", "¡He obtenido muchos resultados! Ya sé varios miles de cosas que no funcionan.", "Recordado por su colaborador Walter S. Mallory"),
  q("tesla", "Cuando tengo una idea, empiezo enseguida a construirla en mi imaginación.", "Mis inventos, 1919"),
  q("epicteto", "Ninguna gran cosa se produce de repente, como tampoco un racimo de uvas o un higo.", "Disertaciones, I.15 (recogidas por Arriano)"),
  q("nietzsche", "Lo que no me mata me hace más fuerte.", "El ocaso de los ídolos, 1888"),
  q("rodriguez", "O inventamos o erramos.", "Sociedades americanas en 1828 (edición de 1842)"),
  q("rodriguez", "Enseñen, y tendrán quien sepa.", "Sociedades americanas en 1828 (edición de 1842)"),
  q("bello", "Todas las verdades se tocan.", "Discurso de instalación de la Universidad de Chile, 1843"),
  q("bolivar", "Moral y luces son los polos de una república; moral y luces son nuestras primeras necesidades.", "Discurso de Angostura, 1819"),
  q("gallegos", "¡Llanura venezolana! Propicia para el esfuerzo, como lo fue para la hazaña.", "Doña Bárbara, 1929"),
  q("uslar", "Urge crear sólidamente en Venezuela una economía reproductiva y progresiva.", "Editorial «Sembrar el petróleo», diario Ahora, 1936"),
];

export function quoteOfTheDay(date = new Date()): Quote {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  return QUOTES[(day + date.getFullYear()) % QUOTES.length];
}

export function quotesBy(key: string): Quote[] {
  return QUOTES.filter((x) => x.portrait === key);
}
