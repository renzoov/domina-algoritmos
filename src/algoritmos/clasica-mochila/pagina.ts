// Lección 47.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo mejor con 7 kilos y las cajas del dibujo",
  salida: "9",
  enPagina: {
    python: { llamada: "cs = [[1, 1], [3, 4], [4, 5], [5, 7]]\nprint(mochila(cs, 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];\nconsole.log(mochila(cs, 7));", funcion: '', plantilla: '' },
    typescript: { llamada: "const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];\nconsole.log(mochila(cs, 7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
