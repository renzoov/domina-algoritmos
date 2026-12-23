// Lección 17.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con una lista, una pila, una cola, un conjunto y un mapa",
  salida: "2 4 5 9, 2, 1, 3 y 2",
  enPagina: {
    python: { llamada: "print(*lista)\nprint(cima)\nprint(primero)\nprint(distintos)\nprint(veces)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(lista.join(' '));\nconsole.log(cima);\nconsole.log(primero);\nconsole.log(distintos);\nconsole.log(veces);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(lista.join(' '));\nconsole.log(cima);\nconsole.log(primero);\nconsole.log(distintos);\nconsole.log(veces);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
