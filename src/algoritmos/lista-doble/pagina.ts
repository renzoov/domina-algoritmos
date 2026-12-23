// Lección 13.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al agregar 7, 3 y 9 al final y quitar el 3",
  salida: "9 7, leída desde el final",
  enPagina: {
    python: { llamada: "lista = ListaDoble()\nlista.agregar(7)\nmedio = lista.agregar(3)\nlista.agregar(9)\nlista.quitar(medio)\nnodo = lista.fin\nwhile nodo is not None:\n    print(nodo.valor)\n    nodo = nodo.anterior", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = new ListaDoble();\nlista.agregar(7);\nconst medio = lista.agregar(3);\nlista.agregar(9);\nlista.quitar(medio);\nfor (let nodo = lista.fin; nodo; nodo = nodo.anterior) console.log(nodo.valor);", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = new ListaDoble();\nlista.agregar(7);\nconst medio = lista.agregar(3);\nlista.agregar(9);\nlista.quitar(medio);\nfor (let nodo = lista.fin; nodo; nodo = nodo.anterior) console.log(nodo.valor);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
