// Lección 44.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La espera total con 6, 1, 4 y 2 minutos: tal como llegan, y ordenados",
  salida: "24 y después 11",
  enPagina: {
    python: { llamada: "xs = [6, 1, 4, 2]\nys = [1, 2, 4, 6]\nprint(espera(xs))\nprint(espera(ys))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [6, 1, 4, 2];\nconst ys = [1, 2, 4, 6];\nconsole.log(espera(xs));\nconsole.log(espera(ys));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [6, 1, 4, 2];\nconst ys = [1, 2, 4, 6];\nconsole.log(espera(xs));\nconsole.log(espera(ys));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
