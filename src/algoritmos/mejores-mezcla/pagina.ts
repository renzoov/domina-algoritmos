// Lección 64.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Mezclar 1, 4, 9 con 2, 3, 8 y con 5, 6, 7",
  salida: "1 2 3 4 5 6 7 8 9",
  enPagina: {
    python: { llamada: "print(*mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
