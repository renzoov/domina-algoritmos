# domina-algoritmos: decisiones

Acordadas el 2026-12-21 en una sesión de preguntas y respuestas (grill-me, una pregunta a la vez). El temario está en [`temario.md`](temario.md). Desde ahora este documento es la referencia; `ideas/domina-algoritmos.md` queda como historia.

## Producto

- Web de la familia domina-*, en español, para aprender **algoritmos y estructuras de datos** a fondo, con dos objetivos: entender de verdad y pasar entrevistas técnicas.
- **Público:** quien ya programa en al menos un lenguaje. No hacen falta matemáticas avanzadas: la sección 3 enseña lo necesario.
- **Fuera:** criptografía a fondo y aprendizaje automático a fondo (domina-ia).
- **Base técnica: domina-arquitectura** (organización, navegación y páginas). De domina-csharp se toman el editor y la verificación de ejemplos; de domina-web, la idea de un motor de simulación con pruebas. El diseño es propio.

## Lenguajes y código

- **Ocho lenguajes:** Python, JavaScript, TypeScript, Java, C#, Go, Rust y PHP. Eran nueve: el autor quitó uno el 2026-12-23 porque verificarlo exigía tener Docker abierto.
- **Los 8 van solo en las lecciones que implementan un algoritmo o una estructura**, y ninguna se publica si falta alguno. Las conceptuales usan gráficos y, si hace falta, pseudocódigo. Las que tratan un lenguaje concreto (17.1, 17.3…) muestran solo ese.
- **Nombres en español**, sin tildes ni ñ, con las convenciones de cada lenguaje (`busqueda_binaria`, `busquedaBinaria`, `BusquedaBinaria`). Lo que nadie traduce queda en inglés: `hash`, `heap`, `trie`, BFS, DFS.
- El algoritmo sigue **los mismos pasos en los 8**. La versión con la librería del lenguaje va aparte, en «En tu lenguaje».
- **Verificación en el PC del autor:** un comando ejecuta los ejemplos, comprueba que los 8 den el mismo resultado y guarda la salida. TypeScript es dependencia del proyecto. En Cloudflare solo se comprueba que todo esté verificado.
- **Se ejecutan en la página JavaScript, TypeScript y Python** (Pyodide, que se descarga al pulsar «Ejecutar»). Los otros seis muestran su salida verificada y se corren con el `.zip` de la sección. Más lenguajes en WebAssembly: después de la primera versión.
- **Rutas en la cabecera:** un letrero de puntos de la misma altura que el selector de lenguaje, con el nombre de la ruta (lleva al mapa de las 12), flechas a las vecinas y una luz por ruta. Elegido entre 11 bocetos: `docs/bocetos/rutas-arriba.html`, n.º 10 (2026-12-22).
- **Selector de lenguaje:** se elige una vez y toda la web lo respeta (se guarda en el navegador). Python por defecto, con un aviso discreto para cambiarlo. En la cabecera es un desplegable violeta; sobre cada bloque de código, los 8 en una sola fila (JavaScript y TypeScript como JS y TS), con el elegido en violeta y su punto en lima. El celeste no gustó ahí (2026-12-22). La portada explica para qué sirve, después de las 11 rutas. En pantallas anchas se pueden comparar dos lenguajes. La dirección de la página no cambia con el lenguaje.

## Visualizador

