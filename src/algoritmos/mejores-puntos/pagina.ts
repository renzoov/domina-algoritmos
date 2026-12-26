// Lección 64.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los 2 puntos más cercanos al centro, entre (3,3), (5,-1), (-2,4), (1,1) y (0,-3)",
  salida: "0,-3 1,1",
  enPagina: {
    python: { llamada: "print(*[f\"{x},{y}\" for x, y in sorted(cercanos([(3, 3), (5, -1), (-2, 4), (1, 1), (0, -3)], 2))])", funcion: '', plantilla: '' },
    javascript: { llamada: "const r = cercanos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2);\nconsole.log(r.sort((a, b) => a[0] - b[0]).map((p) => p.join(',')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const r = cercanos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2);\nconsole.log(r.sort((a, b) => a[0] - b[0]).map((p) => p.join(',')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
