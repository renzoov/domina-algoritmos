// Lección 27.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Sacar tres veces del montículo 1 4 2 9 5 7 3, y ver lo que queda",
  salida: "1, 2 y 3; quedan 4 5 7 9",
  enPagina: {
    python: { llamada: "m = Monticulo([1, 4, 2, 9, 5, 7, 3])\nprint(m.sacar())\nprint(m.sacar())\nprint(m.sacar())\nprint(*m.datos)", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = new Monticulo([1, 4, 2, 9, 5, 7, 3]);\nconsole.log(m.sacar());\nconsole.log(m.sacar());\nconsole.log(m.sacar());\nconsole.log(m.datos.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = new Monticulo([1, 4, 2, 9, 5, 7, 3]);\nconsole.log(m.sacar());\nconsole.log(m.sacar());\nconsole.log(m.sacar());\nconsole.log(m.datos.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
