// Lección 38.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los precios de los cables elegidos en el mapa del dibujo",
  salida: "1 2 3 5 7, que suman 18",
  enPagina: {
    python: { llamada: "a = [(0, 1, 6), (0, 2, 5), (1, 2, 2), (1, 3, 7), (2, 3, 8), (2, 4, 9), (3, 4, 3), (3, 5, 4), (4, 5, 1)]\nprint(*kruskal(6, a))", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [[0, 1, 6], [0, 2, 5], [1, 2, 2], [1, 3, 7], [2, 3, 8], [2, 4, 9], [3, 4, 3], [3, 5, 4], [4, 5, 1]];\nconsole.log(kruskal(6, a).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [[0, 1, 6], [0, 2, 5], [1, 2, 2], [1, 3, 7], [2, 3, 8], [2, 4, 9], [3, 4, 3], [3, 5, 4], [4, 5, 1]];\nconsole.log(kruskal(6, a).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
