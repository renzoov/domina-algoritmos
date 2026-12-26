// Lección 68.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El área de la figura 0,0 5,1 3,4 1,4",
  salida: "12.5",
  enPagina: {
    python: { llamada: "print(area([(0, 0), (5, 1), (3, 4), (1, 4)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(area([[0, 0], [5, 1], [3, 4], [1, 4]]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(area([[0, 0], [5, 1], [3, 4], [1, 4]]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
