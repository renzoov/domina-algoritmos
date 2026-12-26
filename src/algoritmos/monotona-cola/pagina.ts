// Lección 59.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El mayor de cada 3 seguidos en 4, 2, 1, 5, 3, 2, 1",
  salida: "4 5 5 5 3",
  enPagina: {
    python: { llamada: "print(*maximos([4, 2, 1, 5, 3, 2, 1], 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(maximos([4, 2, 1, 5, 3, 2, 1], 3).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(maximos([4, 2, 1, 5, 3, 2, 1], 3).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
