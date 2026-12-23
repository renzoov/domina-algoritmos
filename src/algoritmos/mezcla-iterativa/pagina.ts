// Lección 20.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 6, 3, 8, 1 y 7",
  salida: "1 3 6 7 8",
  enPagina: {
    python: { llamada: "print(*ordenar([6, 3, 8, 1, 7]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ordenar([6, 3, 8, 1, 7]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ordenar([6, 3, 8, 1, 7]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
