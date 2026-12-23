// Lección 35.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con el árbol del dibujo: ¿el 4 cuelga del 1? ¿Y del 2? ¿Y el 5, del 0?",
  salida: "si, no y si",
  enPagina: {
    python: { llamada: "g = [[1, 2], [3, 4], [5], [], [], []]\nt = Tiempos(g)\nprint(\"si\" if t.dentro(1, 4) else \"no\")\nprint(\"si\" if t.dentro(2, 4) else \"no\")\nprint(\"si\" if t.dentro(0, 5) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2], [3, 4], [5], [], [], []];\nconst t = new Tiempos(g);\nconsole.log(t.dentro(1, 4) ? 'si' : 'no');\nconsole.log(t.dentro(2, 4) ? 'si' : 'no');\nconsole.log(t.dentro(0, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2], [3, 4], [5], [], [], []];\nconst t = new Tiempos(g);\nconsole.log(t.dentro(1, 4) ? 'si' : 'no');\nconsole.log(t.dentro(2, 4) ? 'si' : 'no');\nconsole.log(t.dentro(0, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
