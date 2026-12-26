// Lección 58.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El tramo más largo de 1, 0, 1, 1, 1, 0, 0 con tantos ceros como unos",
  salida: "6",
  enPagina: {
    python: { llamada: "print(equilibrado([1, 0, 1, 1, 1, 0, 0]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(equilibrado([1, 0, 1, 1, 1, 0, 0]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(equilibrado([1, 0, 1, 1, 1, 0, 0]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
