// Lección 52.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La tabla de «ABABC» y dónde está en «ABABABC»",
  salida: "0 0 1 2 0\n2",
  enPagina: {
    python: { llamada: "print(*tabla(\"ABABC\"))\nprint(*buscar(\"ABABABC\", \"ABABC\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(tabla('ABABC').join(' '));\nconsole.log(buscar('ABABABC', 'ABABC').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(tabla('ABABC').join(' '));\nconsole.log(buscar('ABABABC', 'ABABC').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
