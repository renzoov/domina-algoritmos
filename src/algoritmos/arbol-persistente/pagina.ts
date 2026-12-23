// Lección 32.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Insertar 4, 2, 6 y 8, guardando cada versión, y buscar el 8 en la tercera y en la cuarta",
  salida: "no, si y 8 nodos creados en total",
  enPagina: {
    python: { llamada: "v = Versiones()\nv.inserta(4)\nv.inserta(2)\nv.inserta(6)\nv.inserta(8)\nprint(\"si\" if v.esta(3, 8) else \"no\")\nprint(\"si\" if v.esta(4, 8) else \"no\")\nprint(v.creados)", funcion: '', plantilla: '' },
    javascript: { llamada: "const v = new Versiones();\nv.inserta(4);\nv.inserta(2);\nv.inserta(6);\nv.inserta(8);\nconsole.log(v.esta(3, 8) ? 'si' : 'no');\nconsole.log(v.esta(4, 8) ? 'si' : 'no');\nconsole.log(v.creados);", funcion: '', plantilla: '' },
    typescript: { llamada: "const v = new Versiones();\nv.inserta(4);\nv.inserta(2);\nv.inserta(6);\nv.inserta(8);\nconsole.log(v.esta(3, 8) ? 'si' : 'no');\nconsole.log(v.esta(4, 8) ? 'si' : 'no');\nconsole.log(v.creados);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
