// Lección 32.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Insertar 19 3 26 7 12, buscar el 19 y el 20, y sacarlos todos",
  salida: "si, no y 3 7 12 19 26",
  enPagina: {
    python: { llamada: "s = SkipList()\ns.insertar(19)\ns.insertar(3)\ns.insertar(26)\ns.insertar(7)\ns.insertar(12)\nprint(\"si\" if s.esta(19) else \"no\")\nprint(\"si\" if s.esta(20) else \"no\")\nprint(*s.valores())", funcion: '', plantilla: '' },
    javascript: { llamada: "const s = new SkipList();\ns.insertar(19);\ns.insertar(3);\ns.insertar(26);\ns.insertar(7);\ns.insertar(12);\nconsole.log(s.esta(19) ? 'si' : 'no');\nconsole.log(s.esta(20) ? 'si' : 'no');\nconsole.log(s.valores().join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const s = new SkipList();\ns.insertar(19);\ns.insertar(3);\ns.insertar(26);\ns.insertar(7);\ns.insertar(12);\nconsole.log(s.esta(19) ? 'si' : 'no');\nconsole.log(s.esta(20) ? 'si' : 'no');\nconsole.log(s.valores().join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
