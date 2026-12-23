// Lección 41.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El color de A, B, C, D y E, en dos órdenes",
  salida: "con el primero se usan 4 colores, y con el segundo, 3",
  enPagina: {
    python: { llamada: "g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]]\np = [0, 2, 3, 1, 4]\nq = [1, 3, 4, 0, 2]\nprint(*colorea(g, p))\nprint(*colorea(g, q))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]];\nconst p = [0, 2, 3, 1, 4];\nconst q = [1, 3, 4, 0, 2];\nconsole.log(colorea(g, p).join(' '));\nconsole.log(colorea(g, q).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]];\nconst p = [0, 2, 3, 1, 4];\nconst q = [1, 3, 4, 0, 2];\nconsole.log(colorea(g, p).join(' '));\nconsole.log(colorea(g, q).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
