// Lección 46.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "fib(6) y fib(50), con memoria",
  salida: "8 y 12586269025",
  enPagina: {
    python: { llamada: "print(fib(6))\nprint(fib(50))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(fib(6));\nconsole.log(fib(50));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(fib(6));\nconsole.log(fib(50));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
