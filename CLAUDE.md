# Lumen · guía para continuar el proyecto

App de estudio para estudiantes de ingeniería, pensada primero para móvil. Todo el texto de la app y las respuestas al usuario van **en español**.

## Dónde vive el código

- Repositorio: https://github.com/musicaon87-eng/lumen-estudio (rama `main`). Es público.
- Para seguir desde otra cuenta: conectar GitHub en Claude Code, abrir este repositorio y empezar diciendo qué se quiere cambiar. Esta guía se carga sola.

## Cómo trabajar con el usuario

- Responder siempre en español, claro y sin tecnicismos innecesarios.
- Ninguna animación de entrada debe durar más de 5 segundos.
- Hacer commits locales al terminar cada ronda de cambios; no hacer push ni abrir PR salvo que lo pida.
- Mostrar capturas o explicar qué cambió en cada página. Si algo no se pudo probar, decirlo.

## Tecnología

- Next.js 15 (App Router) + TypeScript + Tailwind + Framer Motion + Zustand (persistido en `localStorage` con la clave `lumen`).
- Tema por variables CSS en canales RGB (`rgb(var(--accent))`, `--ink`, `--surface`, `--parchment`, `--terra`…).
- Comandos:
  - `npm install`
  - `npx next dev -p 3111` (desarrollo)
  - `npx tsc --noEmit -p .` (revisar tipos)

## Identidad visual: «Cumbre · Mirador»

- Escena ilustrada: montañas, lago, río, un árbol con faroles y Remi.
- Cuatro versiones que elige la persona (`scene` en el store): `amanecer`, `mediodia`, `atardecer`, `noche`. Además hay lluvia opcional (`rain`).
- La paleta de toda la app sigue la escena: `html[data-scene=…]` en `src/app/globals.css`. La noche activa la clase `dark`.
- El árbol crece con los pomodoros: etapa 0 (<1), etapa 1 (<40), etapa 2 (40 o más).
- Imágenes de la escena en `public/escena/{escena}-{etapa}[-copa|-pasto|-nubes].webp`. Las cajas de cada capa están en `src/lib/sceneLayers.json` (lienzo de 860×430).
- Árbol suelto para Exámenes:
  - archivos `public/escena/arbol-{escena}-copa.webp` y `-tronco.webp`;
  - lienzo de 624×432, con el árbol centrado en x=312;
  - la copa se mueve alrededor del punto (312, 250).
- Interruptor «Animaciones» en Ajustes (`animations` en el store). La clase `html.no-anim` apaga las animaciones. No se depende del «reducir movimiento» del sistema.

## Dónde está cada cosa

**Portada** (`src/app/(onboarding)/page.tsx`, componente `src/components/scene/RemiWelcome.tsx`): franja de lado a lado (viewBox 1000×400) con el paisaje de la app (etapa 0) de fondo y el mismo cielo `SceneSky` de las demás páginas debajo, «Lumen» grande a la izquierda, detalles (libro y lápiz, hongos, flores, pájaros o luciérnagas, semillas), el árbol de Exámenes visto de cerca (tronco a la derecha y las hojas de abajo de la copa) y Remi dormido al pie mirando a la derecha en tres cuartos (espejado y un poco angosto; `public/remi/remi-acostado.svg`, ojos cerrados) con zetas y una mariposa que da vueltas. Sigue la escena elegida. El columpio pintado se borró también de `arbol-*-tronco/copa.webp`. Detalles en `src/components/scene/WelcomeDetails.tsx`: corteza sobre el tronco (máscara con la imagen del tronco + vetas, nudos, musgo y grano), hojitas que aletean y copa con más vaivén (`.rw-crown`), farol encendido encima del que se veía negro, pila de libros, planos y herramientas, pinos medianos (más atrás, sobre la orilla), 2 mariposas pequeñas y 2 abejas que también van hacia la izquierda. El logo usa Cormorant Garamond en cursiva (`--font-elegant`, cargada en `layout.tsx`). El tres cuartos de Remi se hizo corriendo y angostando la cara, la panza, el casco y achicando la oreja lejana dentro del SVG.

