// Lección 60.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Entre 9-10, 13-15, 10-12, 14-16 y 17-18, las primeras dos que chocan",
  salida: "13-15 14-16",
  enPagina: {
    python: { llamada: "r = primer_choque([(9, 10), (13, 15), (10, 12), (14, 16), (17, 18)])\nprint(*[f\"{a}-{b}\" for a, b in r] if r else [\"ninguna\"])", funcion: '', plantilla: '' },
    javascript: { llamada: "const r = primerChoque([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]);\nconsole.log(r ? r.map((x) => x.join('-')).join(' ') : 'ninguna');", funcion: '', plantilla: '' },
    typescript: { llamada: "const r = primerChoque([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]);\nconsole.log(r ? r.map((x) => x.join('-')).join(' ') : 'ninguna');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
