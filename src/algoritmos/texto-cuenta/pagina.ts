// Lección 51.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las letras de «banana», de más a menos",
  salida: "a3 n2 b1",
  enPagina: {
    python: { llamada: "print(por_frecuencia(\"banana\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(porFrecuencia('banana'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(porFrecuencia('banana'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
