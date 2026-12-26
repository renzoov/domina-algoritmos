// Lección 57.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El tramo más largo de 3, 1, 2, 1, 4, 1, 1 que no pasa de 7",
  salida: "4",
  enPagina: {
    python: { llamada: "print(mas_largo([3, 1, 2, 1, 4, 1, 1], 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masLargo([3, 1, 2, 1, 4, 1, 1], 7));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masLargo([3, 1, 2, 1, 4, 1, 1], 7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
