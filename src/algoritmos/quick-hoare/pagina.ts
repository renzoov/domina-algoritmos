// Lección 21.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 6, 2, 8, 4, 7, 3 y 1",
  salida: "1 2 3 4 6 7 8",
  enPagina: {
    python: { llamada: "lista = [6, 2, 8, 4, 7, 3, 1]\nordenar(lista)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [6, 2, 8, 4, 7, 3, 1];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [6, 2, 8, 4, 7, 3, 1];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
