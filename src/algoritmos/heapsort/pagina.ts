// Lección 27.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ordenar 5 9 3 7 1 8",
  salida: "1 3 5 7 8 9",
  enPagina: {
    python: { llamada: "xs = [5, 9, 3, 7, 1, 8]\nheapsort(xs)\nprint(*xs)", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [5, 9, 3, 7, 1, 8];\nheapsort(xs);\nconsole.log(xs.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [5, 9, 3, 7, 1, 8];\nheapsort(xs);\nconsole.log(xs.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
