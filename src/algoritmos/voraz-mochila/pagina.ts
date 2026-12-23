// Lección 44.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El valor máximo con 10 kilos y los sacos del dibujo",
  salida: "140",
  enPagina: {
    python: { llamada: "xs = [[50, 5], [40, 2], [18, 6], [60, 4]]\nprint(llena(xs, 10))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [[50, 5], [40, 2], [18, 6], [60, 4]];\nconsole.log(llena(xs, 10));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [[50, 5], [40, 2], [18, 6], [60, 4]];\nconsole.log(llena(xs, 10));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
