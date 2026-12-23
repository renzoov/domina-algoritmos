// Lección 30.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con seis citas, cuántas chocan con el tramo 6 a 7, con el 4 y con el 13",
  salida: "3, 1 y 0",
  enPagina: {
    python: { llamada: "t = ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]])\nprint(t.chocan(6, 7))\nprint(t.chocan(4, 4))\nprint(t.chocan(13, 13))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);\nconsole.log(t.chocan(6, 7));\nconsole.log(t.chocan(4, 4));\nconsole.log(t.chocan(13, 13));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);\nconsole.log(t.chocan(6, 7));\nconsole.log(t.chocan(4, 4));\nconsole.log(t.chocan(13, 13));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
