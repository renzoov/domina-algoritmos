// Lección 41.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El equipo de cada nodo en el primer grafo del dibujo",
  salida: "0 1 0 1 0 1",
  enPagina: {
    python: { llamada: "g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]\nprint(*equipos(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];\nconsole.log(equipos(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];\nconsole.log(equipos(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
