// Lección 50.9: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Parejas entre 5, y grupos de 500 entre 1000, módulo 1000000007",
  salida: "10 y 159835829",
  enPagina: {
    python: { llamada: "tabla = Combinaciones(1000)\nprint(tabla.cuantas(5, 2))\nprint(tabla.cuantas(1000, 500))", funcion: '', plantilla: '' },
    javascript: { llamada: "const tabla = new Combinaciones(1000);\nconsole.log(tabla.cuantas(5, 2));\nconsole.log(tabla.cuantas(1000, 500));", funcion: '', plantilla: '' },
    typescript: { llamada: "const tabla = new Combinaciones(1000);\nconsole.log(tabla.cuantas(5, 2));\nconsole.log(tabla.cuantas(1000, 500));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
