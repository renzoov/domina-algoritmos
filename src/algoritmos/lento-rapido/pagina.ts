// Lección 13.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con los nodos del 1 al 5, y después de enlazar el 5 con el 3",
  salida: "el medio es 3; antes no había ciclo (0) y después sí (1)",
  enPagina: {
    python: { llamada: "cinco = Nodo(5)\ntres = Nodo(3, Nodo(4, cinco))\nlista = Nodo(1, Nodo(2, tres))\nprint(mitad(lista).valor)\nprint(int(hay_ciclo(lista)))\ncinco.siguiente = tres\nprint(int(hay_ciclo(lista)))", funcion: '', plantilla: '' },
    javascript: { llamada: "const cinco = { valor: 5, siguiente: null };\nconst tres = { valor: 3, siguiente: { valor: 4, siguiente: cinco } };\nconst lista = { valor: 1, siguiente: { valor: 2, siguiente: tres } };\nconsole.log(mitad(lista).valor);\nconsole.log(Number(hayCiclo(lista)));\ncinco.siguiente = tres;\nconsole.log(Number(hayCiclo(lista)));", funcion: '', plantilla: '' },
    typescript: { llamada: "const cinco: Nodo = { valor: 5, siguiente: null };\nconst tres: Nodo = { valor: 3, siguiente: { valor: 4, siguiente: cinco } };\nconst lista: Nodo = { valor: 1, siguiente: { valor: 2, siguiente: tres } };\nconsole.log(mitad(lista)!.valor);\nconsole.log(Number(hayCiclo(lista)));\ncinco.siguiente = tres;\nconsole.log(Number(hayCiclo(lista)));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
