// Lección 63.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cinco ciudades y cuatro cables: grupos que hay y cables que mover",
  salida: "2 1",
  enPagina: {
    python: { llamada: "cables = [(0, 1), (1, 2), (0, 2), (3, 4)]\nprint(grupos(5, cables), mover(5, cables))", funcion: '', plantilla: '' },
    javascript: { llamada: "const cables = [[0, 1], [1, 2], [0, 2], [3, 4]];\nconsole.log(grupos(5, cables), mover(5, cables));", funcion: '', plantilla: '' },
    typescript: { llamada: "const cables: [number, number][] = [[0, 1], [1, 2], [0, 2], [3, 4]];\nconsole.log(grupos(5, cables), mover(5, cables));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
