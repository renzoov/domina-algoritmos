// Lección 24.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El recorrido y la suma de un árbol de siete nodos con raíz 4",
  salida: "1 3 2 5 7 6 4 y 28",
  enPagina: {
    python: { llamada: "raiz = Nodo(4, Nodo(2, Nodo(1), Nodo(3)), Nodo(6, Nodo(5), Nodo(7)))\nprint(*postorden(raiz))\nprint(suma(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(postorden(raiz).join(' '));\nconsole.log(suma(raiz));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));\nconsole.log(postorden(raiz).join(' '));\nconsole.log(suma(raiz));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
