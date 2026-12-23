// Lección 31.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Unir el 0 con 1, 2, 3 y 4, y contar las ramas hasta la raíz desde el 4 y desde el 0",
  salida: "1 y 0",
  enPagina: {
    python: { llamada: "c = Conjuntos(5)\nc.une(0, 1)\nc.une(0, 2)\nc.une(0, 3)\nc.une(0, 4)\nprint(c.ramas(4))\nprint(c.ramas(0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new Conjuntos(5);\nc.une(0, 1);\nc.une(0, 2);\nc.une(0, 3);\nc.une(0, 4);\nconsole.log(c.ramas(4));\nconsole.log(c.ramas(0));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new Conjuntos(5);\nc.une(0, 1);\nc.une(0, 2);\nc.une(0, 3);\nc.une(0, 4);\nconsole.log(c.ramas(4));\nconsole.log(c.ramas(0));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
