// Lección 20.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 5, 2, 4, 1 y 3, y con 1, 2 y 3",
  salida: "7 y 0",
  enPagina: {
    python: { llamada: "print(contar([5, 2, 4, 1, 3])[1])\nprint(contar([1, 2, 3])[1])", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(contar([5, 2, 4, 1, 3]).total);\nconsole.log(contar([1, 2, 3]).total);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(contar([5, 2, 4, 1, 3]).total);\nconsole.log(contar([1, 2, 3]).total);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
