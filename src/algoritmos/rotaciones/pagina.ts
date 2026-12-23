// Lección 26.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El preorden antes, después de rotar a la derecha y después de deshacerlo",
  salida: "6 4 2 5 7 y 4 2 6 5 7 y 6 4 2 5 7",
  enPagina: {
    python: { llamada: "raiz = Nodo(6, Nodo(4, Nodo(2), Nodo(5)), Nodo(7))\nprint(*preorden(raiz))\nraiz = rotar_derecha(raiz)\nprint(*preorden(raiz))\nraiz = rotar_izquierda(raiz)\nprint(*preorden(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "let raiz = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));\nconsole.log(preorden(raiz).join(' '));\nraiz = rotarDerecha(raiz);\nconsole.log(preorden(raiz).join(' '));\nraiz = rotarIzquierda(raiz);\nconsole.log(preorden(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let raiz: Nodo | null = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));\nconsole.log(preorden(raiz).join(' '));\nraiz = rotarDerecha(raiz);\nconsole.log(preorden(raiz).join(' '));\nraiz = rotarIzquierda(raiz);\nconsole.log(preorden(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
