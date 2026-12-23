// Lección 41.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La importancia de cada página, de cada cien",
  salida: "37 20 39 4",
  enPagina: {
    python: { llamada: "g = [[1, 2], [2], [0], [2]]\nprint(*importancia(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [2], [0], [2]];\nconsole.log(importancia(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [2], [0], [2]];\nconsole.log(importancia(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
