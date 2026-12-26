// Lección 72.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Diez cruces, numerados de menos a más importante. De 0 a 3: los kilómetros, y los cruces que mira cada lado",
  salida: "10\n6 5",
  enPagina: {
    python: { llamada: "calles = [(0, 5, 2), (5, 1, 3), (1, 7, 2), (7, 2, 4), (2, 8, 1), (8, 3, 3),\n          (3, 6, 2), (6, 4, 1), (5, 6, 9), (4, 9, 2), (9, 0, 5), (7, 8, 4)]\nd = prepara(10, calles)\na, b = sube(d, 0), sube(d, 3)\nprint(min(a[v] + b[v] for v in a if v in b))    # el mejor punto de encuentro\nprint(len(a), len(b))", funcion: '', plantilla: '' },
    javascript: { llamada: "const d = prepara(10, [[0, 5, 2], [5, 1, 3], [1, 7, 2], [7, 2, 4], [2, 8, 1], [8, 3, 3],\n  [3, 6, 2], [6, 4, 1], [5, 6, 9], [4, 9, 2], [9, 0, 5], [7, 8, 4]]);\nconst a = sube(d, 0), b = sube(d, 3);\nconsole.log(Math.min(...[...a].filter(([v]) => b.has(v)).map(([v, km]) => km + b.get(v)))); // el mejor encuentro\nconsole.log(a.size, b.size);", funcion: '', plantilla: '' },
    typescript: { llamada: "const d = prepara(10, [[0, 5, 2], [5, 1, 3], [1, 7, 2], [7, 2, 4], [2, 8, 1], [8, 3, 3],\n  [3, 6, 2], [6, 4, 1], [5, 6, 9], [4, 9, 2], [9, 0, 5], [7, 8, 4]]);\nconst a = sube(d, 0), b = sube(d, 3);\nconsole.log(Math.min(...[...a].filter(([v]) => b.has(v)).map(([v, km]) => km + b.get(v)!))); // el mejor encuentro\nconsole.log(a.size, b.size);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
