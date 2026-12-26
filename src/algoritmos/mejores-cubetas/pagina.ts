// Lección 64.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los 2 más repetidos de 5, 3, 5, 9, 3, 5, 7",
  salida: "5 3",
  enPagina: {
    python: { llamada: "print(*mas_frecuentes([5, 3, 5, 9, 3, 5, 7], 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masFrecuentes([5, 3, 5, 9, 3, 5, 7], 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masFrecuentes([5, 3, 5, 9, 3, 5, 7], 2).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
