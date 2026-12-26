// Lección 62.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que se ve de un árbol mirándolo desde la derecha",
  salida: "1 3 5 6",
  enPagina: {
    python: { llamada: "print(*desde_la_derecha(Nodo(1, Nodo(2, None, Nodo(5, Nodo(6))), Nodo(3))))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3))).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3))).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
