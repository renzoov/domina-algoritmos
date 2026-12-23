// Lección 15.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al meter 1, 2 y 3, sacar uno, meter 4 y sacar los demás",
  salida: "1, 2, 3 y 4",
  enPagina: {
    python: { llamada: "cola = Cola()\nfor n in [1, 2, 3]:\n    cola.meter(n)\nprint(cola.sacar())\ncola.meter(4)\nfor _ in range(3):\n    print(cola.sacar())", funcion: '', plantilla: '' },
    javascript: { llamada: "const cola = new Cola();\nfor (const n of [1, 2, 3]) cola.meter(n);\nconsole.log(cola.sacar());\ncola.meter(4);\nfor (let i = 0; i < 3; i++) console.log(cola.sacar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const cola = new Cola();\nfor (const n of [1, 2, 3]) cola.meter(n);\nconsole.log(cola.sacar());\ncola.meter(4);\nfor (let i = 0; i < 3; i++) console.log(cola.sacar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
