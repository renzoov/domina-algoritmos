// Lección 46.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Maneras de subir 8 escalones con saltos de 1 o 2, y con saltos de 1, 2 o 3",
  salida: "34 y 81",
  enPagina: {
    python: { llamada: "xs = [1, 2]\nys = [1, 2, 3]\nprint(escalera(8, xs))\nprint(escalera(8, ys))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [1, 2];\nconst ys = [1, 2, 3];\nconsole.log(escalera(8, xs));\nconsole.log(escalera(8, ys));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [1, 2];\nconst ys = [1, 2, 3];\nconsole.log(escalera(8, xs));\nconsole.log(escalera(8, ys));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
