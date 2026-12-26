// Lección 69.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Comprobar dos multiplicaciones de matrices, una bien y otra con un número cambiado",
  salida: "si no",
  enPagina: {
    python: { llamada: "a, b = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], [[2, 1, 3], [0, 4, 1], [1, 2, 2]]\nbien, mal = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], [[2, 9, 5], [10, 15, 18], [2, 24, 8]]\nprint(*[\"si\" if parece_bien(a, b, c) else \"no\" for c in (bien, mal)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], b = [[2, 1, 3], [0, 4, 1], [1, 2, 2]];\nconst bien = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], mal = [[2, 9, 5], [10, 15, 18], [2, 24, 8]];\nconsole.log([bien, mal].map((c) => (pareceBien(a, b, c) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], b = [[2, 1, 3], [0, 4, 1], [1, 2, 2]];\nconst bien = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], mal = [[2, 9, 5], [10, 15, 18], [2, 24, 8]];\nconsole.log([bien, mal].map((c) => (pareceBien(a, b, c) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
