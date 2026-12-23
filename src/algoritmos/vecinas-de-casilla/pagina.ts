// Lección 33.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "En un tablero de 4 × 5, las vecinas de la fila 1, columna 2, y las de la esquina 0, 0",
  salida: "2 12 6 8 y 5 1",
  enPagina: {
    python: { llamada: "print(*vecinas(4, 5, 1, 2))\nprint(*vecinas(4, 5, 0, 0))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(vecinas(4, 5, 1, 2).join(' '));\nconsole.log(vecinas(4, 5, 0, 0).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(vecinas(4, 5, 1, 2).join(' '));\nconsole.log(vecinas(4, 5, 0, 0).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
