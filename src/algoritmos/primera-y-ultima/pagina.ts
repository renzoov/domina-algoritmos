// Lección 18.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 1, 3, 3, 3, 3, 5, 8 y 9, buscando el 3",
  salida: "1 y 4",
  enPagina: {
    python: { llamada: "lista = [1, 3, 3, 3, 3, 5, 8, 9]\nprint(primera(lista, 3))\nprint(ultima(lista, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [1, 3, 3, 3, 3, 5, 8, 9];\nconsole.log(primera(lista, 3));\nconsole.log(ultima(lista, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [1, 3, 3, 3, 3, 5, 8, 9];\nconsole.log(primera(lista, 3));\nconsole.log(ultima(lista, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
