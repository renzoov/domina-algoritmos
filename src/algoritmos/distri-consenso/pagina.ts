// Lección 71.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cinco servidores con 5, 5, 4, 3 y 3 apuntes. ¿Gana quien tiene 5? ¿Y quien tiene 3? ¿Cuántos apuntes son definitivos?",
  salida: "si no\n4",
  enPagina: {
    python: { llamada: "apuntes = [5, 5, 4, 3, 3]\nprint(*[\"si\" if gana(apuntes, c) else \"no\" for c in (0, 4)])\nprint(definitivos(apuntes))", funcion: '', plantilla: '' },
    javascript: { llamada: "const apuntes = [5, 5, 4, 3, 3];\nconsole.log([0, 4].map((c) => (gana(apuntes, c) ? 'si' : 'no')).join(' '));\nconsole.log(definitivos(apuntes));", funcion: '', plantilla: '' },
    typescript: { llamada: "const apuntes = [5, 5, 4, 3, 3];\nconsole.log([0, 4].map((c) => (gana(apuntes, c) ? 'si' : 'no')).join(' '));\nconsole.log(definitivos(apuntes));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
