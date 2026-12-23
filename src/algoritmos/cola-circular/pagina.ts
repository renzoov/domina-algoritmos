// Lección 15.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 3 casillas: meter 7, 3 y 9, sacar uno, meter 5 y sacar todo",
  salida: "7, 3, 9 y 5",
  enPagina: {
    python: { llamada: "cola = Cola(3)\nfor n in [7, 3, 9]:\n    cola.meter(n)\nprint(cola.sacar())\ncola.meter(5)\nwhile cola.cantidad > 0:\n    print(cola.sacar())", funcion: '', plantilla: '' },
    javascript: { llamada: "const cola = new Cola(3);\nfor (const n of [7, 3, 9]) cola.meter(n);\nconsole.log(cola.sacar());\ncola.meter(5);\nwhile (cola.cantidad > 0) console.log(cola.sacar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const cola = new Cola(3);\nfor (const n of [7, 3, 9]) cola.meter(n);\nconsole.log(cola.sacar());\ncola.meter(5);\nwhile (cola.cantidad > 0) console.log(cola.sacar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
