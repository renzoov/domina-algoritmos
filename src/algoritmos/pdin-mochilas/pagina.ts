// Lección 65.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Formas de sumar 4 con 1, 2 y 3: una vez cada uno, sin límite y contando el orden",
  salida: "1 4 7",
  enPagina: {
    python: { llamada: "print(una_vez([1, 2, 3], 4), sin_limite([1, 2, 3], 4), con_orden([1, 2, 3], 4))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(unaVez([1, 2, 3], 4), sinLimite([1, 2, 3], 4), conOrden([1, 2, 3], 4));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(unaVez([1, 2, 3], 4), sinLimite([1, 2, 3], 4), conOrden([1, 2, 3], 4));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
