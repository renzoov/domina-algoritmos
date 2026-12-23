// Lección 37.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las distancias desde el 0, con una arista de peso −3",
  salida: "0 2 5 4",
  enPagina: {
    python: { llamada: "a = [(1, 3, 2), (2, 1, -3), (0, 1, 4), (0, 2, 5)]\nprint(*distancias(4, a, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [[1, 3, 2], [2, 1, -3], [0, 1, 4], [0, 2, 5]];\nconsole.log(distancias(4, a, 0).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [[1, 3, 2], [2, 1, -3], [0, 1, 4], [0, 2, 5]];\nconsole.log(distancias(4, a, 0).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
