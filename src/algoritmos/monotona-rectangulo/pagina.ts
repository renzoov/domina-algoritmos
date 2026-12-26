// Lección 59.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El rectángulo más grande dentro de las barras 2, 4, 5, 3, 1, 4",
  salida: "9",
  enPagina: {
    python: { llamada: "print(rectangulo([2, 4, 5, 3, 1, 4]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(rectangulo([2, 4, 5, 3, 1, 4]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(rectangulo([2, 4, 5, 3, 1, 4]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
