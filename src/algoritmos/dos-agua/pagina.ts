// Lección 56.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mayor cantidad de agua entre dos paredes de 3, 7, 2, 5, 4, 6, 1",
  salida: "24",
  enPagina: {
    python: { llamada: "print(mas_agua([3, 7, 2, 5, 4, 6, 1]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masAgua([3, 7, 2, 5, 4, 6, 1]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masAgua([3, 7, 2, 5, 4, 6, 1]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
