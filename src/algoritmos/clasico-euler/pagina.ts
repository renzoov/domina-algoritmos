// Lección 41.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cómo dibujar la casita sin levantar el lápiz",
  salida: "1 3 4 2 3 0 2 1 0",
  enPagina: {
    python: { llamada: "g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]]\nprint(*recorrido(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]];\nconsole.log(recorrido(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]];\nconsole.log(recorrido(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
