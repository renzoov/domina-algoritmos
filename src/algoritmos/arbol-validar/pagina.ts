// Lección 25.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un árbol con un 9 mal puesto, con la versión que falla y la correcta",
  salida: "si y no",
  enPagina: {
    python: { llamada: "raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(9)), Nodo(10, None, Nodo(14)))\nprint(\"si\" if solo_hijos(raiz) else \"no\")\nprint(\"si\" if valido(raiz) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));\nconsole.log(soloHijos(raiz) ? 'si' : 'no');\nconsole.log(valido(raiz) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));\nconsole.log(soloHijos(raiz) ? 'si' : 'no');\nconsole.log(valido(raiz) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
