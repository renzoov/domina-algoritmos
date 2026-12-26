// Lección 66.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una cola que dice su mínimo: entran 5, 3 y 4; mínimo; salen dos; mínimo",
  salida: "3\n5 3\n4",
  enPagina: {
    python: { llamada: "c = ColaMin()\nfor x in (5, 3, 4):\n    c.poner(x)\nprint(c.minimo())\nprint(c.quitar(), c.quitar())\nprint(c.minimo())", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new ColaMin();\nfor (const x of [5, 3, 4]) c.poner(x);\nconsole.log(c.minimo());\nconsole.log(c.quitar(), c.quitar());\nconsole.log(c.minimo());", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new ColaMin();\nfor (const x of [5, 3, 4]) c.poner(x);\nconsole.log(c.minimo());\nconsole.log(c.quitar(), c.quitar());\nconsole.log(c.minimo());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
