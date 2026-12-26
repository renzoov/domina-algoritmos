// Lección 69.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas veces han pasado sol, mar, luz y nube. De verdad: 5, 3, 1 y 0",
  salida: "5 3 2 2",
  enPagina: {
    python: { llamada: "c = CountMin(6)\nfor x in \"sol sol mar sol luz mar sol pez rio sol flor mar\".split():\n    c.pasa(x)\nprint(*[c.veces(x) for x in (\"sol\", \"mar\", \"luz\", \"nube\")])", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new CountMin(6);\nfor (const x of 'sol sol mar sol luz mar sol pez rio sol flor mar'.split(' ')) c.pasa(x);\nconsole.log(['sol', 'mar', 'luz', 'nube'].map((x) => c.veces(x)).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new CountMin(6);\nfor (const x of 'sol sol mar sol luz mar sol pez rio sol flor mar'.split(' ')) c.pasa(x);\nconsole.log(['sol', 'mar', 'luz', 'nube'].map((x) => c.veces(x)).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
