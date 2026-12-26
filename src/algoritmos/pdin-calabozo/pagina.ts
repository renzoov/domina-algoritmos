// Lección 65.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Vida mínima para cruzar un calabozo de 3 por 3",
  salida: "6",
  enPagina: {
    python: { llamada: "print(vida_minima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(vidaMinima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(vidaMinima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
