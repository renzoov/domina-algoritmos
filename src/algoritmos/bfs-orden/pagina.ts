// Lección 34.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Recorrer el grafo del dibujo desde el 0",
  salida: "0 2 4 3 1 5 6",
  enPagina: {
    python: { llamada: "g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]\nprint(*bfs(g, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(bfs(g, 0).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(bfs(g, 0).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
