// Lección 56.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los cuadrados de -7, -2, 0, 3 y 5, ordenados",
  salida: "0 4 9 25 49",
  enPagina: {
    python: { llamada: "print(*cuadrados([-7, -2, 0, 3, 5]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cuadrados([-7, -2, 0, 3, 5]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cuadrados([-7, -2, 0, 3, 5]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
