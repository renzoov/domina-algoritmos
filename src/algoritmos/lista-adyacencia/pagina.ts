// Lección 33.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las mismas aristas: los vecinos del 1 y los del 4",
  salida: "0 2 3 y 3",
  enPagina: {
    python: { llamada: "g = Red(5)\ng.une(0, 1)\ng.une(0, 2)\ng.une(1, 2)\ng.une(1, 3)\ng.une(3, 4)\nprint(*g.vecinos(1))\nprint(*g.vecinos(4))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = new Red(5);\ng.une(0, 1);\ng.une(0, 2);\ng.une(1, 2);\ng.une(1, 3);\ng.une(3, 4);\nconsole.log(g.vecinos(1).join(' '));\nconsole.log(g.vecinos(4).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = new Red(5);\ng.une(0, 1);\ng.une(0, 2);\ng.une(1, 2);\ng.une(1, 3);\ng.une(3, 4);\nconsole.log(g.vecinos(1).join(' '));\nconsole.log(g.vecinos(4).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
