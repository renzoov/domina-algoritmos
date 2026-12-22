<p align="center">
  <img src="public/favicon.svg" alt="" width="72" height="72" />
</p>

<h1 align="center">domina-algoritmos</h1>

<p align="center">
  <b>Algoritmos y estructuras de datos en español, paso a paso y en 9 lenguajes.</b><br />
  Gratis y sin cuentas.
</p>

<p align="center"><img src="docs/capturas/leccion.png" alt="Lección «Búsqueda binaria», con el visualizador paso a paso" /></p>

## Qué es

Una web para entender de verdad los algoritmos y llegar preparado a una entrevista técnica. Es para quien ya programa en al menos un lenguaje.

- **Visualizador:** cada algoritmo se recorre paso a paso, con tus propios datos y la línea de código que se está ejecutando.
- **Nueve lenguajes:** Python, JavaScript, TypeScript, Java, C#, Go, Rust, C++ y PHP. Los ejemplos se ejecutan antes de publicarse y todos dan el mismo resultado.
- **Práctica:** código que se ejecuta en la página, ejercicios y preguntas en cada lección.

**Estado:** en construcción. El [temario](docs/temario.md) tiene 12 rutas y 592 lecciones; la primera escrita es «Búsqueda binaria».

Es parte de la familia **domina-\***, con domina-arquitectura, domina-csharp y domina-web.

## Trabajar en el sitio

Hace falta Node 22.23.4 o superior.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # comprueba el temario, los ejemplos y las pruebas, y compila en dist/
npm test           # pruebas de los motores
npm run check      # revisión de tipos
npm run ejemplos   # ejecuta el código nuevo o cambiado en los 9 lenguajes
npm run temario    # actualiza src/data/temario.json desde docs/temario.md
```

`npm run ejemplos` necesita los lenguajes instalados y Docker abierto para C++. Con `-- --solo=go,rust` ejecuta solo algunos.

| Carpeta | Qué hay |
|---|---|
| `src/algoritmos/` | Por algoritmo: el motor que genera los pasos, el código en los 9 lenguajes y sus casos |
| `src/content/lecciones/` | Las lecciones |
| `docs/` | Decisiones, temario y bocetos del diseño |
| `herramientas/` | Temario, verificación de ejemplos y Pyodide |

## Reportar un error

Cada lección tiene un enlace para avisar, con la página ya completada. También puedes [abrir un reporte aquí](https://github.com/renzoov/domina-algoritmos/issues/new/choose).

## Licencia

El código usa la licencia [MIT](LICENSE) y el contenido, [CC BY 4.0](LICENSE-CONTENIDO.md).
