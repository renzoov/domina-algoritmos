// Lección 48.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo mejor al llegar al final, con los premios del dibujo y saltos de hasta 3",
  salida: "9",
  enPagina: {
    python: { llamada: "xs = [2, -1, -4, 3, -2, -5, 4]\nprint(saltos(xs, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [2, -1, -4, 3, -2, -5, 4];\nconsole.log(saltos(xs, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [2, -1, -4, 3, -2, -5, 4];\nconsole.log(saltos(xs, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
