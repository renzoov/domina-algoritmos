// Lección 43.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La menor distancia, al cuadrado, entre los puntos del dibujo",
  salida: "10",
  enPagina: {
    python: { llamada: "p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]]\nprint(cercanos(p))", funcion: '', plantilla: '' },
    javascript: { llamada: "const p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];\nconsole.log(cercanos(p));", funcion: '', plantilla: '' },
    typescript: { llamada: "const p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];\nconsole.log(cercanos(p));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
