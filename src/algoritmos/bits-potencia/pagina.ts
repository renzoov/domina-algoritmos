// Lección 49.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Son potencias de dos 64 y 40? ¿Cuál es la siguiente a 40?",
  salida: "sí, no y 64",
  enPagina: {
    python: { llamada: "print(\"si\" if es_potencia(64) else \"no\")\nprint(\"si\" if es_potencia(40) else \"no\")\nprint(siguiente(40))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(esPotencia(64) ? 'si' : 'no');\nconsole.log(esPotencia(40) ? 'si' : 'no');\nconsole.log(siguiente(40));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(esPotencia(64) ? 'si' : 'no');\nconsole.log(esPotencia(40) ? 'si' : 'no');\nconsole.log(siguiente(40));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
