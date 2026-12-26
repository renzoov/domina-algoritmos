// Lección 70.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las mismas calles. ¿Bastan 2 cámaras? ¿Y 3?",
  salida: "no si",
  enPagina: {
    python: { llamada: "calles = [(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)]\nprint(*[\"si\" if bastan(calles, k) else \"no\" for k in (2, 3)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];\nconsole.log([2, 3].map((k) => (bastan(calles, k) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];\nconsole.log([2, 3].map((k) => (bastan(calles, k) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
