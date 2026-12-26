// Lección 69.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Comparaciones para «ordenar» 1000 números ya ordenados: con el último de pivote y con uno al azar",
  salida: "499500 12316",
  enPagina: {
    python: { llamada: "xs = list(range(1000))\nprint(comparaciones(xs, False), comparaciones(xs, True))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = Array.from({ length: 1000 }, (_, i) => i);\nconsole.log(comparaciones(xs, false), comparaciones(xs, true));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = Array.from({ length: 1000 }, (_, i) => i);\nconsole.log(comparaciones(xs, false), comparaciones(xs, true));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
