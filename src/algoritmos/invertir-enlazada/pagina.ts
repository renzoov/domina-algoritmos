// Lección 13.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 7 3 9 5",
  salida: "5 9 3 7",
  enPagina: {
    python: { llamada: "nodo = invertir(Nodo(7, Nodo(3, Nodo(9, Nodo(5)))))\nwhile nodo is not None:\n    print(nodo.valor)\n    nodo = nodo.siguiente", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = { valor: 7, siguiente: { valor: 3, siguiente: { valor: 9, siguiente: { valor: 5, siguiente: null } } } };\nfor (let n = invertir(lista); n; n = n.siguiente) console.log(n.valor);", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = { valor: 7, siguiente: { valor: 3, siguiente: { valor: 9, siguiente: { valor: 5, siguiente: null } } } };\nfor (let n = invertir(lista); n; n = n.siguiente) console.log(n.valor);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
