// Lección 27.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Convertir 9 7 5 3 8 2 1 en un montículo",
  salida: "1 3 2 7 8 9 5",
  enPagina: {
    python: { llamada: "xs = [9, 7, 5, 3, 8, 2, 1]\nconstruir(xs)\nprint(*xs)", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [9, 7, 5, 3, 8, 2, 1];\nconstruir(xs);\nconsole.log(xs.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [9, 7, 5, 3, 8, 2, 1];\nconstruir(xs);\nconsole.log(xs.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