- **Un solo reproductor** para todos los algoritmos, con los mismos controles y distintos dibujos.
- **Una implementación en TypeScript puro**, con pruebas, genera los pasos. El código de cada lenguaje lleva marcas en comentarios (`@paso comparar`), ocultas para el alumno, que dicen qué línea corresponde a cada paso. La compilación falla si falta una marca. GSAP solo anima el dibujo.
- **Controles:** anterior, reproducir o pausar, siguiente, velocidad, barra de pasos y flechas del teclado.
- **Se ve:** el dibujo, el código con la línea resaltada, las variables, una frase por paso y los contadores (comparaciones, intercambios o visitas, y memoria extra).
- **Datos del alumno:** propios, al azar o casos preparados. Hay un tamaño máximo por algoritmo y un aviso claro si la entrada no es válida.
- **Enlace para compartir** con los datos y el paso exacto.
- **Dibujos de la primera entrega:** arreglo, árbol, grafo, cuadrícula, cola y curvas.
- En el móvil, el dibujo arriba y el código debajo. Con «reducir movimiento», los pasos cambian sin animación.
- Cada estado tiene un **color fijo en toda la web y también una forma o etiqueta**, para no depender solo del color.

## Lecciones

Estructura fija para las lecciones con algoritmo. Los bloques con (*) son obligatorios:

1. **El problema** (*)
2. **Míralo paso a paso** (*): el visualizador va antes de la explicación.
3. **La idea** (*): por qué funciona, con gráficos y poco texto.
4. **El código** (*)
5. **Cuánto cuesta** (*): tiempo y memoria en el mejor caso, el promedio y el peor.
6. **En tu lenguaje**: la versión de la librería, si existe.
7. **Ojo con esto**: errores típicos y casos borde.
8. **Cuándo usarlo y cuándo no** (*)
9. **En resumen** (*): de 3 a 5 ideas clave.
10. **Ponte a prueba** (*): preguntas al costado, como en domina-arquitectura.

- **Explicación completa, siempre** (el autor, 2026-12-23): cada lección explica el porqué, resuelve un ejemplo con números, comenta el código y responde las dudas típicas. De 380 a 500 palabras de cuerpo como mínimo, sin contar las preguntas. Cada término se define la primera vez que aparece.
- **Conceptuales:** el problema, la idea con al menos un gráfico interactivo, el resumen y las preguntas.
- **Reto de cada sección:** es el archivo `reto.mdx` de su carpeta. Lleva preguntas mezcladas, un ejercicio propio y un «Constrúyelo tú». Se marca como hecho, pero no suma en las lecciones estudiadas.
- **Gráficos por láminas:** los que no son un arreglo usan `Laminas.astro` (anterior, reproducir y siguiente). Los pasos se calculan en `src/graficos/`, sin tocar la página, y llevan pruebas.
- **Ejercicios sin algoritmo propio:** están en `src/ejercicios/`, con pruebas y una solución que se comprueba al compilar. Los de clasificar casos usan `Clasifica.astro`; los de ordenar pasos, `Ordena.astro`.
- **Quién lo creó:** franja bajo el título, solo con datos verificados y su fuente.
- **Temas repetidos:** una lección principal explica a fondo y las demás lo retoman desde otro ángulo, con un resumen breve y un enlace. El código y el visualizador se escriben una vez.

| Tema | Principal | Se retoma en |
|---|---|---|
| Caché LRU | 32.2 | 66.2, 81.5, 86.5 |
| Filtro de Bloom | 32.4 | 69.5, 76.5 |
| Huffman | 55.2 | 44.5, 78.2 |
| Par de puntos más cercano | 43.5 | 68.6 |
| Sumas de prefijos | 30.1 | 58.1 |
| Pila con mínimo | 14.7 | 66.3 |

## Ejercicios

1. **Sé el algoritmo:** el alumno decide el siguiente paso y el motor lo comprueba.
2. **Predice el estado:** el visualizador se detiene y el alumno dice cómo queda la estructura.
3. **Rompe el algoritmo:** buscar una entrada que provoque el peor caso o haga fallar una versión con un error.
4. **¿Cuánto cuesta?:** elegir la complejidad de un código y comprobarla viendo crecer los pasos.
5. **Constrúyelo tú:** escribir la función en JavaScript, TypeScript o Python, con pruebas en la página. Los demás lenguajes, con el `.zip`.

