// Lección 48.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos números sin ningún 4 hay de 0 a 2745, y de 0 a mil millones",
  salida: "1980 y 387420490",
  enPagina: {
    python: { llamada: "print(sin_cuatro(2745))\nprint(sin_cuatro(1000000000))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(sinCuatro(2745));\nconsole.log(sinCuatro(1000000000));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(sinCuatro(2745));\nconsole.log(sinCuatro(1000000000));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
