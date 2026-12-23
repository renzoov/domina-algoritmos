// Lección 39.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los nodos que parten la red del dibujo",
  salida: "1 3 5",
  enPagina: {
    python: { llamada: "g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]]\nprint(*puntos(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];\nconsole.log(puntos(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];\nconsole.log(puntos(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
