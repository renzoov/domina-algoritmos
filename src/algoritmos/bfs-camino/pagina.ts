// Lección 34.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El camino más corto del 0 al 5, y del 5 al 6",
  salida: "0 2 3 5 y 5 3 4 1 6",
  enPagina: {
    python: { llamada: "g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]\nprint(*camino(g, 0, 5))\nprint(*camino(g, 5, 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(camino(g, 0, 5).join(' '));\nconsole.log(camino(g, 5, 6).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(camino(g, 0, 5).join(' '));\nconsole.log(camino(g, 5, 6).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
