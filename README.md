# Lumen (proyecto-estudio)

App web responsive (mobile-first) para estudiantes de ingeniería. Estética «Soft Academic / Pastel Study»: fondo crema #F8F4EF, tarjetas #FFFCFA, acentos salvia, azul suave, terracota y lavanda. Tipografías Lora (títulos y citas), Inter (lectura) y Caveat (post-its).
Next.js 15 (App Router) · Tailwind CSS · Framer Motion · Zustand (estado persistido en localStorage) · datos mock.

## Ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Estructura

```
src/
  app/
    (onboarding)/            sin barra de navegación
      page.tsx               Bienvenida
      registro/              Registro (email o Google simulado)
      cuestionario/          Test VARK + Gardner (10 preguntas) y resultado
      materias/seleccion/    Selección de materias
    (app)/                   con AppShell (protege rutas + navegación)
      inicio/                Dashboard: cita del día, avance por materia, calendario, próximos exámenes, accesos rápidos
      cuaderno/              Post-its, notas de examen y diario de estudio (por materia o por fecha)
      materias/              Mis materias con progreso
      materias/[id]/         Vista de materia: temas + Repaso Flash opcional
      materias/[id]/[topicId]/  Tema: teoría, explicación profunda, visual/dibujo, videos, ejercicios
      materias/[id]/flash/   Repasos Flash con repetición espaciada
      estudio/               Pomodoro (25/5, 50/10, 15/3 o personalizado)
      examenes/              Exámenes + plan de estudio generado
      perfil/                Perfil de aprendizaje, progreso, preferencias
  components/                UI reutilizable, visualizaciones, dibujo paso a paso, flash, pomodoro
  lib/
    data/                    Mock: materias/temas, cuestionario, citas, banco Flash, dibujos técnicos, datos de ejemplo (seed.ts)
    store.ts                 Estado global persistido
    flash.ts                 Motor de repetición espaciada (Leitner)
    plan.ts                  Generador del plan de estudio
    progress.ts, dates.ts    Progreso por tema/materia y racha
```

## Novedades: entender más fácil y tema «Enfoque»

- **Modo fácil** en los 39 temas: la idea en una frase, una analogía, 3 ideas clave, glosario, pasos, el error típico y una pregunta de control (`src/lib/data/simple.ts`).
- **Biblioteca › Antes de empezar**: 6 guías (lenguaje matemático, álgebra, unidades SI, trigonometría, cómo leer gráficas, cómo estudiar ingeniería), cada una con test de repaso y la opción de repetir solo las falladas (`src/lib/data/guias/`).
- **Gráficos más claros**: cada variable tiene su color en el deslizador, la fórmula y el dibujo; marcadores «¿Qué estoy viendo?», 2 retos por laboratorio y la línea «Lo importante». Las lecciones tienen leyenda de colores y la opción «Más despacio».
- **Tema «Enfoque»**: sin blanco ni negro puro, ambiente **Cálido** o **Frío** (Ajustes › Apariencia), 5 paletas sobrias (Verde bosque, Ocre, Índigo, Azul marino y Vino) que tiñen el fondo, y modo oscuro.

## Notas del MVP

- Autenticación simulada: los datos viven en el navegador. Para producción: Auth.js (Google) + base de datos.
- Los videos abren una búsqueda en YouTube con el tema (no hay URLs reales todavía).
- El orden de secciones de cada tema se adapta al estilo VARK dominante.
- Al elegir materias por primera vez se cargan datos de ejemplo (progreso, 2 exámenes, post-its, notas y diario) para explorar el dashboard. «Reiniciar demo» en Perfil los borra.
- Citas diarias con retrato del autor: imágenes de dominio público de Wikimedia Commons en `public/autores/` (fuentes en `public/autores/CREDITOS.md`).
- Modo enfoque: oculta navegación, cita y estadísticas (botón en Estudiar y en cada tema; Esc para salir).
- Micro-interacciones: confeti pastel y un sonido suave al terminar un Repaso Flash, completar un tema o un bloque Pomodoro.
- Pomodoro con planta que crece durante el bloque de enfoque y «Tu jardín de hoy» con una planta por bloque completado.
- Temas: modo claro, oscuro (gris carbón suave) o automático, y 5 paletas de acento (verde, amarillo, morado, azul, rosa). Todos los colores son variables CSS (`src/app/globals.css`); el tema se aplica antes del primer pintado.
- Perfil: foto propia (se recorta a 256×256 y se guarda en el navegador) o personajes originales en SVG (zorro, búho, lechuza, gato, perro, pez).
- Ajustes (`/ajustes`): apariencia, estilo de estudio editable (VARK principal y secundario, fortalezas de Gardner), recordatorios de exámenes, sonido y cuenta.
- Recordatorios: aviso en el inicio y al abrir la app según los días elegidos (14, 7, 3, 2, 1 o el mismo día); notificación del sistema opcional. Solo funcionan con la app abierta (no hay servidor de push).
- Ambiente sonoro (`src/lib/ambient.ts`): música suave, lluvia y ruido blanco generados con Web Audio, sin archivos de audio.
- Catálogo de contenido: `docs/contenido-lumen.html`. Para regenerarlo:
  `npx tsx scripts/export-content.ts /tmp/contenido.json && python3 scripts/build_content_page.py /tmp/contenido.json docs/contenido-lumen.html`
- Lecciones animadas (`src/lib/data/lessons/`): los 32 temas tienen una lección tipo «video» que avanza al tocarla (95 escenas): palabras clave, gráfico con sus partes señaladas, fórmula con cada término explicado, subtítulos y narración con la voz en español del dispositivo (Web Speech API).
- Ejemplo práctico resuelto paso a paso en cada tema.
- Biblioteca (`/biblioteca`): PDF propios por materia y tema, guardados en IndexedDB y mostrados con pdf.js (funciona también en teléfonos); libros abiertos recomendados (OpenStax, documentación de Python) enlazados como búsqueda.
- Laboratorio por tema (`src/lib/labs/`): después de la lección, controles deslizantes para cambiar los valores de la fórmula y ver en tiempo real el gráfico, la fórmula con los números sustituidos y los resultados. Física con objetos reales animados (auto con velocímetro, auto acelerando con «fotos» cada segundo, carrito de supermercado, manzana cayendo con barras de energía).
- Mesa de dibujo (`/materias/dibujo/mesa`): herramientas de dibujo técnico con ejercicios guiados y repetición paso a paso.
- Taller de componentes (`/materias/circuitos/taller`): componentes reales, cómo leerlos y su símbolo esquemático; circuitos en vista protoboard y esquemática.
- 7 temas nuevos (39 en total): vectores en 3D, termodinámica, ácidos/bases y pH, arreglos, cortes y secciones, comparativos en inglés técnico, capacitores y circuito RC; cada uno con teoría, lección animada, ejemplo, laboratorio, ejercicios y Repaso Flash.
- Mesa de dibujo: hoja arriba (visible sin desplazarse en el teléfono), instrucciones plegables, aspecto de lámina real (papel, marco, cajetín, grosores ISO) y vista «Pieza real» de cada ejercicio.
- Taller: «Arma tu circuito» arrastrando componentes a la protoboard, simulación (análisis nodal) y diagnóstico de por qué funciona, no enciende o se quema; vista esquemática automática.
