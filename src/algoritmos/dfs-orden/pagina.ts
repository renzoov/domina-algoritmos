// Lección 35.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Recorrer el grafo del dibujo desde el 0, de las dos maneras",
  salida: "0 2 3 4 1 6 5, dos veces",
  enPagina: {
    python: { llamada: "g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]\nprint(*dfs(g, 0))\nprint(*dfs_pila(g, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(dfs(g, 0).join(' '));\nconsole.log(dfsPila(g, 0).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];\nconsole.log(dfs(g, 0).join(' '));\nconsole.log(dfsPila(g, 0).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
