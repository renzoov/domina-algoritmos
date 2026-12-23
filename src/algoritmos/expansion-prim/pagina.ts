// Lección 38.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los mismos cables, creciendo desde el 0",
  salida: "5 2 7 3 1, que suman 18",
  enPagina: {
    python: { llamada: "g = [[(1, 6), (2, 5)], [(0, 6), (2, 2), (3, 7)], [(0, 5), (1, 2), (3, 8), (4, 9)], [(1, 7), (2, 8), (4, 3), (5, 4)], [(2, 9), (3, 3), (5, 1)], [(3, 4), (4, 1)]]\nprint(*prim(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[[1, 6], [2, 5]], [[0, 6], [2, 2], [3, 7]], [[0, 5], [1, 2], [3, 8], [4, 9]], [[1, 7], [2, 8], [4, 3], [5, 4]], [[2, 9], [3, 3], [5, 1]], [[3, 4], [4, 1]]];\nconsole.log(prim(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[[1, 6], [2, 5]], [[0, 6], [2, 2], [3, 7]], [[0, 5], [1, 2], [3, 8], [4, 9]], [[1, 7], [2, 8], [4, 3], [5, 4]], [[2, 9], [3, 3], [5, 1]], [[3, 4], [4, 1]]];\nconsole.log(prim(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
