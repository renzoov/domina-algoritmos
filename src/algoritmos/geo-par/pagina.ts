// Lección 68.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La distancia al cuadrado de los dos puntos más cercanos, con una rejilla",
  salida: "2",
  enPagina: {
    python: { llamada: "print(mas_cercanos([(1, 1), (8, 6), (3, 7), (7, 1), (4, 4), (5, 3), (9, 9)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masCercanos([[1, 1], [8, 6], [3, 7], [7, 1], [4, 4], [5, 3], [9, 9]]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masCercanos([[1, 1], [8, 6], [3, 7], [7, 1], [4, 4], [5, 3], [9, 9]]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
