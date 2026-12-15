export interface Quote {
  text: string;
  author: string;
  /** Descriptor corto bajo el nombre. */
  role: string;
  /** Archivo en /public/autores (retratos de dominio público, Wikimedia Commons). */
  portrait: string;
}

export const QUOTES: Quote[] = [
  { text: "Una inversión en conocimiento paga el mejor interés.", author: "Benjamin Franklin", role: "Inventor y estadista · 1706–1790", portrait: "franklin" },
  { text: "Divide cada una de las dificultades en tantas partes como sea posible para resolverlas mejor.", author: "René Descartes", role: "Filósofo y matemático · 1596–1650", portrait: "descartes" },
  { text: "Nada en la vida debe ser temido, solamente comprendido.", author: "Marie Curie", role: "Física y química · 1867–1934", portrait: "curie" },
  { text: "Si he visto más lejos es porque estoy sobre hombros de gigantes.", author: "Isaac Newton", role: "Físico y matemático · 1643–1727", portrait: "newton" },
  { text: "Lo que tenemos que aprender a hacer, lo aprendemos haciéndolo.", author: "Aristóteles", role: "Filósofo · 384–322 a. C.", portrait: "aristoteles" },
  { text: "Las grandes cosas no se hacen por impulso, sino por una serie de pequeñas cosas reunidas.", author: "Vincent van Gogh", role: "Pintor · 1853–1890", portrait: "vangogh" },
  { text: "Lo que no puedo crear, no lo entiendo.", author: "Richard Feynman", role: "Físico · 1918–1988", portrait: "feynman" },
  { text: "No es que sea muy inteligente, es que me quedo más tiempo con los problemas.", author: "Albert Einstein", role: "Físico teórico · 1879–1955", portrait: "einstein" },
  { text: "La naturaleza está escrita en lenguaje matemático.", author: "Galileo Galilei", role: "Astrónomo y físico · 1564–1642", portrait: "galileo" },
  { text: "Dadme un punto de apoyo y moveré el mundo.", author: "Arquímedes", role: "Matemático e ingeniero · c. 287–212 a. C.", portrait: "arquimedes" },
  { text: "No importa lo lento que vayas, siempre y cuando no te detengas.", author: "Confucio", role: "Filósofo · 551–479 a. C.", portrait: "confucio" },
  { text: "El aprendizaje nunca agota la mente.", author: "Leonardo da Vinci", role: "Artista e inventor · 1452–1519", portrait: "davinci" },
  { text: "No hay camino real hacia la geometría.", author: "Euclides", role: "Matemático · c. 300 a. C.", portrait: "euclides" },
  { text: "La máquina analítica teje patrones algebraicos, igual que el telar de Jacquard teje flores y hojas.", author: "Ada Lovelace", role: "Matemática · 1815–1852", portrait: "lovelace" },
  { text: "No he fracasado. He encontrado diez mil formas que no funcionan.", author: "Thomas Edison", role: "Inventor · 1847–1931", portrait: "edison" },
  { text: "El presente es de ellos; el futuro, por el que tanto he trabajado, es mío.", author: "Nikola Tesla", role: "Ingeniero e inventor · 1856–1943", portrait: "tesla" },
  { text: "No nos perturban las cosas, sino las opiniones que tenemos de ellas.", author: "Epicteto", role: "Filósofo estoico · c. 50–135", portrait: "epicteto" },
  { text: "El que tiene un porqué para vivir puede soportar casi cualquier cómo.", author: "Friedrich Nietzsche", role: "Filósofo · 1844–1900", portrait: "nietzsche" },
  { text: "La paciencia es amarga, pero su fruto es dulce.", author: "Jean-Jacques Rousseau", role: "Filósofo · 1712–1778", portrait: "rousseau" },
  { text: "Tal vez debo a las flores haberme convertido en pintor.", author: "Claude Monet", role: "Pintor · 1840–1926", portrait: "monet" },
  { text: "No cuentes los días, haz que los días cuenten.", author: "Muhammad Ali", role: "Boxeador · 1942–2016", portrait: "ali" },
  { text: "Bien hecho es mejor que bien dicho.", author: "Benjamin Franklin", role: "Inventor y estadista · 1706–1790", portrait: "franklin" },
  { text: "Uno nunca nota lo que ha sido hecho; solo ve lo que queda por hacer.", author: "Marie Curie", role: "Física y química · 1867–1934", portrait: "curie" },
  { text: "La imaginación es más importante que el conocimiento.", author: "Albert Einstein", role: "Físico teórico · 1879–1955", portrait: "einstein" },
];

export function quoteOfTheDay(date = new Date()): Quote {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  return QUOTES[(day + date.getFullYear()) % QUOTES.length];
}
