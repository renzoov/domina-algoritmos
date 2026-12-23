// Lección 37.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las distancias desde el 0 en el mapa del dibujo",
  salida: "0 5 3 9 11 12",
  enPagina: {
    python: { llamada: "g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]]\nprint(*distancias(g, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];\nconsole.log(distancias(g, 0).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];\nconsole.log(distancias(g, 0).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
