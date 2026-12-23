// Lección 16.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 7 casillas: meter 10, 17 y 4, borrar 17 y buscar 4 y 17",
  salida: "si y no",
  enPagina: {
    python: { llamada: "tabla = Conjunto(7)\nfor n in [10, 17, 4]:\n    tabla.meter(n)\ntabla.borrar(17)\nprint(\"si\" if tabla.buscar(4) >= 0 else \"no\")\nprint(\"si\" if tabla.buscar(17) >= 0 else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const tabla = new Conjunto(7);\nfor (const n of [10, 17, 4]) tabla.meter(n);\ntabla.borrar(17);\nconsole.log(tabla.buscar(4) >= 0 ? 'si' : 'no');\nconsole.log(tabla.buscar(17) >= 0 ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const tabla = new Conjunto(7);\nfor (const n of [10, 17, 4]) tabla.meter(n);\ntabla.borrar(17);\nconsole.log(tabla.buscar(4) >= 0 ? 'si' : 'no');\nconsole.log(tabla.buscar(17) >= 0 ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
