// Lección 69.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Bits y funciones para 1000 elementos, con un error del 1 % y del 0,1 %. Y cuatro casillas de 20 a partir de dos hashes, 5 y 7",
  salida: "9586 7\n14378 10\n5 12 19 6",
  enPagina: {
    python: { llamada: "print(*medidas(1000, 0.01))\nprint(*medidas(1000, 0.001))\nprint(*casillas(5, 7, 20, 4))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(medidas(1000, 0.01).join(' '));\nconsole.log(medidas(1000, 0.001).join(' '));\nconsole.log(casillas(5, 7, 20, 4).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(medidas(1000, 0.01).join(' '));\nconsole.log(medidas(1000, 0.001).join(' '));\nconsole.log(casillas(5, 7, 20, 4).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
