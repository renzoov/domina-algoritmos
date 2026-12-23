// Lección 40.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que llega en el rombo, con cuatro nodos",
  salida: "6",
  enPagina: {
    python: { llamada: "g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]]\nprint(flujo_maximo(g, 0, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]];\nconsole.log(flujoMaximo(g, 0, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]];\nconsole.log(flujoMaximo(g, 0, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
