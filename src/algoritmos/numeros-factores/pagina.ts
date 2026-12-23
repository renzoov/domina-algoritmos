// Lección 50.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los factores primos de 360 y de 84",
  salida: "2 2 2 3 3 5, y 2 2 3 7",
  enPagina: {
    python: { llamada: "print(*factores(360))\nprint(*factores(84))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(factores(360).join(' '));\nconsole.log(factores(84).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(factores(360).join(' '));\nconsole.log(factores(84).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
