// Lección 44.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los ratos ocupados del dibujo, unidos",
  salida: "1-6 8-12 14-16",
  enPagina: {
    python: { llamada: "xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]]\nprint(*une(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]];\nconsole.log(une(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]];\nconsole.log(une(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
