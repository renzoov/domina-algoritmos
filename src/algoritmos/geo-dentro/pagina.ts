// Lección 68.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Tres puntos y una figura con un entrante: en un brazo, en el entrante y fuera",
  salida: "si no no",
  enPagina: {
    python: { llamada: "u = [(0, 0), (6, 0), (6, 5), (4, 5), (4, 2), (2, 2), (2, 5), (0, 5)]\nprint(*[\"si\" if dentro(u, x, y) else \"no\" for x, y in [(1, 3), (3, 4), (7, 1)]])", funcion: '', plantilla: '' },
    javascript: { llamada: "const u = [[0, 0], [6, 0], [6, 5], [4, 5], [4, 2], [2, 2], [2, 5], [0, 5]];\nconsole.log([[1, 3], [3, 4], [7, 1]].map(([x, y]) => (dentro(u, x, y) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const u: [number, number][] = [[0, 0], [6, 0], [6, 5], [4, 5], [4, 2], [2, 2], [2, 5], [0, 5]];\nconsole.log([[1, 3], [3, 4], [7, 1]].map(([x, y]) => (dentro(u, x, y) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
