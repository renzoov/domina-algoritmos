// Lección 27.9: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los 3 mayores de 5 2 9 4 7 1 8",
  salida: "7 8 9",
  enPagina: {
    python: { llamada: "print(*k_mayores([5, 2, 9, 4, 7, 1, 8], 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(kMayores([5, 2, 9, 4, 7, 1, 8], 3).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(kMayores([5, 2, 9, 4, 7, 1, 8], 3).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
