// Lección 45.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La primera solución con 4 y con 8 reinas: la columna de cada fila",
  salida: "1 3 0 2 y 0 4 7 5 2 6 1 3",
  enPagina: {
    python: { llamada: "print(*reinas(4))\nprint(*reinas(8))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(reinas(4).join(' '));\nconsole.log(reinas(8).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(reinas(4).join(' '));\nconsole.log(reinas(8).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
