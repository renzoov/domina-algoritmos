// Lección 61.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Invertir de 3 en 3 la lista 1, 2, 3, 4, 5, 6, 7, 8",
  salida: "3 2 1 6 5 4 7 8",
  enPagina: {
    python: { llamada: "lista = None\nfor x in range(8, 0, -1):\n    lista = Nodo(x, lista)\nn, sale = por_tramos(lista, 3), []\nwhile n:\n    sale.append(n.valor)\n    n = n.sig\nprint(*sale)", funcion: '', plantilla: '' },
    javascript: { llamada: "let lista = null;\nfor (let x = 8; x > 0; x--) lista = new Nodo(x, lista);\nconst sale = [];\nfor (let n = porTramos(lista, 3); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let lista: Nodo | null = null;\nfor (let x = 8; x > 0; x--) lista = new Nodo(x, lista);\nconst sale: number[] = [];\nfor (let n = porTramos(lista, 3); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
