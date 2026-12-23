// Lección 41.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que mide la mejor vuelta por los seis sitios",
  salida: "73",
  enPagina: {
    python: { llamada: "g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]]\nprint(viajante(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]];\nconsole.log(viajante(g));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]];\nconsole.log(viajante(g));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
