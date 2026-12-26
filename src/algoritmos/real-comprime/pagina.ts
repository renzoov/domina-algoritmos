// Lección 72.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una fila de nueve píxeles que se aclara poco a poco. Rachas sin filtrar y después de restar el anterior",
  salida: "6\n10x1 2x5 0x3",
  enPagina: {
    python: { llamada: "fila = [10, 12, 14, 16, 18, 20, 20, 20, 20]\nprint(len(rachas(fila)))\nrs = rachas(diferencias(fila))\nprint(*[f\"{x}x{n}\" for x, n in rs])\nassert recupera(rs) == fila", funcion: '', plantilla: '' },
    javascript: { llamada: "const fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];\nconsole.log(rachas(fila).length);\nconst rs = rachas(diferencias(fila));\nconsole.log(rs.map(([x, n]) => `${x}x${n}`).join(' '));\nif (recupera(rs).join() !== fila.join()) console.log('mal');", funcion: '', plantilla: '' },
    typescript: { llamada: "const fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];\nconsole.log(rachas(fila).length);\nconst rs = rachas(diferencias(fila));\nconsole.log(rs.map(([x, n]) => `${x}x${n}`).join(' '));\nif (recupera(rs).join() !== fila.join()) console.log('mal');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
