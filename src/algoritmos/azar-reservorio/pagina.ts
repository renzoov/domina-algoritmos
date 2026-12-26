// Lección 69.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Tres números elegidos al azar de un flujo del 1 al 100",
  salida: "6 60 20",
  enPagina: {
    python: { llamada: "print(*muestra(range(1, 101), 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(muestra(Array.from({ length: 100 }, (_, i) => i + 1), 3).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(muestra(Array.from({ length: 100 }, (_, i) => i + 1), 3).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
