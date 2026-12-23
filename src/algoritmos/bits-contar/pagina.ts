// Lección 49.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántos unos tienen 44 y 255",
  salida: "3 y 8",
  enPagina: {
    python: { llamada: "print(cuenta_unos(44))\nprint(cuenta_unos(255))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cuentaUnos(44));\nconsole.log(cuentaUnos(255));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cuentaUnos(44));\nconsole.log(cuentaUnos(255));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
