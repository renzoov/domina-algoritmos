// Lección 28.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con sol y sola, borrar sola y después sol, contando los nodos que quedan",
  salida: "4, 3 y 0 nodos",
  enPagina: {
    python: { llamada: "t = Trie([\"sol\", \"sola\"])\nprint(t.nodos())\nt.borrar(\"sola\")\nprint(t.nodos())\nt.borrar(\"sol\")\nprint(t.nodos())", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new Trie(['sol', 'sola']);\nconsole.log(t.nodos());\nt.borrar('sola');\nconsole.log(t.nodos());\nt.borrar('sol');\nconsole.log(t.nodos());", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new Trie(['sol', 'sola']);\nconsole.log(t.nodos());\nt.borrar('sola');\nconsole.log(t.nodos());\nt.borrar('sol');\nconsole.log(t.nodos());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
