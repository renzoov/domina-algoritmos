// Lección 72.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dos personas acuerdan una clave hablando en público, con p = 23 y g = 5. Lo que envía cada una y la clave de las dos",
  salida: "8 19\n2 2",
  enPagina: {
    python: { llamada: "print(envia_ana, envia_luis)\nprint(clave_ana, clave_luis)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(enviaAna, enviaLuis);\nconsole.log(claveAna, claveLuis);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(enviaAna, enviaLuis);\nconsole.log(claveAna, claveLuis);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
