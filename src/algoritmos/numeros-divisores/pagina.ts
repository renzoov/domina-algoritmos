// Lección 50.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los divisores de 36",
  salida: "1 2 3 4 6 9 12 18 36",
  enPagina: {
    python: { llamada: "print(*divisores(36))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(divisores(36).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(divisores(36).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
