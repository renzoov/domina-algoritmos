// Lección 50.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Fibonacci de 10, y de mil millones módulo 1000000007",
  salida: "55 y 21",
  enPagina: {
    python: { llamada: "print(fibonacci(10))\nprint(fibonacci(1000000000))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(fibonacci(10));\nconsole.log(fibonacci(1000000000));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(fibonacci(10));\nconsole.log(fibonacci(1000000000));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
