// Lección 14.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al escribir, deshacer, rehacer y cambiar de camino",
  salida: "sol, sol y mar, sol y luz",
  enPagina: {
    python: { llamada: "editor = Editor()\neditor.escribir(\"sol\")\neditor.escribir(\" y mar\")\neditor.deshacer()\nprint(editor.texto)\neditor.rehacer()\nprint(editor.texto)\neditor.deshacer()\neditor.escribir(\" y luz\")\neditor.rehacer()\nprint(editor.texto)", funcion: '', plantilla: '' },
    javascript: { llamada: "const editor = new Editor();\neditor.escribir('sol');\neditor.escribir(' y mar');\neditor.deshacer();\nconsole.log(editor.texto);\neditor.rehacer();\nconsole.log(editor.texto);\neditor.deshacer();\neditor.escribir(' y luz');\neditor.rehacer();\nconsole.log(editor.texto);", funcion: '', plantilla: '' },
    typescript: { llamada: "const editor = new Editor();\neditor.escribir('sol');\neditor.escribir(' y mar');\neditor.deshacer();\nconsole.log(editor.texto);\neditor.rehacer();\nconsole.log(editor.texto);\neditor.deshacer();\neditor.escribir(' y luz');\neditor.rehacer();\nconsole.log(editor.texto);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
