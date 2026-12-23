// Lección 18.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con pilas de 3, 6, 7 y 10 platos, y 8 o 4 horas",
  salida: "4 y 10",
  enPagina: {
    python: { llamada: "print(platos_por_hora([3, 6, 7, 10], 8))\nprint(platos_por_hora([3, 6, 7, 10], 4))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(platosPorHora([3, 6, 7, 10], 8));\nconsole.log(platosPorHora([3, 6, 7, 10], 4));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(platosPorHora([3, 6, 7, 10], 8));\nconsole.log(platosPorHora([3, 6, 7, 10], 4));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
