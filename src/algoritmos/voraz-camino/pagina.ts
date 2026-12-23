// Lección 44.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las monedas que recoge cada manera de bajar",
  salida: "16 la voraz y 29 la mejor",
  enPagina: {
    python: { llamada: "xs = [5, 9, 4, 1, 2, 3, 20]\nprint(voraz(xs))\nprint(mejor(xs, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [5, 9, 4, 1, 2, 3, 20];\nconsole.log(voraz(xs));\nconsole.log(mejor(xs, 0));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [5, 9, 4, 1, 2, 3, 20];\nconsole.log(voraz(xs));\nconsole.log(mejor(xs, 0));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
