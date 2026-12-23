// Lección 41.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una vuelta que pasa por los seis nodos",
  salida: "0 1 3 5 4 2",
  enPagina: {
    python: { llamada: "g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]]\nprint(*vuelta(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]];\nconsole.log(vuelta(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]];\nconsole.log(vuelta(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
