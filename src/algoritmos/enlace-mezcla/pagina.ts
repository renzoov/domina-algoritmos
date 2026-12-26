// Lección 61.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Mezclar las listas 1, 4, 6 y 2, 3, 7 cambiando solo las flechas",
  salida: "1 2 3 4 6 7",
  enPagina: {
    python: { llamada: "n, sale = mezclar(Nodo(1, Nodo(4, Nodo(6))), Nodo(2, Nodo(3, Nodo(7)))), []\nwhile n:\n    sale.append(n.valor)\n    n = n.sig\nprint(*sale)", funcion: '', plantilla: '' },
    javascript: { llamada: "const sale = [];\nfor (let n = mezclar(new Nodo(1, new Nodo(4, new Nodo(6))), new Nodo(2, new Nodo(3, new Nodo(7)))); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const sale: number[] = [];\nfor (let n = mezclar(new Nodo(1, new Nodo(4, new Nodo(6))), new Nodo(2, new Nodo(3, new Nodo(7)))); n; n = n.sig) sale.push(n.valor);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
