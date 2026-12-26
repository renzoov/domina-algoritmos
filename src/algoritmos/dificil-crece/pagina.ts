// Lección 70.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El mayor n que cabe en mil millones de pasos, y en mil veces más, para n², n³, 2ⁿ y n!",
  salida: "31622 1000 29 12\n1000000 10000 39 14",
  enPagina: {
    python: { llamada: "print(*[mayor(c, 10**9) for c in costes])\nprint(*[mayor(c, 10**12) for c in costes])", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(costes.map((c) => mayor(c, 1e9)).join(' '));\nconsole.log(costes.map((c) => mayor(c, 1e12)).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(costes.map((c) => mayor(c, 1e9)).join(' '));\nconsole.log(costes.map((c) => mayor(c, 1e12)).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
