// Lección 57.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos tramos de 1, 1, 2, 3, 3 tienen justo 2 números distintos",
  salida: "4",
  enPagina: {
    python: { llamada: "print(justo([1, 1, 2, 3, 3], 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(justo([1, 1, 2, 3, 3], 2));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(justo([1, 1, 2, 3, 3], 2));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
