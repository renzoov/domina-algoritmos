// Lección 19.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 5, 2, 4, 1 y 3",
  salida: "1 2 3 4 5",
  enPagina: {
    python: { llamada: "lista = [5, 2, 4, 1, 3]\nordenar(lista)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [5, 2, 4, 1, 3];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [5, 2, 4, 1, 3];\nordenar(lista);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
