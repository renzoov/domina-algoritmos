// Lección 49.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El −5 en 8 bits, y qué número es 11111011 leído con signo",
  salida: "11111011 y −5",
  enPagina: {
    python: { llamada: "print(en_bits(-5))\nprint(con_signo(251))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(enBits(-5));\nconsole.log(conSigno(251));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(enBits(-5));\nconsole.log(conSigno(251));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