Cada lección con algoritmo lleva uno o dos, además de las preguntas. El **Reto** de cada sección mezcla varios y termina con un «Constrúyelo tú».

## Banco de problemas

- 150 problemas en `/problemas`, que **crecen con las secciones**, con filtros por patrón, dificultad y estado.
- Cada uno trae enunciado, ejemplos, pistas de una en una, editor con pruebas, solución en los 8 lenguajes (de la fuerza bruta a la mejor) y complejidad.
- **Enunciados propios.** No se copian textos ni ejemplos de otras plataformas; solo se indica el nombre con que se conoce el problema en inglés.
- **Repaso espaciado** con los datos guardados en el navegador.

## Proyectos

- Los 10 del temario. Cada uno es un programa de consola con entrada y salida, para que **las mismas pruebas sirvan en los 8 lenguajes**.
- **Punto de partida en los 8** (un `.zip` por lenguaje) y **solución completa en los 8**.
- **La parte visual se entrega hecha** y lee la salida del programa. En el proyecto 2 los algoritmos van en cualquier lenguaje y la página que los anima, en TypeScript.
- Cada proyecto sale cuando están publicadas las secciones que practica.
- **No son una ruta** (2026-12-25, a petición del autor, como en domina-css): tienen su página, `/proyectos`, con una tarjeta por proyecto (dibujo de puntos, temas y «Prepárate: sección N», en `src/data/proyectos.ts`), y un botón arriba en toda la web. Dentro no hay barra lateral: los pasos van arriba, con «Volver a los proyectos»; en `/proyectos`, el botón es «Volver a las lecciones». El logo lleva siempre al inicio. Siguen en `docs/temario.md`, en su propio apartado.

## Páginas

- **Primera entrega:** portada, diccionario (`/glosario`), tabla de costos (`/costos`), problemas (`/problemas`), Mi progreso (con exportar e importar), buscador y 404.
- **Después de la primera entrega** (2026-12-26): laboratorio (`/laboratorio`, dos algoritmos de ordenar o de buscar con los mismos datos, o con los de la persona) y «¿Qué estructura me conviene?» (`/que-estructura`, preguntas que llevan a una de sus recomendaciones). Sus botones van en la barra lateral, debajo de los otros cuatro.

**Portada, en este orden:** barras que se ordenan solas con el motor real · mapa de las 11 rutas · «Míralo en tu lenguaje» con búsqueda binaria · «De dónde vienen» (Al-Juarismi y Dijkstra, y una línea de tiempo) · cómo moverte por la web. Los datos históricos se verifican antes de publicar.

## Diseño

- **Elegido el 2026-12-21: boceto 28, «Tablero de puntos»** (ronda 3), en `docs/bocetos/elegido.html`: fondo casi negro con trama de puntos, títulos en Doto, texto en Onest y código en Reddit Mono. **Logo: 6, «Camino»** (en `docs/bocetos/logos.js`). El rojo original casi coincide con el de domina-arquitectura, así que se cambió. **Paleta: 25, «Lima y violeta»**: fondo `#060508`, lima `#b6ff00` (principal), violeta `#a550ff`, fucsia `#ff2fa0`, celeste `#00d5ff`, texto `#ffffff` y `#dcdcdc`, texto sobre lima `#141f00`. Cada columna del tablero toma su color según su valor: `#5a14ff`, `#8a2cff`, `#c41fff`, `#ff2fa0`, `#ffd500`, `#b6ff00`. Nada de pasteles. **Pie:** firma 7, «Lluvia de puntos», en tamaño pequeño, con la franja 3, «Letrero luminoso» (`docs/bocetos/pies.js`); el texto es solo la frase de presentación y, debajo, «Creado por» con la firma, más el logo de GitHub animado que lleva al repositorio, sin licencias ni aviso de progreso (2026-12-22). **Imagen para redes:** la 10, «Doble tablero» (`docs/bocetos/redes.html`). **Fondo:** 5, «Lluvia», oscurecida: cada color tiene un brillo máximo para que cualquier texto conserve un contraste de 4,5 (`BRILLO` en `docs/bocetos/fondos.js`).
- **Solo modo oscuro.** Barra lateral con el logo arriba y contenido alineado a la izquierda.
- Por etapas, siempre con alternativas: 10 bocetos → logo y favicon → pie de página con la firma @renzoov animada → imagen para redes → tipografía y paleta.
- **Nada parecido a las webs hermanas** (pizarrón, metro, neón, placa de circuito, pizarra digital).
- Sin textos en gris apagado ni lecciones «demasiado blancas».
- Bocetos en `docs/bocetos/`, con una página para compararlos.

