// Lección 22.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 170, 45, 75, 90, 2, 24 y 66",
  salida: "2 24 45 66 75 90 170",
  enPagina: {
    python: { llamada: "print(*ordenar([170, 45, 75, 90, 2, 24, 66]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ordenar([170, 45, 75, 90, 2, 24, 66]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ordenar([170, 45, 75, 90, 2, 24, 66]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
