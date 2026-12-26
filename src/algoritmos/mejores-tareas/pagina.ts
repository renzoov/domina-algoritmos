// Lección 64.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Turnos para AAABBC y para AAABBBCDE, con 2 de descanso entre iguales",
  salida: "7 9",
  enPagina: {
    python: { llamada: "print(turnos(\"AAABBC\", 2), turnos(\"AAABBBCDE\", 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(turnos('AAABBC', 2), turnos('AAABBBCDE', 2));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(turnos('AAABBC', 2), turnos('AAABBBCDE', 2));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
