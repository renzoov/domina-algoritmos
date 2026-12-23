// Lección 25.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Borrar el 4 (cero hijos), el 10 (uno) y el 3 (dos)",
  salida: "1 6 7 8 13 14",
  enPagina: {
    python: { llamada: "raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))\nraiz = borrar(raiz, 4)\nprint(*en_orden(raiz))\nraiz = borrar(raiz, 10)\nprint(*en_orden(raiz))\nraiz = borrar(raiz, 3)\nprint(*en_orden(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "let raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nraiz = borrar(raiz, 4);\nconsole.log(enOrden(raiz).join(' '));\nraiz = borrar(raiz, 10);\nconsole.log(enOrden(raiz).join(' '));\nraiz = borrar(raiz, 3);\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let raiz: Nodo | null = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));\nraiz = borrar(raiz, 4);\nconsole.log(enOrden(raiz).join(' '));\nraiz = borrar(raiz, 10);\nconsole.log(enOrden(raiz).join(' '));\nraiz = borrar(raiz, 3);\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
