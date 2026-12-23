// Lección 21.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 6, 2, 8, 1, 7, 3 y 4",
  salida: "1 2 3 4 6 7 8",
  enPagina: {
    python: { llamada: "lista = [6, 2, 8, 1, 7, 3, 4]\nordenar(lista)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [6, 2, 8, 1, 7, 3, 4];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [6, 2, 8, 1, 7, 3, 4];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
