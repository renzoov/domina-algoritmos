// Lección 59.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El siguiente mayor de cada uno en 2, 1, 5, 3, 4",
  salida: "5 5 -1 4 -1",
  enPagina: {
    python: { llamada: "print(*siguiente_mayor([2, 1, 5, 3, 4]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(siguienteMayor([2, 1, 5, 3, 4]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(siguienteMayor([2, 1, 5, 3, 4]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
