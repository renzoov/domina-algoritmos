// Lección 59.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Edificios de 3, 5, 2, 4 y 1 pisos con el mar a la derecha: cuáles lo ven",
  salida: "1 3 4",
  enPagina: {
    python: { llamada: "print(*ven_el_mar([3, 5, 2, 4, 1]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(venElMar([3, 5, 2, 4, 1]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(venElMar([3, 5, 2, 4, 1]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
