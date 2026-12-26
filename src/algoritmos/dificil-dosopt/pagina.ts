// Lección 70.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ocho paradas. Lo que mide la ruta yendo siempre a la más cercana, y después de mejorarla",
  salida: "32 26",
  enPagina: {
    python: { llamada: "ruta = a_la_mas_cercana([(4, 4), (9, 3), (5, 1), (0, 2), (3, 1), (6, 2), (6, 1), (5, 0)])\nprint(largo(ruta), largo(mejora(ruta)))", funcion: '', plantilla: '' },
    javascript: { llamada: "const ruta = aLaMasCercana([[4, 4], [9, 3], [5, 1], [0, 2], [3, 1], [6, 2], [6, 1], [5, 0]]);\nconsole.log(largo(ruta), largo(mejora(ruta)));", funcion: '', plantilla: '' },
    typescript: { llamada: "const ruta = aLaMasCercana([[4, 4], [9, 3], [5, 1], [0, 2], [3, 1], [6, 2], [6, 1], [5, 0]]);\nconsole.log(largo(ruta), largo(mejora(ruta)));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
