// Lección 29.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Insertar del 1 al 10 en un árbol B con 3 claves por nodo como mucho",
  salida: "2 niveles; el 7 está y el 11 no",
  enPagina: {
    python: { llamada: "a = ArbolB(3)\na.insertar_todos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])\nprint(a.niveles())\nprint(\"si\" if a.esta(7) else \"no\")\nprint(\"si\" if a.esta(11) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = new ArbolB(3);\na.insertarTodos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);\nconsole.log(a.niveles());\nconsole.log(a.esta(7) ? 'si' : 'no');\nconsole.log(a.esta(11) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = new ArbolB(3);\na.insertarTodos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);\nconsole.log(a.niveles());\nconsole.log(a.esta(7) ? 'si' : 'no');\nconsole.log(a.esta(11) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
