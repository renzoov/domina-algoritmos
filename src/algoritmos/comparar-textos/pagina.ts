// Lección 12.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con casa y casco",
  salida: "-1, porque «casa» va primero",
  enPagina: {
    python: { llamada: "print(comparar(\"casa\", \"casco\"), comparar(\"soldado\", \"sol\"), comparar(\"luz\", \"luz\"), comparar(\"10\", \"9\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(comparar('casa', 'casco'), comparar('soldado', 'sol'), comparar('luz', 'luz'), comparar('10', '9'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(comparar('casa', 'casco'), comparar('soldado', 'sol'), comparar('luz', 'luz'), comparar('10', '9'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
