// Lección 33.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Contar el grado de cada nodo leyendo la lista de aristas una vez",
  salida: "2 3 2 2 1",
  enPagina: {
    python: { llamada: "a = [(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)]\nprint(*grados(5, a))", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]];\nconsole.log(grados(5, a).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]];\nconsole.log(grados(5, a).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
