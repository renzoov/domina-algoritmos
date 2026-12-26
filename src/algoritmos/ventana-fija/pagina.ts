// Lección 57.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mayor suma de 3 seguidos en 2, 1, 5, 1, 3, 2",
  salida: "9",
  enPagina: {
    python: { llamada: "print(mejor_suma([2, 1, 5, 1, 3, 2], 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(mejorSuma([2, 1, 5, 1, 3, 2], 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(mejorSuma([2, 1, 5, 1, 3, 2], 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
