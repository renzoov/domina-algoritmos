// Lección 71.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dos copias de ocho bloques. Una tiene un bloque cambiado: ¿cuál?",
  salida: "no\n5",
  enPagina: {
    python: { llamada: "a = arbol(\"pan sal sol mar luz pez rio uva\".split())\nb = arbol(\"pan sal sol mar luz pes rio uva\".split())\nprint(\"si\" if a[-1] == b[-1] else \"no\")\nprint(*distintos(a, b, len(a) - 1))", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = arbol('pan sal sol mar luz pez rio uva'.split(' ')), b = arbol('pan sal sol mar luz pes rio uva'.split(' '));\nconsole.log(a.at(-1)[0] === b.at(-1)[0] ? 'si' : 'no');\nconsole.log(distintos(a, b, a.length - 1).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = arbol('pan sal sol mar luz pez rio uva'.split(' ')), b = arbol('pan sal sol mar luz pes rio uva'.split(' '));\nconsole.log(a.at(-1)![0] === b.at(-1)![0] ? 'si' : 'no');\nconsole.log(distintos(a, b, a.length - 1).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
