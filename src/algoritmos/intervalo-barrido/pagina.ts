// Lección 60.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Visitas de 9-12, 10-11, 11-14, 11-13 y 13-15: cuánta gente a la vez, y desde cuándo",
  salida: "3 11",
  enPagina: {
    python: { llamada: "print(*mas_gente([(9, 12), (10, 11), (11, 14), (11, 13), (13, 15)]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(masGente([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(masGente([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
