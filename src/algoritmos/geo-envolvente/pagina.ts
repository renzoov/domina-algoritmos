// Lección 68.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La valla más corta alrededor de siete puntos",
  salida: "0,1 2,0 6,1 5,4 1,4",
  enPagina: {
    python: { llamada: "r = envolvente([(0, 1), (1, 4), (2, 0), (2, 2), (4, 2), (5, 4), (6, 1)])\nprint(*[f\"{x},{y}\" for x, y in r])", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(envolvente([[0, 1], [1, 4], [2, 0], [2, 2], [4, 2], [5, 4], [6, 1]]).map((p) => p.join(',')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(envolvente([[0, 1], [1, 4], [2, 0], [2, 2], [4, 2], [5, 4], [6, 1]]).map((p) => p.join(',')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
