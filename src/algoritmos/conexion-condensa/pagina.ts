// Lección 39.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las flechas entre grupos, sin repetir",
  salida: "0-1 1-2",
  enPagina: {
    python: { llamada: "g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]\nc = [0, 0, 0, 1, 1, 1, 2, 2]\nprint(*condensa(g, c))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];\nconst c = [0, 0, 0, 1, 1, 1, 2, 2];\nconsole.log(condensa(g, c).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];\nconst c = [0, 0, 0, 1, 1, 1, 2, 2];\nconsole.log(condensa(g, c).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
