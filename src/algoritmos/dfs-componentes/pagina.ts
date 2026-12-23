// Lección 35.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El número de grupo de cada nodo, con los nueve nodos del dibujo",
  salida: "0 0 0 0 1 1 1 2 3",
  enPagina: {
    python: { llamada: "g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []]\nprint(*componentes(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []];\nconsole.log(componentes(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []];\nconsole.log(componentes(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
