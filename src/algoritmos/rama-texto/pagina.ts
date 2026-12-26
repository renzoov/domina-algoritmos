// Lección 62.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un árbol escrito como texto, y vuelto a escribir después de leerlo",
  salida: "1 2 - - 3 4 - - 5 - -\n1 2 - - 3 4 - - 5 - -",
  enPagina: {
    python: { llamada: "texto = escribe(Nodo(1, Nodo(2), Nodo(3, Nodo(4), Nodo(5))))\nprint(texto)\nprint(escribe(lee(texto)))", funcion: '', plantilla: '' },
    javascript: { llamada: "const texto = escribe(new Nodo(1, new Nodo(2), new Nodo(3, new Nodo(4), new Nodo(5))));\nconsole.log(texto);\nconsole.log(escribe(lee(texto)));", funcion: '', plantilla: '' },
    typescript: { llamada: "const texto = escribe(new Nodo(1, new Nodo(2), new Nodo(3, new Nodo(4), new Nodo(5))));\nconsole.log(texto);\nconsole.log(escribe(lee(texto)));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
