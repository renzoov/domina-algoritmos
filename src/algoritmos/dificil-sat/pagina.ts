// Lección 70.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dos fórmulas: (1 o 2)(no 1 o 3)(no 3 o 4)(no 2 o 4)(no 1 o no 4), y otra que no tiene solución",
  salida: "0 1 0 1\nno",
  enPagina: {
    python: { llamada: "print(*[int(v) for v in resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]])])\nprint(\"si\" if resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]]).map(Number).join(' '));\nconsole.log(resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]])!.map(Number).join(' '));\nconsole.log(resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
