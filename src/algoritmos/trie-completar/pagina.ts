// Lección 28.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las dos primeras palabras que empiezan por ca, de sol, caso, cama y casa",
  salida: "cama casa",
  enPagina: {
    python: { llamada: "t = Trie([\"sol\", \"caso\", \"cama\", \"casa\"])\nprint(*t.completar(\"ca\", 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new Trie(['sol', 'caso', 'cama', 'casa']);\nconsole.log(t.completar('ca', 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new Trie(['sol', 'caso', 'cama', 'casa']);\nconsole.log(t.completar('ca', 2).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
