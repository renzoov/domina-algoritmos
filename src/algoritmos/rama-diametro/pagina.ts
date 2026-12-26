// Lección 62.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El camino más largo entre dos nodos de un árbol, en ramas",
  salida: "4",
  enPagina: {
    python: { llamada: "print(diametro(Nodo(1, Nodo(2, Nodo(4, Nodo(6)), Nodo(5, None, Nodo(7))))))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6)), new Nodo(5, null, new Nodo(7))))));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6)), new Nodo(5, null, new Nodo(7))))));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
