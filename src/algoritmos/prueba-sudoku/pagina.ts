// Lección 45.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El sudoku de 4 × 4 del dibujo, resuelto fila a fila",
  salida: "1324 4231 2413 3142",
  enPagina: {
    python: { llamada: "t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]]\nprint(*sudoku(t))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];\nconsole.log(sudoku(t).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];\nconsole.log(sudoku(t).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
