// Lección 54.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Pasos que da (a+)+b con 5, 10 y 20 letras «a» y ninguna «b»",
  salida: "31\n1023\n1048575",
  enPagina: {
    python: { llamada: "for n in [5, 10, 20]:\n    print(pasos(n))", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const n of [5, 10, 20]) console.log(pasos(n));", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const n of [5, 10, 20]) console.log(pasos(n));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
