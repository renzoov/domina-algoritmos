// Lección 56.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "1, 4, 7 y tres huecos detrás, con 2, 5 y 6",
  salida: "1 2 4 5 6 7",
  enPagina: {
    python: { llamada: "a = [1, 4, 7, 0, 0, 0]\nmezcla(a, 3, [2, 5, 6])\nprint(*a)", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [1, 4, 7, 0, 0, 0];\nmezcla(a, 3, [2, 5, 6]);\nconsole.log(a.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [1, 4, 7, 0, 0, 0];\nmezcla(a, 3, [2, 5, 6]);\nconsole.log(a.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
