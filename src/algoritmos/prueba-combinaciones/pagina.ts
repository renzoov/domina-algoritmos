// Lección 45.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Todas las parejas de 4 personas",
  salida: "12 13 14 23 24 34",
  enPagina: {
    python: { llamada: "print(*equipos(4, 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(equipos(4, 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(equipos(4, 2).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
