// Lección 24.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un árbol de siete nodos con raíz 8",
  salida: "7 y 3",
  enPagina: {
    python: { llamada: "raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), None)), Nodo(10, None, Nodo(14)))\nprint(cuenta(raiz))\nprint(altura(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));\nconsole.log(cuenta(raiz));\nconsole.log(altura(raiz));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));\nconsole.log(cuenta(raiz));\nconsole.log(altura(raiz));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
