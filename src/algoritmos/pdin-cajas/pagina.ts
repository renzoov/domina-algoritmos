// Lección 65.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas cajas caben una dentro de otra, entre 5x4, 6x4, 6x7, 2x3 y 4x8",
  salida: "3",
  enPagina: {
    python: { llamada: "print(cajas([(5, 4), (6, 4), (6, 7), (2, 3), (4, 8)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
