// Lección 13.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 7 3 9, al insertar el 5 después del 3 y borrar el 7",
  salida: "3 5 9",
  enPagina: {
    python: { llamada: "inicio = Nodo(7, Nodo(3, Nodo(9)))\ninsertar_despues(inicio.siguiente, 5)\ninicio = borrar(inicio, 7)\nnodo = inicio\nwhile nodo is not None:\n    print(nodo.valor)\n    nodo = nodo.siguiente", funcion: '', plantilla: '' },
    javascript: { llamada: "let inicio = new Nodo(7, new Nodo(3, new Nodo(9)));\ninsertarDespues(inicio.siguiente, 5);\ninicio = borrar(inicio, 7);\nfor (let nodo = inicio; nodo; nodo = nodo.siguiente) console.log(nodo.valor);", funcion: '', plantilla: '' },
    typescript: { llamada: "let inicio: Nodo | null = new Nodo(7, new Nodo(3, new Nodo(9)));\ninsertarDespues(inicio.siguiente!, 5);\ninicio = borrar(inicio, 7);\nfor (let nodo = inicio; nodo; nodo = nodo.siguiente) console.log(nodo.valor);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
