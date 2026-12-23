// Lección 50.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "3 − 8 en un reloj de 12, y el inverso de 3 en uno de 11",
  salida: "7 y 4",
  enPagina: {
    python: { llamada: "print(resta(3, 8, 12))\nprint(inverso(3, 11))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(resta(3, 8, 12));\nconsole.log(inverso(3, 11));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(resta(3, 8, 12));\nconsole.log(inverso(3, 11));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
