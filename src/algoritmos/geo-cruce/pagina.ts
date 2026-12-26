// Lección 68.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Tres parejas de segmentos: en cruz, separados y tocándose en una punta",
  salida: "si no si",
  enPagina: {
    python: { llamada: "casos = [((0, 0), (6, 4), (1, 4), (5, 0)), ((0, 0), (2, 4), (3, 0), (6, 1)), ((0, 0), (4, 2), (4, 2), (6, 0))]\nprint(*[\"si\" if se_cruzan(*x) else \"no\" for x in casos])", funcion: '', plantilla: '' },
    javascript: { llamada: "const casos = [[[0, 0], [6, 4], [1, 4], [5, 0]], [[0, 0], [2, 4], [3, 0], [6, 1]], [[0, 0], [4, 2], [4, 2], [6, 0]]];\nconsole.log(casos.map((x) => (seCruzan(...x) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const casos: [Punto, Punto, Punto, Punto][] = [[[0, 0], [6, 4], [1, 4], [5, 0]], [[0, 0], [2, 4], [3, 0], [6, 1]], [[0, 0], [4, 2], [4, 2], [6, 0]]];\nconsole.log(casos.map((x) => (seCruzan(...x) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
