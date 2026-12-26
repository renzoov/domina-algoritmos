// Lección 60.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los huecos que tienen en común tres agendas",
  salida: "5-6 7-9",
  enPagina: {
    python: { llamada: "r = huecos([[(1, 3), (6, 7)], [(2, 4)], [(2, 5), (9, 12)]])\nprint(*[f\"{a}-{b}\" for a, b in r])", funcion: '', plantilla: '' },
    javascript: { llamada: "const r = huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]);\nconsole.log(r.map((x) => x.join('-')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const r = huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]);\nconsole.log(r.map((x) => x.join('-')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
