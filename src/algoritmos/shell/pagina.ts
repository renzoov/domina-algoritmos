// Lección 19.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 8, 5, 3, 7, 1, 6, 2 y 4",
  salida: "1 2 3 4 5 6 7 8",
  enPagina: {
    python: { llamada: "lista = [8, 5, 3, 7, 1, 6, 2, 4]\nordenar(lista)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [8, 5, 3, 7, 1, 6, 2, 4];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [8, 5, 3, 7, 1, 6, 2, 4];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
