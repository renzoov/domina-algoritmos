// Lección 56.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los tríos de 2, -1, 0, 1, -1, 2, -3 que suman cero",
  salida: "-3 1 2\n-1 -1 2\n-1 0 1",
  enPagina: {
    python: { llamada: "for t in trios([2, -1, 0, 1, -1, 2, -3]):\n    print(*t)", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const t of trios([2, -1, 0, 1, -1, 2, -3])) console.log(t.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const t of trios([2, -1, 0, 1, -1, 2, -3])) console.log(t.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
