// Lección 46.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas veces se pide fib(0), fib(1)… fib(6) para calcular fib(6)",
  salida: "5 8 5 3 2 1 1",
  enPagina: {
    python: { llamada: "print(*veces(6))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(veces(6).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(veces(6).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
