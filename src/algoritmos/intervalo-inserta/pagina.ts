// Lección 60.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Meter 4-8 entre 1-2, 3-5, 6-7, 8-10 y 12-16",
  salida: "1-2 3-10 12-16",
  enPagina: {
    python: { llamada: "r = inserta([(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)], (4, 8))\nprint(*[f\"{a}-{b}\" for a, b in r])", funcion: '', plantilla: '' },
    javascript: { llamada: "const r = inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);\nconsole.log(r.map((x) => x.join('-')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const r = inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);\nconsole.log(r.map((x) => x.join('-')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
