// Lección 24.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un árbol de siete nodos con raíz 4, de las dos formas",
  salida: "1 2 3 4 5 6 7 y 1 2 3 4 5 6 7",
  enPagina: {
    python: { llamada: "raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))\nprint(*inorden(raiz))\nprint(*con_pila(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(inorden(raiz).join(' '));\nconsole.log(conPila(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(inorden(raiz).join(' '));\nconsole.log(conPila(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
