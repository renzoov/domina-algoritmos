// Lección 28.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Guardar casa, caso y sol, y buscar caso, cas y sola",
  salida: "si, no y no",
  enPagina: {
    python: { llamada: "t = Trie()\nt.insertar(\"casa\")\nt.insertar(\"caso\")\nt.insertar(\"sol\")\nprint(\"si\" if t.esta(\"caso\") else \"no\")\nprint(\"si\" if t.esta(\"cas\") else \"no\")\nprint(\"si\" if t.esta(\"sola\") else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new Trie();\nt.insertar('casa');\nt.insertar('caso');\nt.insertar('sol');\nconsole.log(t.esta('caso') ? 'si' : 'no');\nconsole.log(t.esta('cas') ? 'si' : 'no');\nconsole.log(t.esta('sola') ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new Trie();\nt.insertar('casa');\nt.insertar('caso');\nt.insertar('sol');\nconsole.log(t.esta('caso') ? 'si' : 'no');\nconsole.log(t.esta('cas') ? 'si' : 'no');\nconsole.log(t.esta('sola') ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
