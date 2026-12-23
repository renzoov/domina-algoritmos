// Lección 47.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La subida más larga en 3, 1, 4, 1, 5, 9, 2 y 6, de las dos maneras",
  salida: "4 y 4",
  enPagina: {
    python: { llamada: "xs = [3, 1, 4, 1, 5, 9, 2, 6]\nprint(subida(xs))\nprint(subida_rapida(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [3, 1, 4, 1, 5, 9, 2, 6];\nconsole.log(subida(xs));\nconsole.log(subidaRapida(xs));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [3, 1, 4, 1, 5, 9, 2, 6];\nconsole.log(subida(xs));\nconsole.log(subidaRapida(xs));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
