// Lección 46.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los pasos del camino más barato: D es derecha y A es abajo",
  salida: "DDADA",
  enPagina: {
    python: { llamada: "t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]]\nprint(camino(t))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];\nconsole.log(camino(t));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];\nconsole.log(camino(t));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
