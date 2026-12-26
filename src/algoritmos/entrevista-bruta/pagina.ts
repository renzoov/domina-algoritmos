// Lección 67.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los seguidos más largos en 8, 3, 20, 5, 4, 6, por fuerza bruta",
  salida: "4",
  enPagina: {
    python: { llamada: "print(seguidos([8, 3, 20, 5, 4, 6]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(seguidos([8, 3, 20, 5, 4, 6]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(seguidos([8, 3, 20, 5, 4, 6]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
