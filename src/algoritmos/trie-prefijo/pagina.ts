// Lección 28.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con casa, caso, cama y sol, cuántas empiezan por ca, por cas y por mi",
  salida: "3, 2 y 0",
  enPagina: {
    python: { llamada: "t = Trie()\nt.insertar(\"casa\")\nt.insertar(\"caso\")\nt.insertar(\"cama\")\nt.insertar(\"sol\")\nprint(t.cuantas(\"ca\"))\nprint(t.cuantas(\"cas\"))\nprint(t.cuantas(\"mi\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new Trie();\nt.insertar('casa');\nt.insertar('caso');\nt.insertar('cama');\nt.insertar('sol');\nconsole.log(t.cuantas('ca'));\nconsole.log(t.cuantas('cas'));\nconsole.log(t.cuantas('mi'));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new Trie();\nt.insertar('casa');\nt.insertar('caso');\nt.insertar('cama');\nt.insertar('sol');\nconsole.log(t.cuantas('ca'));\nconsole.log(t.cuantas('cas'));\nconsole.log(t.cuantas('mi'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
