// Lección 20.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 6, 3, 8, 1, 7, 2, 5 y 4",
  salida: "1 2 3 4 5 6 7 8",
  enPagina: {
    python: { llamada: "print(*ordenar([6, 3, 8, 1, 7, 2, 5, 4]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ordenar([6, 3, 8, 1, 7, 2, 5, 4]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ordenar([6, 3, 8, 1, 7, 2, 5, 4]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
