// Lección 34.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El laberinto del dibujo, de la esquina de arriba a la izquierda a la de abajo a la derecha",
  salida: "13",
  enPagina: {
    python: { llamada: "m = [\"..#...\", \".#..#.\", \"...#..\", \".#.#..\", \"...#..\"]\nprint(pasos(m))", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];\nconsole.log(pasos(m));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];\nconsole.log(pasos(m));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
