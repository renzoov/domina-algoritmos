// Lección 73.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Parejas cuya suma es múltiplo de 5, con 8 números y con 200.000",
  salida: "7\n3999980000",
  enPagina: {
    python: { llamada: "print(pares([3, 1, 4, 1, 5, 9, 2, 6], 5))\nprint(pares(range(1, 200001), 5))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(pares([3, 1, 4, 1, 5, 9, 2, 6], 5));\nconsole.log(pares(Array.from({ length: 200000 }, (_, i) => i + 1), 5));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(pares([3, 1, 4, 1, 5, 9, 2, 6], 5));\nconsole.log(pares(Array.from({ length: 200000 }, (_, i) => i + 1), 5));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
