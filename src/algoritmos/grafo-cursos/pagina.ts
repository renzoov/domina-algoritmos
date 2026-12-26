// Lección 63.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Hace falta el curso 0 para el 4? ¿Y el 2 para el 4?",
  salida: "si no",
  enPagina: {
    python: { llamada: "p = necesarios(5, [(0, 1), (1, 3), (0, 2), (3, 4)])\nprint(*[\"si\" if a in p[b] else \"no\" for a, b in ((0, 4), (2, 4))])", funcion: '', plantilla: '' },
    javascript: { llamada: "const p = necesarios(5, [[0, 1], [1, 3], [0, 2], [3, 4]]);\nconsole.log([[0, 4], [2, 4]].map(([a, b]) => (p[b].has(a) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const p = necesarios(5, [[0, 1], [1, 3], [0, 2], [3, 4]])!;\nconsole.log([[0, 4], [2, 4]].map(([a, b]) => (p[b].has(a) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
