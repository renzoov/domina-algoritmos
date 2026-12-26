// Lección 62.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Reconstruir el árbol de preorden 3 9 1 2 7 e inorden 1 9 2 3 7, escrito en postorden",
  salida: "1 2 9 7 3",
  enPagina: {
    python: { llamada: "print(*postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7])))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7])).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7])).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
