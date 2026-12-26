// Lección 63.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas palabras tiene la escalera más corta de masa a peso",
  salida: "4",
  enPagina: {
    python: { llamada: "print(escalera(\"masa\", \"peso\", [\"casa\", \"cosa\", \"mesa\", \"pesa\", \"coso\", \"peso\"]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(escalera('masa', 'peso', ['casa', 'cosa', 'mesa', 'pesa', 'coso', 'peso']));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(escalera('masa', 'peso', ['casa', 'cosa', 'mesa', 'pesa', 'coso', 'peso']));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
