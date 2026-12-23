// Lección 37.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El laberinto de la sección 34, ahora con una pista",
  salida: "13",
  enPagina: {
    python: { llamada: "m = [\"..#...\", \".#..#.\", \"...#..\", \".#.#..\", \"...#..\"]\nprint(pasos(m))", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];\nconsole.log(pasos(m));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];\nconsole.log(pasos(m));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
