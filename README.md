<p align="center">
  <img src="public/favicon.svg" alt="" width="72" height="72" />
</p>

<h1 align="center">domina-algoritmos</h1>

<p align="center">
  <b>Algoritmos y estructuras de datos en español, paso a paso y en 8 lenguajes.</b><br />
  Gratis y sin cuentas.
</p>

<p align="center"><img src="docs/capturas/leccion.png" alt="Lección «Búsqueda binaria», con el visualizador paso a paso" /></p>

## Qué es

Una web para entender de verdad los algoritmos y llegar preparado a una entrevista técnica. Es para quien ya programa en al menos un lenguaje.

- **Visualizador:** cada algoritmo se recorre paso a paso, con tus propios datos y la línea de código que se está ejecutando.
- **Ocho lenguajes:** Python, JavaScript, TypeScript, Java, C#, Go, Rust y PHP. Los ejemplos se ejecutan antes de publicarse y todos dan el mismo resultado.
- **Práctica:** código que se ejecuta en la página, ejercicios y preguntas en cada lección.
- **Banco de 150 problemas:** con pistas de una en una, pruebas, solución en los 8 lenguajes y repaso espaciado.
- **Diez proyectos**, en su propia página (`/proyectos`) y por pasos: de una librería de estructuras a un buscador, con las mismas pruebas en los 8 lenguajes.
- **Para entrevistas:** tarjetas, simulacros con reloj y planes de 12 y de 4 semanas.
- **Laboratorio** (`/laboratorio`): dos algoritmos con los mismos datos, a la vez, y **¿Qué estructura me conviene?** (`/que-estructura`), unas preguntas que llevan a la que te sirve.
- **A mano:** diccionario, tabla de costos, buscador y tu progreso, que se guarda en tu navegador.

**Estado:** las 11 rutas del [temario](docs/temario.md) y los 10 proyectos están escritos: 523 lecciones y un reto por sección. Falta la revisión final antes de publicar.

Es parte de la familia **domina-\***, con domina-arquitectura, domina-csharp y domina-web.

## Trabajar en el sitio

Hace falta Node 22.23.4 o superior.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # comprueba el temario, los ejemplos y las pruebas, y compila en dist/
npm test           # pruebas de los motores
npm run check      # revisión de tipos
npm run ejemplos   # ejecuta el código nuevo o cambiado en los 8 lenguajes
npm run proyectos  # pasa las pruebas de los diez proyectos
npm run problemas  # pasa las pruebas a las soluciones del banco, en los 8 lenguajes
npm run temario    # actualiza src/data/temario.json desde docs/temario.md
```

`ejemplos`, `proyectos` y `problemas` necesitan los lenguajes instalados. Con `-- --solo=go,rust` ejecuta solo algunos.

| Carpeta | Qué hay |
|---|---|
| `src/algoritmos/` | Por algoritmo: el motor que genera los pasos, el código en los 8 lenguajes y sus casos |
| `src/content/lecciones/` | Las lecciones |
| `src/proyectos/` | Los diez proyectos: órdenes, pruebas y soluciones |
| `src/problemas/` | El banco: enunciados, pistas y soluciones |
| `src/tarjetas/` | Las tarjetas de las entrevistas |
| `docs/` | Decisiones, temario y bocetos del diseño |
| `herramientas/` | Temario, verificación del código y Pyodide |

## Reportar un error

Cada lección tiene un enlace para avisar, con la página ya completada. También puedes [abrir un reporte aquí](https://github.com/renzoov/domina-algoritmos/issues/new/choose).

## Licencia

El código usa la licencia [MIT](LICENSE) y el contenido, [CC BY 4.0](LICENSE-CONTENIDO.md).