**Remi con expresiones** (`src/components/remi/RemiCharacter.tsx`): pega en línea el dibujo original (`public/remi/remi-personaje.svg`, se descarga en tiempo de ejecución) y cambia su cara con clases: estados del paquete (`idle`, `wink`, `focus`, `party`) y propios en globals.css (`happy`, `wave`, `talk`, `point`, `surprised`); poses con Framer Motion (`bounce`, `sway`, `lean`, `hop`, `spin`, `tilt`). `RemiBubble` es su burbuja de texto.

**Recorrido de bienvenida** (`src/components/remi/RemiTour.tsx`, montado en `AppShell`; empieza solo en Inicio y la primera vez, `tourDone` en el store): 18 pasos. Remi se presenta, explica Inicio (mirador, árbol), entra al sendero de Materias y al primer tema de la primera materia, y señala cada parte (`#leccion`, `#formulario`, `#teoria`, `#lab`, `#ejemplo`, `#personal`, `#ejercicios`), luego vuelve a Inicio (Cuaderno, Estudiar, Exámenes, Biblioteca, perfil). Mientras habla el texto aparece letra por letra, mueve la boca y señala con la pata (`point-up` / `point-down`, y se da vuelta si lo señalado queda a la izquierda); al terminar pone la cara del paso. Si una sección es muy alta, Remi va abajo. Al final recomienda el «Manual de Lumen» (`src/lib/data/guias/manual.ts`). Se repite desde Ajustes («Recorrido con Remi»). `RemiCharacter` pega el SVG con un objeto memorizado y reaplica la clase en cada render (si no, React lo reescribe y se pierde la pose).

**Registro y cuestionario:** usan `SceneSky` de fondo; Remi saluda al lado del título del registro y, en el cuestionario, explica arriba a la derecha para qué son las preguntas.

**Inicio** (`src/app/(app)/inicio/page.tsx`)
- `SceneHero`: la escena con la cita del día.
- Al entrar llega una ráfaga de viento y caen hojas (`EntryLeaves`); cada hoja «trae» una tarjeta.

**Cielo de todas las páginas**
- `SceneSky` + `SkyDetails`: nubes, estrellas, estrellas fugaces, pájaros y llovizna.
- `PageSky`: la escena translúcida arriba de cada página.
- Las dos se montan en `src/components/AppShell.tsx`.

**Materias** (`src/components/scene/TrailWalk.tsx`)
- Sendero a la cima en primera persona, dibujado en `<canvas>` para que sea rápido.
- Cada materia elegida es la tarjeta original sobre un poste al lado del camino; al tocarla abre `/materias/{id}`.
- El sendero se ajusta a cuántas materias haya y siempre termina en la cima.
- Para moverse:
  - botones «Seguir a…» y «Volver»;
  - si se suelta el scroll a mitad de camino, se sigue caminando solo hasta el siguiente cartel.

**Exámenes** (`src/components/scene/ExamTree.tsx`)
- El árbol del mirador al centro, con las fechas de examen colgando de la copa.
- Taco de calendario arriba a la izquierda:
  - al entrar se arrancan las hojas hasta llegar a hoy;
  - al tocarlo se arranca otra hoja y se ve el día siguiente;
  - al tocar un cuadrito del árbol, el calendario avanza hasta esa fecha.

**Cuaderno y Biblioteca** (`src/components/scene/Openers.tsx`)
- `PageTurn`: la libreta se abre y la hoja se curva al pasar.
- `WoodDoors`: puerta doble de roble oscuro en arco de piedra, que se abre hacia adentro.

**Biblioteca:** `ShelfEdges` en `src/components/scene/EntryAnims.tsx` pone estantes translúcidos en los bordes.

**Estudiar:** `SeedDrop` (semilla que cae en la maceta del temporizador).

**Mesa de dibujo:** `MesaArrival` (llegan los instrumentos y dos clips sujetan la hoja).

**Ejercicios propuestos** (`src/lib/data/ejercicios/*.ts`, componente `src/components/lesson/EjerciciosPropuestos.tsx`)
- 30 por tema: 10 de nivel 1 (básico), 10 de nivel 2 (intermedio) y 10 de nivel 3 (tipo parcial o final). 1.500 en total.
- Cada ejercicio tiene su respuesta corta.
- Aparecen al final de cada lección y se descargan como documento HTML para imprimir o guardar como PDF.
- Las respuestas numéricas se verificaron con Python. Las respuestas de criterio de Dibujo técnico conviene revisarlas.

