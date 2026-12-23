// Lección 25.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Buscar el 7 y el 5 en el árbol del dibujo, de las dos formas",
  salida: "si y no y si y no",
  enPagina: {
    python: { llamada: "raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))\nprint(\"si\" if esta(raiz, 7) else \"no\")\nprint(\"si\" if esta(raiz, 5) else \"no\")\nprint(\"si\" if esta_recursivo(raiz, 7) else \"no\")\nprint(\"si\" if esta_recursivo(raiz, 5) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nconsole.log(esta(raiz, 7) ? 'si' : 'no');\nconsole.log(esta(raiz, 5) ? 'si' : 'no');\nconsole.log(estaRecursivo(raiz, 7) ? 'si' : 'no');\nconsole.log(estaRecursivo(raiz, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nconsole.log(esta(raiz, 7) ? 'si' : 'no');\nconsole.log(esta(raiz, 5) ? 'si' : 'no');\nconsole.log(estaRecursivo(raiz, 7) ? 'si' : 'no');\nconsole.log(estaRecursivo(raiz, 5) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
