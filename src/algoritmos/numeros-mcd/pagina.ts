// Lección 50.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El máximo común divisor de 48 y 18, y su mínimo común múltiplo",
  salida: "6 y 144",
  enPagina: {
    python: { llamada: "print(mcd(48, 18))\nprint(mcm(48, 18))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(mcd(48, 18));\nconsole.log(mcm(48, 18));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(mcd(48, 18));\nconsole.log(mcm(48, 18));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
