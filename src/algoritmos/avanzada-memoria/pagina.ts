// Lección 48.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mochila en una fila, y las letras en común en dos",
  salida: "9 y 4",
  enPagina: {
    python: { llamada: "cs = [[1, 1], [3, 4], [4, 5], [5, 7]]\nprint(mochila(cs, 7))\nprint(comun(\"GASTO\", \"GATOS\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];\nconsole.log(mochila(cs, 7));\nconsole.log(comun('GASTO', 'GATOS'));", funcion: '', plantilla: '' },
    typescript: { llamada: "const cs = [[1, 1], [3, 4], [4, 5], [5, 7]];\nconsole.log(mochila(cs, 7));\nconsole.log(comun('GASTO', 'GATOS'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
