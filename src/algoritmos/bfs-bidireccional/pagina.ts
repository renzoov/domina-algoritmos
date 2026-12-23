// Lección 34.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los pasos del 5 al 6 y del 0 al 5, con dos ondas",
  salida: "4 y 3",
  enPagina: {
    python: { llamada: "g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]\nprint(pasos(g, 5, 6))\nprint(pasos(g, 0, 5))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(pasos(g, 5, 6));\nconsole.log(pasos(g, 0, 5));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(pasos(g, 5, 6));\nconsole.log(pasos(g, 0, 5));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
