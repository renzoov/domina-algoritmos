// Lección 43.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "3 elevado a 13 y 2 elevado a 20",
  salida: "1594323 y 1048576",
  enPagina: {
    python: { llamada: "print(potencia(3, 13))\nprint(potencia(2, 20))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(potencia(3, 13));\nconsole.log(potencia(2, 20));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(potencia(3, 13));\nconsole.log(potencia(2, 20));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
