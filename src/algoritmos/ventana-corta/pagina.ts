// Lección 57.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El tramo más corto de 1, 4, 2, 5, 1, 3 que llega a 7, y el que llega a 100",
  salida: "2\n0",
  enPagina: {
    python: { llamada: "print(mas_corto([1, 4, 2, 5, 1, 3], 7))\nprint(mas_corto([1, 4, 2, 5, 1, 3], 100))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masCorto([1, 4, 2, 5, 1, 3], 7));\nconsole.log(masCorto([1, 4, 2, 5, 1, 3], 100));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masCorto([1, 4, 2, 5, 1, 3], 7));\nconsole.log(masCorto([1, 4, 2, 5, 1, 3], 100));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
