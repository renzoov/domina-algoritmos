// Lección 44.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las charlas elegidas del dibujo",
  salida: "1-4 4-8 8-12",
  enPagina: {
    python: { llamada: "xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]]\nprint(*elige(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];\nconsole.log(elige(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];\nconsole.log(elige(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
