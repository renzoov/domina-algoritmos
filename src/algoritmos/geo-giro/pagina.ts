// Lección 68.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Hacia dónde se gira al ir de a a b y de b a c",
  salida: "izquierda derecha recto",
  enPagina: {
    python: { llamada: "print(giro((0, 0), (4, 1), (5, 4)), giro((0, 0), (4, 1), (6, 0)), giro((0, 0), (2, 1), (6, 3)))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(giro([0, 0], [4, 1], [5, 4]), giro([0, 0], [4, 1], [6, 0]), giro([0, 0], [2, 1], [6, 3]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(giro([0, 0], [4, 1], [5, 4]), giro([0, 0], [4, 1], [6, 0]), giro([0, 0], [2, 1], [6, 3]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
