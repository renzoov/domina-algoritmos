// Lección 65.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ganancia máxima con un día de descanso tras vender. Precios: 3 5 1 4 6 2 7",
  salida: "8",
  enPagina: {
    python: { llamada: "print(ganancia([3, 5, 1, 4, 6, 2, 7]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ganancia([3, 5, 1, 4, 6, 2, 7]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ganancia([3, 5, 1, 4, 6, 2, 7]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
