// Lección 37.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los muros que hay que romper, como mínimo, en el mapa del dibujo",
  salida: "2",
  enPagina: {
    python: { llamada: "m = [\"..#..#\", \"#.#.#.\", \"####..\", \"..#.##\", \"#...#.\"]\nprint(romper(m))", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = ['..#..#', '#.#.#.', '####..', '..#.##', '#...#.'];\nconsole.log(romper(m));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = ['..#..#', '#.#.#.', '####..', '..#.##', '#...#.'];\nconsole.log(romper(m));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
