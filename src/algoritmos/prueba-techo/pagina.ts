// Lección 45.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mejor mochila de 10 kilos con las cajas cerradas del dibujo",
  salida: "110",
  enPagina: {
    python: { llamada: "cs = [[40, 2], [60, 4], [50, 5], [18, 6]]\nprint(mochila(cs, 10))", funcion: '', plantilla: '' },
    javascript: { llamada: "const cs = [[40, 2], [60, 4], [50, 5], [18, 6]];\nconsole.log(mochila(cs, 10));", funcion: '', plantilla: '' },
    typescript: { llamada: "const cs = [[40, 2], [60, 4], [50, 5], [18, 6]];\nconsole.log(mochila(cs, 10));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
