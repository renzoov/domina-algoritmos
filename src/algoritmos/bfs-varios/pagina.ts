// Lección 34.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La distancia de cada nodo al más cercano de estos dos: el 5 y el 6",
  salida: "3 1 2 1 2 0 0",
  enPagina: {
    python: { llamada: "g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]\no = [5, 6]\nprint(*distancias(g, o))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconst o = [5, 6];\nconsole.log(distancias(g, o).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconst o = [5, 6];\nconsole.log(distancias(g, o).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
