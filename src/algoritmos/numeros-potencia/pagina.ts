// Lección 50.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "7 elevado a 13 módulo 11, y 2 elevado a un millón módulo 1000000007",
  salida: "2 y 235042059",
  enPagina: {
    python: { llamada: "print(potencia(7, 13, 11))\nprint(potencia(2, 1000000, 1000000007))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(potencia(7, 13, 11));\nconsole.log(potencia(2, 1000000, 1000000007));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(potencia(7, 13, 11));\nconsole.log(potencia(2, 1000000, 1000000007));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
