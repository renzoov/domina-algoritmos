// Lección 39.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El grupo de cada nodo en el grafo del dibujo",
  salida: "0 0 0 1 1 1 2 2",
  enPagina: {
    python: { llamada: "g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]\nprint(*grupos(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];\nconsole.log(grupos(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];\nconsole.log(grupos(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
