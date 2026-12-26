// Lección 61.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Copiar 7, 3, 9 con sus atajos, y cambiar después el original",
  salida: "7-9 3-3 9-7",
  enPagina: {
    python: { llamada: "a, b, c = Nodo(7), Nodo(3), Nodo(9)\na.sig, b.sig = b, c\na.atajo, b.atajo, c.atajo = c, b, a\nn, sale = copiar(a), []\na.valor = b.valor = c.valor = 0\nwhile n:\n    sale.append(f\"{n.valor}-{n.atajo.valor}\")\n    n = n.sig\nprint(*sale)", funcion: '', plantilla: '' },
    javascript: { llamada: "const [a, b, c] = [7, 3, 9].map((v) => new Nodo(v));\n[a.sig, b.sig, a.atajo, b.atajo, c.atajo] = [b, c, c, b, a];\nconst nueva = copiar(a), sale = [];\na.valor = b.valor = c.valor = 0;\nfor (let n = nueva; n; n = n.sig) sale.push(`${n.valor}-${n.atajo.valor}`);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const [a, b, c] = [7, 3, 9].map((v) => new Nodo(v));\n[a.sig, b.sig, a.atajo, b.atajo, c.atajo] = [b, c, c, b, a];\nconst nueva = copiar(a), sale: string[] = [];\na.valor = b.valor = c.valor = 0;\nfor (let n = nueva; n; n = n.sig) sale.push(`${n.valor}-${n.atajo!.valor}`);\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
