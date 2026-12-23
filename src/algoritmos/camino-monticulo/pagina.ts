// Lección 37.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El camino más corto del 0 al 5 en el mismo mapa",
  salida: "0 2 1 3 4 5",
  enPagina: {
    python: { llamada: "g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]]\nprint(*camino(g, 0, 5))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];\nconsole.log(camino(g, 0, 5).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];\nconsole.log(camino(g, 0, 5).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
