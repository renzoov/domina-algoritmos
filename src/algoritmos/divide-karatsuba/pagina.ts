// Lección 43.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "1234 × 5678",
  salida: "7006652",
  enPagina: {
    python: { llamada: "print(karatsuba(1234, 5678))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(karatsuba(1234, 5678));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(karatsuba(1234, 5678));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
