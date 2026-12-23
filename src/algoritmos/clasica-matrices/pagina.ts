// Lección 47.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las cuatro matrices del dibujo: las multiplicaciones mínimas",
  salida: "2200",
  enPagina: {
    python: { llamada: "ls = [10, 20, 5, 30, 6]\nprint(menos_cuentas(ls))", funcion: '', plantilla: '' },
    javascript: { llamada: "const ls = [10, 20, 5, 30, 6];\nconsole.log(menosCuentas(ls));", funcion: '', plantilla: '' },
    typescript: { llamada: "const ls = [10, 20, 5, 30, 6];\nconsole.log(menosCuentas(ls));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
