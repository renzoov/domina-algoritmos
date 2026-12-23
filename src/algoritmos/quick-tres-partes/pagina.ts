// Lección 21.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 4, 1, 4, 7, 4, 2 y 6",
  salida: "1 2 4 4 4 6 7",
  enPagina: {
    python: { llamada: "lista = [4, 1, 4, 7, 4, 2, 6]\nordenar(lista)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [4, 1, 4, 7, 4, 2, 6];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [4, 1, 4, 7, 4, 2, 6];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
