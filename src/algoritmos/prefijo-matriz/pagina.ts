// Lección 58.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La suma del rectángulo de las filas 1 a 2 y las columnas 1 a 2",
  salida: "22",
  enPagina: {
    python: { llamada: "p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]])\nprint(rectangulo(p, 1, 1, 2, 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "const p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]]);\nconsole.log(rectangulo(p, 1, 1, 2, 2));", funcion: '', plantilla: '' },
    typescript: { llamada: "const p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]]);\nconsole.log(rectangulo(p, 1, 1, 2, 2));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
