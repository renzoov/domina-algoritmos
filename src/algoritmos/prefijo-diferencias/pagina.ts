// Lección 58.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Seis ceros: +2 del 1 al 3, +3 del 2 al 5 y -1 del 0 al 1",
  salida: "-1 1 5 5 3 3",
  enPagina: {
    python: { llamada: "print(*aplica(6, [(1, 3, 2), (2, 5, 3), (0, 1, -1)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(aplica(6, [[1, 3, 2], [2, 5, 3], [0, 1, -1]]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(aplica(6, [[1, 3, 2], [2, 5, 3], [0, 1, -1]]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
