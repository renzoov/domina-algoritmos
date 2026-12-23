// Lección 50.10: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los números del 1 al 6, barajados con la semilla 2026",
  salida: "6 4 2 3 1 5, siempre",
  enPagina: {
    python: { llamada: "xs = [1, 2, 3, 4, 5, 6]\nprint(*baraja(xs, 2026))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [1, 2, 3, 4, 5, 6];\nconsole.log(baraja(xs, 2026).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [1, 2, 3, 4, 5, 6];\nconsole.log(baraja(xs, 2026).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
