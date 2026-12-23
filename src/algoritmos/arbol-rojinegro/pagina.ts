// Lección 26.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Insertar del 1 al 7, en orden: cuántos negros hay en cada camino, y los valores",
  salida: "3 y 1 2 3 4 5 6 7",
  enPagina: {
    python: { llamada: "raiz = None\nraiz = insertar(raiz, 1)\nraiz = insertar(raiz, 2)\nraiz = insertar(raiz, 3)\nraiz = insertar(raiz, 4)\nraiz = insertar(raiz, 5)\nraiz = insertar(raiz, 6)\nraiz = insertar(raiz, 7)\nprint(negros(raiz))\nprint(*en_orden(raiz))", funcion: '', plantilla: '' },
    javascript: { llamada: "let raiz = null;\nraiz = insertar(raiz, 1);\nraiz = insertar(raiz, 2);\nraiz = insertar(raiz, 3);\nraiz = insertar(raiz, 4);\nraiz = insertar(raiz, 5);\nraiz = insertar(raiz, 6);\nraiz = insertar(raiz, 7);\nconsole.log(negros(raiz));\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let raiz: Nodo | null = null;\nraiz = insertar(raiz, 1);\nraiz = insertar(raiz, 2);\nraiz = insertar(raiz, 3);\nraiz = insertar(raiz, 4);\nraiz = insertar(raiz, 5);\nraiz = insertar(raiz, 6);\nraiz = insertar(raiz, 7);\nconsole.log(negros(raiz));\nconsole.log(enOrden(raiz).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
