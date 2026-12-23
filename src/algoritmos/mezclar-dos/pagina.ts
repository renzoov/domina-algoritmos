// Lección 20.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 2, 5, 8 y 1, 4, 6, 9",
  salida: "1 2 4 5 6 8 9",
  enPagina: {
    python: { llamada: "print(*mezclar([2, 5, 8], [1, 4, 6, 9]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(mezclar([2, 5, 8], [1, 4, 6, 9]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(mezclar([2, 5, 8], [1, 4, 6, 9]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
