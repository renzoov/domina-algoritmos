// Lección 49.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los bits 3 y 2 del 42: consultar, encender, apagar y cambiar",
  salida: "1 42 34 34, y 0 46 42 46",
  enPagina: {
    python: { llamada: "print(*un_bit(42, 3))\nprint(*un_bit(42, 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(unBit(42, 3).join(' '));\nconsole.log(unBit(42, 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(unBit(42, 3).join(' '));\nconsole.log(unBit(42, 2).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
