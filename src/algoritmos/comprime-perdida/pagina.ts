// Lección 55.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ocho tonos de gris, redondeados de 32 en 32, y el mayor error",
  salida: "96 96 96 96 192 192 192 192\n12",
  enPagina: {
    python: { llamada: "tonos = [98, 101, 97, 103, 180, 184, 181, 186]\nnuevos = redondea(tonos, 32)\nprint(*nuevos)\nprint(mayor_error(tonos, nuevos))", funcion: '', plantilla: '' },
    javascript: { llamada: "const tonos = [98, 101, 97, 103, 180, 184, 181, 186], nuevos = redondea(tonos, 32);\nconsole.log(nuevos.join(' '));\nconsole.log(mayorError(tonos, nuevos));", funcion: '', plantilla: '' },
    typescript: { llamada: "const tonos = [98, 101, 97, 103, 180, 184, 181, 186], nuevos = redondea(tonos, 32);\nconsole.log(nuevos.join(' '));\nconsole.log(mayorError(tonos, nuevos));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
