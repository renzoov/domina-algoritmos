// Lección 24.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un árbol de siete nodos con raíz 4",
  salida: "4 2 6 1 3 5 7",
  enPagina: {
    python: { llamada: "raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))\nprint(*por_niveles(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(porNiveles(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(porNiveles(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
