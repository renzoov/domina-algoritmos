// Lección 15.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al girar 1 2 3 4 5 dos puestos a la derecha y uno a la izquierda",
  salida: "4 5 1 2 3 y 2 3 4 5 1",
  enPagina: {
    python: { llamada: "print(*girar([1, 2, 3, 4, 5], 2))\nprint(*girar([1, 2, 3, 4, 5], -1))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(girar([1, 2, 3, 4, 5], 2).join(' '));\nconsole.log(girar([1, 2, 3, 4, 5], -1).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(girar([1, 2, 3, 4, 5], 2).join(' '));\nconsole.log(girar([1, 2, 3, 4, 5], -1).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
