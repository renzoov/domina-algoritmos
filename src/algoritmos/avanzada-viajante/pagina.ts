// Lección 48.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mejor vuelta por las cuatro ciudades del dibujo, en orden",
  salida: "0 3 2 1 0",
  enPagina: {
    python: { llamada: "km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]]\nprint(*vuelta(km))", funcion: '', plantilla: '' },
    javascript: { llamada: "const km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];\nconsole.log(vuelta(km).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];\nconsole.log(vuelta(km).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