**Lecciones con voz** (`src/lib/speech.ts`, `src/components/lesson/LessonPlayer.tsx`): `speakNatural` pone en cola trozos de hasta ~200 letras y devuelve un control con pausa propia (cancela y recuerda el trozo; al reanudar sigue desde ahí). No usar `speechSynthesis.pause`: falla con voces en línea. Se prefieren voces del dispositivo (responden al instante).

**Citas:** 25 personas, 5 venezolanas (Simón Rodríguez, Andrés Bello, Simón Bolívar, Rómulo Gallegos, Arturo Uslar Pietri). Si falta un retrato, `Portrait` muestra las iniciales.

**Inteligencias:** 7 (sin naturalista): espacial, lógica, lingüística, musical, corporal, interpersonal, intrapersonal. La musical agrega «Ponle ritmo» (versos con metrónomo y regla nemotécnica). El test tiene 11 preguntas.

**Colores de los temas:** cada sección del tema tiene su color (`TONE` en la página del tema, clases `.tone-N`, `.tone-badge`, `.tone-pill` en globals.css) tomado de una paleta viva distinta por escena (`--sec-1` … `--sec-7`).

**Colores:** la palabra destacada de los títulos (`em`) usa `--title-em`, distinto en cada escena. Los personajes de perfil solo usan el estilo «redondo».

**Método de estudio adaptado** (`src/lib/studyMethod.ts`, `src/components/topic/StudyExtras.tsx`)
- Solo aparece lo que corresponde a cómo aprende la persona (`methodFor`, estricto): su estilo principal; el secundario solo si empató en el test o si lo eligió en Ajustes; y las inteligencias que salieron al menos 2 veces en el test o que eligió en Ajustes (máximo 2). Estos bloques aparecen en cada tema (diálogo con voces, mapa de ideas, glosario, completa el resumen, escríbelo con tus palabras, pausas para moverse, ¿por qué funciona?, problema primero, enséñaselo a un compañero, reto, reflexión).
- El contenido de cada bloque está escrito a mano para los 50 temas en `src/lib/data/metodo/{materia}.ts` (tipo `TopicMethod`: definiciones, conceptos clave, preguntas del diálogo, ¿por qué funciona?, reto con respuesta, actividad con las manos y ejercicio para dibujar). Los conceptos clave deben aparecer tal cual en el resumen o los dos primeros párrafos de la teoría.
- La parte personalizada va después del ejemplo práctico. Cada bloque dice «Qué hacer» y «Para qué te sirve», y si nombra otra sección (laboratorio, teoría, ejercicios) tiene un botón que baja hasta ella (`goToSection`).
- Si se cambia el estilo en Ajustes, las clases cambian. Mantener presionado un estilo o una fortaleza abre «Así serían tus clases».

**Mapa de ideas** (`MindMap.tsx`): mapa mixto (tronco con conceptos y sus explicaciones + arcos que unen conceptos relacionados) que se descubre tocando.

**Orden fijo de cada tema** (igual para todos): lección animada → fórmulas, constantes y unidades → teoría → laboratorio (siempre, sea cual sea la inteligencia) → ejemplo práctico → clase personalizada → visual → videos → ejercicios → ejercicios propuestos.

**Diálogo con voces** (`src/lib/data/dialogos/{materia}.ts`): conversación alumno–profe escrita a mano por tema, de 22 a 30 líneas, para entenderse solo escuchando (sin símbolos, todo dicho en palabras); la parte técnica va al final, anunciada por el profe.

**Formulario** (`src/lib/data/formulario/{materia}.ts`, componente `Formulario.tsx`): sección entre la lección animada y la teoría con fórmulas, constantes, unidades y consejos (en inglés: estructuras y palabras clave; en programación: sintaxis).

**Revisión automática:** scripts de Playwright (historial de la sesión) que visitan las 123 rutas y tocan los botones de cada pantalla y de los 50 temas buscando errores; la última pasada quedó limpia.

**Ejercicios:** cada ejercicio de tema tiene `steps` (resolución paso a paso) que se ve al resolverlo o al pedirla después de intentarlo.

**Lecciones animadas:** cada elemento dibujado puede llevar `tag` (nombre en su mismo color, pegado al lado y que se mueve con él; `tagAt` r/l/t/b o `tagX/tagY` en trazos). `lessons/motion.ts` solo agrega puntos viajeros en flechas con nombre. Script de revisión de choques de texto: ver historial de la sesión.

