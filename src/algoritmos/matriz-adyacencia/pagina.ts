// Lección 33.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con las aristas 0-1, 0-2, 1-2, 1-3 y 3-4, preguntar por 1-3 y 1-4, y pedir el grado del 1",
  salida: "si, no y 3",
  enPagina: {
    python: { llamada: "g = Matriz(5)\ng.une(0, 1)\ng.une(0, 2)\ng.une(1, 2)\ng.une(1, 3)\ng.une(3, 4)\nprint(\"si\" if g.hay(1, 3) else \"no\")\nprint(\"si\" if g.hay(1, 4) else \"no\")\nprint(g.grado(1))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = new Matriz(5);\ng.une(0, 1);\ng.une(0, 2);\ng.une(1, 2);\ng.une(1, 3);\ng.une(3, 4);\nconsole.log(g.hay(1, 3) ? 'si' : 'no');\nconsole.log(g.hay(1, 4) ? 'si' : 'no');\nconsole.log(g.grado(1));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = new Matriz(5);\ng.une(0, 1);\ng.une(0, 2);\ng.une(1, 2);\ng.une(1, 3);\ng.une(3, 4);\nconsole.log(g.hay(1, 3) ? 'si' : 'no');\nconsole.log(g.hay(1, 4) ? 'si' : 'no');\nconsole.log(g.grado(1));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
