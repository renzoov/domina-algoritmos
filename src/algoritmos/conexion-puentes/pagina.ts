// Lección 39.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los puentes de la red del dibujo",
  salida: "5-6 y 1-3",
  enPagina: {
    python: { llamada: "g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]]\nprint(*puentes(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];\nconsole.log(puentes(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];\nconsole.log(puentes(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
