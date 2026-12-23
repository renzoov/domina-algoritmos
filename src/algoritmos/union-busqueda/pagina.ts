// Lección 31.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 6 elementos, unir 0 y 1, 1 y 2, y 0 y 2; después, el tamaño del grupo del 2 y cuántos grupos hay",
  salida: "si, si, no, 3 y 4",
  enPagina: {
    python: { llamada: "c = Conjuntos(6)\nprint(\"si\" if c.une(0, 1) else \"no\")\nprint(\"si\" if c.une(1, 2) else \"no\")\nprint(\"si\" if c.une(0, 2) else \"no\")\nprint(c.tamano(2))\nprint(c.cuantos)", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new Conjuntos(6);\nconsole.log(c.une(0, 1) ? 'si' : 'no');\nconsole.log(c.une(1, 2) ? 'si' : 'no');\nconsole.log(c.une(0, 2) ? 'si' : 'no');\nconsole.log(c.tamano(2));\nconsole.log(c.cuantos);", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new Conjuntos(6);\nconsole.log(c.une(0, 1) ? 'si' : 'no');\nconsole.log(c.une(1, 2) ? 'si' : 'no');\nconsole.log(c.une(0, 2) ? 'si' : 'no');\nconsole.log(c.tamano(2));\nconsole.log(c.cuantos);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
