// Lección 69.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Visitas distintas calculadas con 256 números pequeños. Las de verdad: 1000 y 20000",
  salida: "1043 19246",
  enPagina: {
    python: { llamada: "print(*[distintos(f\"visita{i % n}\" for i in range(2 * n)) for n in (1000, 20000)])", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log([1000, 20000].map((n) => distintos(Array.from({ length: 2 * n }, (_, i) => `visita${i % n}`))).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log([1000, 20000].map((n) => distintos(Array.from({ length: 2 * n }, (_, i) => `visita${i % n}`))).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
