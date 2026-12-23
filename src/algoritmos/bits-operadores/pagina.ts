// Lección 49.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "12 y 10: y, o, o exclusivo, y el 12 movido a cada lado",
  salida: "8 14 6 24 6",
  enPagina: {
    python: { llamada: "print(*opera(12, 10))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(opera(12, 10).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(opera(12, 10).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
