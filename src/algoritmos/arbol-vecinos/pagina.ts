// Lección 25.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El mínimo, el siguiente del 8 y el anterior al 8 en el árbol del dibujo",
  salida: "1 y 10 y 7",
  enPagina: {
    python: { llamada: "raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))\nprint(minimo(raiz))\nprint(sucesor(raiz, 8))\nprint(predecesor(raiz, 8))", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nconsole.log(minimo(raiz));\nconsole.log(sucesor(raiz, 8));\nconsole.log(predecesor(raiz, 8));", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nconsole.log(minimo(raiz));\nconsole.log(sucesor(raiz, 8));\nconsole.log(predecesor(raiz, 8));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
