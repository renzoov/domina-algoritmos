// Lección 37.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Preparar todas las distancias, y preguntar de 0 a 3 y de 2 a 1",
  salida: "6 y 8",
  enPagina: {
    python: { llamada: "a = [(0, 1, 3), (1, 2, 2), (2, 3, 1), (0, 2, 8), (3, 0, 4)]\nt = Distancias(4, a)\nprint(t.entre(0, 3))\nprint(t.entre(2, 1))", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [[0, 1, 3], [1, 2, 2], [2, 3, 1], [0, 2, 8], [3, 0, 4]];\nconst t = new Distancias(4, a);\nconsole.log(t.entre(0, 3));\nconsole.log(t.entre(2, 1));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [[0, 1, 3], [1, 2, 2], [2, 3, 1], [0, 2, 8], [3, 0, 4]];\nconst t = new Distancias(4, a);\nconsole.log(t.entre(0, 3));\nconsole.log(t.entre(2, 1));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
