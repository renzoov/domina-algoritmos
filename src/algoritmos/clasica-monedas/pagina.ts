// Lección 47.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Pagar 6 con monedas de 1, 3 y 4: cuántas monedas como mínimo, y de cuántas maneras",
  salida: "2 y 4",
  enPagina: {
    python: { llamada: "ms = [1, 3, 4]\nprint(minimas(ms, 6))\nprint(maneras(ms, 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "const ms = [1, 3, 4];\nconsole.log(minimas(ms, 6));\nconsole.log(maneras(ms, 6));", funcion: '', plantilla: '' },
    typescript: { llamada: "const ms = [1, 3, 4];\nconsole.log(minimas(ms, 6));\nconsole.log(maneras(ms, 6));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
