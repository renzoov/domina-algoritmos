// Lección 49.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El que no tiene pareja en 4, 7, 9, 7 y 4",
  salida: "9",
  enPagina: {
    python: { llamada: "xs = [4, 7, 9, 7, 4]\nprint(sin_pareja(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [4, 7, 9, 7, 4];\nconsole.log(sinPareja(xs));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [4, 7, 9, 7, 4];\nconsole.log(sinPareja(xs));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
