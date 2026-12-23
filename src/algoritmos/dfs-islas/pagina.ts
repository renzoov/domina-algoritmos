// Lección 35.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Contar las islas del mapa del dibujo",
  salida: "5",
  enPagina: {
    python: { llamada: "m = [\"##..#\", \"#...#\", \"..#..\", \"##.##\"]\nprint(islas(m))", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = ['##..#', '#...#', '..#..', '##.##'];\nconsole.log(islas(m));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = ['##..#', '#...#', '..#..', '##.##'];\nconsole.log(islas(m));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