**Apoyos visuales** (`src/components/visuals/Apoyos.tsx`): van debajo de la teoría. Tabla periódica interactiva (`PeriodicTable.tsx`, datos en `src/lib/data/tablaPeriodica.ts` sacados de la biblioteca «mendeleev») en átomo, tabla, enlaces y estequiometría; tablas de prefijos SI, derivadas, antiderivadas, escalas, tipos de línea, verbos irregulares, comparativos, pH, gases y carga RC.

**Escena quieta completa:** `SceneStill` junta fondo + nubes + copa + pasto (las imágenes de la escena van en capas; usar solo el fondo deja el árbol sin hojas).

**Exposición** (`src/app/(app)/exposicion/page.tsx`): estructura (inicio, desarrollo, cierre), tiempo a 130 palabras por minuto con qué cortar, ensayo (grabación, cronómetro por parte, aviso de ritmo e ideas saltadas) y nervios (respiración de 1 minuto y consejos). Se guarda en `localStorage` con la clave `lumen-expo`.

## Pendiente o ideas acordadas

- Tipografía elegida: Fraunces suave + Nunito (ya aplicada).
- Mascota: **Remi**, castor con casco amarillo (dibujos del usuario en `public/remi/*.svg`, recortados de su paquete de animación). Vive en la escena junto al árbol (`src/components/scene/Remi.tsx`, montado en `SceneBackdrop` entre las nubes y la copa):
  - etapa 0: sentado jugando con una mariposa (espejado hacia el lago; falta un dibujo de tres cuartos de espaldas);
  - etapa 1: riega el arbolito (falta la versión con abono);
  - sin árbol persigue a saltitos una mariposa propia (`.remi-wander`, `.remi-bfly-path`) y se mece (`.remi-idle`); al regar se inclina, cambia de pie y caen gotas (`.remi-pour`, `.remi-step`, `.remi-drop`); a los dibujos se les quitó la regla de «reducir movimiento» del sistema para que siempre se muevan (la app usa su propio interruptor);
  - en el celular la cita del día va debajo del paisaje para que se vean el árbol y Remi;
  - etapa 2: se columpia de la rama (`.remi-swing` en globals.css). El columpio pintado se borró de los fondos `*-2.webp` y `*-2-copa.webp`.

- Animación de entrada del **Taller de circuitos**: se propusieron ideas y falta elegir una:
  - interruptor que enciende el taller;
  - chispa del multímetro;
  - protoboard que se arma;
  - onda de osciloscopio;
  - rayo controlado.

## Continuar el proyecto en otra cuenta

1. Entrar a claude.ai/code con la otra cuenta y conectar GitHub (la cuenta de GitHub debe tener acceso a `musicaon87-eng/lumen-estudio`; si es otra persona, agregarla como colaboradora en GitHub → Settings → Collaborators).
2. Crear una sesión nueva eligiendo este repositorio. Esta guía (CLAUDE.md) se carga sola y explica todo el proyecto.
3. Escribir qué se quiere cambiar, en español.
4. Los dibujos de Remi (`public/remi/*.svg`) son del usuario. Si no están en el repositorio, hay que subirlos desde los zips originales («castor-lumen-animacion»): sin ellos Remi no aparece.

## Publicación pública (GitHub Pages)

- `.github/workflows/pages.yml` construye la exportación estática con la ruta base `/lumen-estudio` y la publica en GitHub Pages en cada push a `main`.
- Activarlo una sola vez: GitHub → Settings → Pages → Source: «GitHub Actions». Dirección: https://musicaon87-eng.github.io/lumen-estudio/
- Ficha de la postulación al MINCYT (editable): `docs/Postulacion-Lumen-MINCYT.docx`.

## Versión web (vista previa)

- Exportación estática:
  1. `NEXT_EXPORT=1 LUMEN_BASE_PATH=/zzlbase NEXT_DIST_DIR=.next-export npx next build`
  2. `python3 scripts/prepare_web.py .next-export <carpeta-salida>`
- La carpeta de salida se sube como artefacto de Claude. El artefacto actual pertenece a la cuenta original. Desde otra cuenta hay que crear uno nuevo con esa carpeta, o publicarla en cualquier hosting estático (por ejemplo Vercel o Netlify, con `next build` normal).
