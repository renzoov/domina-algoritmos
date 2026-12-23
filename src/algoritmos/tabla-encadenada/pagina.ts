// Lección 16.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 5 casillas y las llaves 12, 22 y 7, que chocan todas",
  salida: "mar, luz y pez",
  enPagina: {
    python: { llamada: "tabla = Tabla(5)\ntabla.poner(12, \"sol\")\ntabla.poner(22, \"mar\")\ntabla.poner(7, \"luz\")\nprint(tabla.buscar(22))\ntabla.borrar(22)\nprint(tabla.buscar(7))\ntabla.poner(7, \"pez\")\nprint(tabla.buscar(7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const tabla = new Tabla(5);\ntabla.poner(12, 'sol');\ntabla.poner(22, 'mar');\ntabla.poner(7, 'luz');\nconsole.log(tabla.buscar(22));\ntabla.borrar(22);\nconsole.log(tabla.buscar(7));\ntabla.poner(7, 'pez');\nconsole.log(tabla.buscar(7));", funcion: '', plantilla: '' },
    typescript: { llamada: "const tabla = new Tabla(5);\ntabla.poner(12, 'sol');\ntabla.poner(22, 'mar');\ntabla.poner(7, 'luz');\nconsole.log(tabla.buscar(22));\ntabla.borrar(22);\nconsole.log(tabla.buscar(7));\ntabla.poner(7, 'pez');\nconsole.log(tabla.buscar(7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
