// Lección 63.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuánto tarda un aviso en llegar del 0 a todos",
  salida: "4",
  enPagina: {
    python: { llamada: "print(llega_a_todos(4, [(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 1)], 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(llegaATodos(4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 1]], 0));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(llegaATodos(4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 1]], 0));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
