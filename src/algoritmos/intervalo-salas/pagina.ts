// Lección 60.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Salas para reuniones de 9-12, 9-10, 10-11, 11-13 y 11-12",
  salida: "3",
  enPagina: {
    python: { llamada: "print(salas([(9, 12), (9, 10), (10, 11), (11, 13), (11, 12)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
