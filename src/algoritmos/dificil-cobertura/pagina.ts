// Lección 70.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cámaras en los cruces 0 a 6 para vigilar las calles 0-1, 0-2, 0-3, 3-4, 3-5 y 5-6",
  salida: "0 1 3 4 5 6",
  enPagina: {
    python: { llamada: "print(*sorted(camaras([(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)])))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log([...camaras([[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]])].sort((a, b) => a - b).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log([...camaras([[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]])].sort((a, b) => a - b).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
