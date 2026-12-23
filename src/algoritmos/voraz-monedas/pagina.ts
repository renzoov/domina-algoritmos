// Lección 44.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "88 con monedas normales, y 6 con monedas de 4, 3 y 1",
  salida: "50 20 10 5 2 1, y después 4 1 1",
  enPagina: {
    python: { llamada: "xs = [50, 20, 10, 5, 2, 1]\nys = [4, 3, 1]\nprint(*cambio(xs, 88))\nprint(*cambio(ys, 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [50, 20, 10, 5, 2, 1];\nconst ys = [4, 3, 1];\nconsole.log(cambio(xs, 88).join(' '));\nconsole.log(cambio(ys, 6).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [50, 20, 10, 5, 2, 1];\nconst ys = [4, 3, 1];\nconsole.log(cambio(xs, 88).join(' '));\nconsole.log(cambio(ys, 6).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