## Libros y fuentes

- Antes de escribir cada sección se revisan los índices de los libros que la tratan. Un cambio al temario lo decide el usuario. **Nada se copia.**
- Los datos se comprueban en fuentes originales: artículos de los autores y documentación oficial de cada lenguaje.
- La web indica la versión de cada lenguaje con que se verificó el código. Cada sección termina con «Para leer más».

## Publicación

- Repositorio `renzoov/domina-algoritmos`, licencia MIT para el código y CC BY 4.0 para el contenido.
- `https://domina-algoritmos.pages.dev` en Cloudflare Pages, ya publicada. Cada subida a `main` la actualiza sola.
- Google: código de Search Console en `GOOGLE` (`src/data/sitio.ts`), mapa del sitio, títulos sin repetir y datos estructurados. `/buscar`, `/progreso` y la 404 no se indexan (`SIN_GOOGLE`).
- La compilación falla si falta una marca, si un ejemplo no está verificado o si una prueba no pasa.
- Reporte de errores en cada lección con los formularios de `.github/ISSUE_TEMPLATE/`, iguales a los de las webs hermanas; mapa del sitio, `robots.txt` e imagen para compartir.
- Se publicó con todas las rutas terminadas, y no por secciones como se pensó al principio.

## Orden de trabajo

