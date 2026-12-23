// Lección 30.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Sumar las posiciones 2 a 5 y las 0 a 7 de 3 1 4 1 5 9 2 6",
  salida: "19 y 31",
  enPagina: {
    python: { llamada: "s = SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6])\nprint(s.suma(2, 5))\nprint(s.suma(0, 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const s = new SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(s.suma(2, 5));\nconsole.log(s.suma(0, 7));", funcion: '', plantilla: '' },
    typescript: { llamada: "const s = new SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(s.suma(2, 5));\nconsole.log(s.suma(0, 7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
