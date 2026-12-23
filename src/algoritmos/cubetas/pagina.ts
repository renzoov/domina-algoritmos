// Lección 22.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 42, 7, 58, 31, 49, 12, 85 y 37",
  salida: "7 12 31 37 42 49 58 85",
  enPagina: {
    python: { llamada: "print(*ordenar([42, 7, 58, 31, 49, 12, 85, 37]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ordenar([42, 7, 58, 31, 49, 12, 85, 37]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ordenar([42, 7, 58, 31, 49, 12, 85, 37]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
