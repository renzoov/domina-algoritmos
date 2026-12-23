// Lección 22.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 3, 0, 2, 3, 0 y 5",
  salida: "0 0 2 3 3 5",
  enPagina: {
    python: { llamada: "print(*ordenar([3, 0, 2, 3, 0, 5]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ordenar([3, 0, 2, 3, 0, 5]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ordenar([3, 0, 2, 3, 0, 5]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
