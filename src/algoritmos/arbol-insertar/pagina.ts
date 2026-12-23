// Lección 25.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Insertar 8, 3, 10, 1, 6 y otra vez el 3, y leer el árbol en orden",
  salida: "1 3 6 8 10",
  enPagina: {
    python: { llamada: "raiz = None\nraiz = insertar(raiz, 8)\nraiz = insertar(raiz, 3)\nraiz = insertar(raiz, 10)\nraiz = insertar(raiz, 1)\nraiz = insertar(raiz, 6)\nraiz = insertar(raiz, 3)\nprint(*en_orden(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "let raiz = null;\nraiz = insertar(raiz, 8);\nraiz = insertar(raiz, 3);\nraiz = insertar(raiz, 10);\nraiz = insertar(raiz, 1);\nraiz = insertar(raiz, 6);\nraiz = insertar(raiz, 3);\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let raiz: Nodo | null = null;\nraiz = insertar(raiz, 8);\nraiz = insertar(raiz, 3);\nraiz = insertar(raiz, 10);\nraiz = insertar(raiz, 1);\nraiz = insertar(raiz, 6);\nraiz = insertar(raiz, 3);\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
