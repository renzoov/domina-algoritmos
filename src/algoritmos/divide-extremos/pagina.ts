// Lección 43.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El menor y el mayor de 7, 2, 9, 4, 1, 8, 6 y 3",
  salida: "1 9",
  enPagina: {
    python: { llamada: "xs = [7, 2, 9, 4, 1, 8, 6, 3]\nprint(*extremos(xs, 0, 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [7, 2, 9, 4, 1, 8, 6, 3];\nconsole.log(extremos(xs, 0, 7).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [7, 2, 9, 4, 1, 8, 6, 3];\nconsole.log(extremos(xs, 0, 7).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
