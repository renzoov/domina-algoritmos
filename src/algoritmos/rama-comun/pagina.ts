// Lección 62.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El ancestro común más bajo de 7 y 6, de 5 y 4, y de 7 y 8",
  salida: "5 5 3",
  enPagina: {
    python: { llamada: "raiz = Nodo(3, Nodo(5, Nodo(6), Nodo(2, Nodo(7), Nodo(4))), Nodo(1, Nodo(0), Nodo(8)))\nprint(*[comun(raiz, a, b).valor for a, b in ((7, 6), (5, 4), (7, 8))])", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(3, new Nodo(5, new Nodo(6), new Nodo(2, new Nodo(7), new Nodo(4))), new Nodo(1, new Nodo(0), new Nodo(8)));\nconsole.log([[7, 6], [5, 4], [7, 8]].map(([a, b]) => comun(raiz, a, b).valor).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(3, new Nodo(5, new Nodo(6), new Nodo(2, new Nodo(7), new Nodo(4))), new Nodo(1, new Nodo(0), new Nodo(8)));\nconsole.log([[7, 6], [5, 4], [7, 8]].map(([a, b]) => comun(raiz, a, b)!.valor).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
