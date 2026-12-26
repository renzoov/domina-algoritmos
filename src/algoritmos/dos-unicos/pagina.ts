// Lección 56.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Quitar los repetidos de 1, 1, 2, 2, 2, 5 sin otra lista",
  salida: "3\n1 2 5",
  enPagina: {
    python: { llamada: "xs = [1, 1, 2, 2, 2, 5]\nn = unicos(xs)\nprint(n)\nprint(*xs[:n])", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [1, 1, 2, 2, 2, 5], n = unicos(xs);\nconsole.log(n);\nconsole.log(xs.slice(0, n).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [1, 1, 2, 2, 2, 5], n = unicos(xs);\nconsole.log(n);\nconsole.log(xs.slice(0, n).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
