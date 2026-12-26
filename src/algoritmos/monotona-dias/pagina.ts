// Lección 59.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos días faltan para uno más cálido, con 20, 18, 19, 23, 21, 24",
  salida: "3 1 1 2 1 0",
  enPagina: {
    python: { llamada: "print(*dias([20, 18, 19, 23, 21, 24]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(dias([20, 18, 19, 23, 21, 24]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(dias([20, 18, 19, 23, 21, 24]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
