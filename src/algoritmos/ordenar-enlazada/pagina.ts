// Lección 20.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 4 → 1 → 3 → 2",
  salida: "1 2 3 4",
  enPagina: {
    python: { llamada: "lista = None\nfor x in [2, 3, 1, 4]:\n    lista = Nodo(x, lista)\nn = ordenar(lista)\nsale = []\nwhile n:\n    sale.append(n.valor)\n    n = n.sig\nprint(*sale)", funcion: '', plantilla: '' },
    javascript: { llamada: "let lista = null;\nfor (const x of [2, 3, 1, 4]) lista = { valor: x, sig: lista };\nconst sale = [];\nfor (let n = ordenar(lista); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "let lista: Nodo | null = null;\nfor (const x of [2, 3, 1, 4]) lista = { valor: x, sig: lista };\nconst sale: number[] = [];\nfor (let n = ordenar(lista); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
