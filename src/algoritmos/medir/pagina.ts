// Lo que necesita la lección 7.1. No lleva ejercicio: el resultado cambia en cada equipo.
import type { Pagina } from '../pagina';

const js = { llamada: 'let total = 0;\nconst ms = medir(() => { for (let i = 0; i < 1_000_000; i++) total += i; }, 5);\nconsole.log(ms.toFixed(3) + " ms");', funcion: 'medir', plantilla: '' };

export default {
  ejemplo: 'Al medir una tarea',
  salida: 'el menor de los tiempos, distinto en cada equipo',
  enPagina: {
    python: { llamada: 'ms = medir(lambda: sum(range(1_000_000)), 5)\nprint(f"{ms:.3f} ms")', funcion: 'medir', plantilla: '' },
    javascript: js,
    typescript: js,
  },
  pruebas: [],
} satisfies Pagina;
