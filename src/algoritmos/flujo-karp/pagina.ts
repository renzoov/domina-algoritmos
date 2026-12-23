// Lección 40.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que añade cada camino en la red de seis nodos",
  salida: "5 6 1 1, que suman 13",
  enPagina: {
    python: { llamada: "g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]]\nprint(*caminos(g, 0, 5))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];\nconsole.log(caminos(g, 0, 5).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];\nconsole.log(caminos(g, 0, 5).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
