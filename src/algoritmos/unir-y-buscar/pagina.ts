// Lección 31.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Unir 0 con 1, 2 con 3 y 1 con 3, y preguntar por 0 y 2, y por 0 y 5",
  salida: "si y no",
  enPagina: {
    python: { llamada: "c = Conjuntos(6)\nc.une(0, 1)\nc.une(2, 3)\nc.une(1, 3)\nprint(\"si\" if c.juntos(0, 2) else \"no\")\nprint(\"si\" if c.juntos(0, 5) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new Conjuntos(6);\nc.une(0, 1);\nc.une(2, 3);\nc.une(1, 3);\nconsole.log(c.juntos(0, 2) ? 'si' : 'no');\nconsole.log(c.juntos(0, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new Conjuntos(6);\nc.une(0, 1);\nc.une(2, 3);\nc.une(1, 3);\nconsole.log(c.juntos(0, 2) ? 'si' : 'no');\nconsole.log(c.juntos(0, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
