// Lección 58.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "En 2, 3, 4, 5, el producto de todos menos uno, para cada uno",
  salida: "60 40 30 24",
  enPagina: {
    python: { llamada: "print(*menos_uno([2, 3, 4, 5]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(menosUno([2, 3, 4, 5]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(menosUno([2, 3, 4, 5]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
