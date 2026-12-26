// Lección 64.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El 8.º menor de una matriz con filas y columnas en orden",
  salida: "13",
  enPagina: {
    python: { llamada: "print(k_esimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(kEsimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(kEsimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
