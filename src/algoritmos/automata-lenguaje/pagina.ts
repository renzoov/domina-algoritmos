// Lección 54.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las fechas de un texto, y el mismo texto con las fechas dadas la vuelta",
  salida: "2026-12-25 2027-01-06\ndel 25/12/2026 al 06/01/2027",
  enPagina: {
    python: { llamada: "t = \"del 2026-12-25 al 2027-01-06\"\nprint(*fechas(t))\nprint(dar_la_vuelta(t))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = 'del 2026-12-25 al 2027-01-06';\nconsole.log(fechas(t).join(' '));\nconsole.log(darLaVuelta(t));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = 'del 2026-12-25 al 2027-01-06';\nconsole.log(fechas(t).join(' '));\nconsole.log(darLaVuelta(t));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
