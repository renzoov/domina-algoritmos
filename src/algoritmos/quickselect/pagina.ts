// Lección 21.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El 3.º y el 6.º menor de 6, 2, 8, 1, 7, 3 y 4",
  salida: "3 y 7",
  enPagina: {
    python: { llamada: "print(k_menor([6, 2, 8, 1, 7, 3, 4], 3))\nprint(k_menor([6, 2, 8, 1, 7, 3, 4], 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(kMenor([6, 2, 8, 1, 7, 3, 4], 3));\nconsole.log(kMenor([6, 2, 8, 1, 7, 3, 4], 6));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(kMenor([6, 2, 8, 1, 7, 3, 4], 3));\nconsole.log(kMenor([6, 2, 8, 1, 7, 3, 4], 6));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
