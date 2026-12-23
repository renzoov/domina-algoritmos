// Lección 18.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 2, 5, 9, 14, 17, 11, 6 y 3",
  salida: "4",
  enPagina: {
    python: { llamada: "print(cima([2, 5, 9, 14, 17, 11, 6, 3]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cima([2, 5, 9, 14, 17, 11, 6, 3]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cima([2, 5, 9, 14, 17, 11, 6, 3]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
