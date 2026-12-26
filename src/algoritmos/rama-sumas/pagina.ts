// Lección 62.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos caminos hacia abajo suman 8",
  salida: "3",
  enPagina: {
    python: { llamada: "print(caminos(Nodo(10, Nodo(5, Nodo(3, Nodo(3), Nodo(-2)), Nodo(2, None, Nodo(1))), Nodo(-3, None, Nodo(11))), 8))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3), new Nodo(-2)), new Nodo(2, null, new Nodo(1))), new Nodo(-3, null, new Nodo(11))), 8));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3), new Nodo(-2)), new Nodo(2, null, new Nodo(1))), new Nodo(-3, null, new Nodo(11))), 8));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