- [x] Decisiones y temario.
- [x] Diseño: boceto, logo, paleta, pie, imagen para redes y fondo, elegidos el 2026-12-21. Se ve completo en `docs/bocetos/elegido.html`.
- [x] Base de la web y lección piloto, **18.2 Búsqueda binaria**: construida el 2026-12-22, revisada y ajustada por el autor ese día. Por ahora el dibujo se anima con CSS; GSAP se agrega cuando un dibujo lo necesite.
- [x] **Ruta 1, Empezar bien:** el autor pidió empezar por ella (2026-12-22). Escrita entera ese día: 25 lecciones y 3 retos. Revisada por el autor el 2026-12-26.
- [x] **Ruta 2, Fundamentos y análisis:** las 8 secciones escritas (51 lecciones y 8 retos). El 2026-12-23 se releyeron las rutas 1 y 2, se ampliaron 14 lecciones (0.2, 0.3, 0.6, 0.9, 1.1, 1.3, 1.4, 1.6, 1.7, 2.6, 3.3, 4.7, 7.4 y 8.3) y se corrigieron seis referencias a rutas. Revisada por el autor el 2026-12-26.
- [x] **Ruta 3, Estructuras lineales:** escrita entera, secciones 11 a 17 (54 lecciones y 7 retos), el 2026-12-23. Revisada por el autor el 2026-12-26.
- [x] **Ruta 4, Buscar y ordenar:** escrita entera, secciones 18 a 23 (41 lecciones y 6 retos), el 2026-12-23. A la 18.2, ya aprobada, se le añadieron ejemplos resueltos y «Dudas frecuentes». Revisada por el autor el 2026-12-26.
- [x] **Ruta 5, Árboles:** escrita entera, secciones 24 a 32 (70 lecciones y 9 retos), el 2026-12-23. No cambia ninguna lección de las rutas 1 a 4. Revisada por el autor el 2026-12-26.
- [x] **Ruta 6, Grafos:** escrita entera, secciones 33 a 41 (59 lecciones y 9 retos), el 2026-12-23. No cambia ninguna lección de las rutas 1 a 5. Revisada por el autor el 2026-12-26.
- [x] **Ruta 7, Técnicas de diseño:** escrita entera, secciones 42 a 50 (63 lecciones y 9 retos), el 2026-12-23. Cambia una lección anterior: la 41.5, «El viajante», decía que la programación dinámica estaba en la ruta 8, y está en la 7. Revisada por el autor el 2026-12-26.
- [x] **Ruta 8, Cadenas:** escrita entera, secciones 51 a 55 (27 lecciones y 5 retos), el 2026-12-25. No cambia ninguna lección de las rutas 1 a 7. Revisada por el autor el 2026-12-26.
- [x] **Ruta 9, Patrones de entrevista:** escrita entera, secciones 56 a 67 (69 lecciones y 12 retos), el 2026-12-25. No cambia ninguna lección de las rutas 1 a 8. Revisada por el autor el 2026-12-26.
- [x] **Ruta 10, Más allá:** escrita entera, secciones 68 a 73 (39 lecciones y 6 retos), el 2026-12-25. No cambia ninguna lección de las rutas 1 a 9. Revisada por el autor el 2026-12-26.
- [x] **Proyectos:** escritos los 10 (con un reto cada uno), el 2026-12-25. Cada proyecto vive en `src/proyectos/proyecto-N` (órdenes, pruebas, solución en los ocho lenguajes, y archivos de ejemplo) y se baja en `.zip` en los ocho lenguajes. `npm run proyectos` ejecuta las ocho soluciones contra las pruebas. No cambia ninguna lección de las rutas 1 a 10. Revisada por el autor el 2026-12-26.
- [x] **Ruta 11, Entrevistas y siguiente paso:** escrita entera, secciones 74 a 78 (25 lecciones y 5 retos), el 2026-12-25. Trae 80 tarjetas (`src/tarjetas/`), simulacros con reloj, dos planes de estudio (`src/data/plan.ts`) y el banco de problemas. No cambia ninguna lección de las rutas 1 a 11. Revisada por el autor el 2026-12-26.
- [x] **Banco y páginas** (2026-12-25): 150 problemas en `src/problemas/` (50 fáciles, 70 medios y 30 difíciles), con repaso a los 1, 3, 7, 14 y 30 días. `npm run problemas` pasa las pruebas a las 150 soluciones en los 8 lenguajes (1200 programas). Hechas `/problemas`, `/glosario`, `/costos`, `/progreso`, `/buscar`, el recuadro «Quién lo creó» en cada lección con inventor conocido (datos en `src/data/creadores.txt`, siempre con fuente; el autor no quiso una página aparte), el buscador de la barra lateral (como en las otras webs, con la tecla `/`), la 404, los `.zip` por sección, `robots.txt` y la imagen para compartir. Revisada por el autor el 2026-12-26.
- [x] **Laboratorio y «¿Qué estructura me conviene?»** (2026-12-26). El buscador corrige las palabras mal escritas.
- [x] **Publicada y cerrada** el 2026-12-26: las 11 rutas, los 10 proyectos y el banco. A partir de aquí, solo errores y mejoras.

## Por comprobar

- [x] Pyodide en la página (2026-12-25): unos 13,5 MB sin comprimir, solo al ejecutar Python; menos de 3 s en local la primera vez y menos de 1 s después. Corta a los 5 s un ciclo sin fin. Medido en la web publicada el 2026-12-26: la primera vez baja 6,3 MB en unos 3 s; después, casi nada.
- [x] Nombre en Cloudflare Pages: `domina-algoritmos`.
- [x] Datos históricos de Al-Juarismi y de Dijkstra, comprobados al escribir la sección 0.
