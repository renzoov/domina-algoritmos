// Lección 30.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El mínimo de las posiciones 0 a 3, 1 a 6 y 2 a 3 de 5 2 4 7 1 3 6",
  salida: "2, 1 y 4",
  enPagina: {
    python: { llamada: "t = TablaDispersa([5, 2, 4, 7, 1, 3, 6])\nprint(t.minimo(0, 3))\nprint(t.minimo(1, 6))\nprint(t.minimo(2, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new TablaDispersa([5, 2, 4, 7, 1, 3, 6]);\nconsole.log(t.minimo(0, 3));\nconsole.log(t.minimo(1, 6));\nconsole.log(t.minimo(2, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new TablaDispersa([5, 2, 4, 7, 1, 3, 6]);\nconsole.log(t.minimo(0, 3));\nconsole.log(t.minimo(1, 6));\nconsole.log(t.minimo(2, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
