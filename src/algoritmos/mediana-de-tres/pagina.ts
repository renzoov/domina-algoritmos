// Lección 21.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 9, 2, 5, 7 y 4, y con 1, 2, 3, 4 y 5",
  salida: "2 y 2: el 5 y el 3",
  enPagina: {
    python: { llamada: "print(elegir([9, 2, 5, 7, 4]))\nprint(elegir([1, 2, 3, 4, 5]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(elegir([9, 2, 5, 7, 4]));\nconsole.log(elegir([1, 2, 3, 4, 5]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(elegir([9, 2, 5, 7, 4]));\nconsole.log(elegir([1, 2, 3, 4, 5]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
