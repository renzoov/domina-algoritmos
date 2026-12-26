// Lección 58.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos tramos de 2, 3, -1, 4, 1, -2 suman 4",
  salida: "3",
  enPagina: {
    python: { llamada: "print(cuantos([2, 3, -1, 4, 1, -2], 4))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cuantos([2, 3, -1, 4, 1, -2], 4));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cuantos([2, 3, -1, 4, 1, -2], 4));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
