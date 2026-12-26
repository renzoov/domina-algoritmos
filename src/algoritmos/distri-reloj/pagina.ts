// Lección 71.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Siete cosas que pasan en tres máquinas, dos de ellas mensajes. La hora lógica de cada una",
  salida: "1 2 1 3 1 4 5",
  enPagina: {
    python: { llamada: "print(*horas([(\"A\", \"algo\", \"\"), (\"A\", \"envia\", \"m1\"), (\"B\", \"algo\", \"\"), (\"B\", \"recibe\", \"m1\"),\n              (\"C\", \"algo\", \"\"), (\"B\", \"envia\", \"m2\"), (\"C\", \"recibe\", \"m2\")]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(horas([['A', 'algo'], ['A', 'envia', 'm1'], ['B', 'algo'], ['B', 'recibe', 'm1'],\n  ['C', 'algo'], ['B', 'envia', 'm2'], ['C', 'recibe', 'm2']]).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(horas([['A', 'algo'], ['A', 'envia', 'm1'], ['B', 'algo'], ['B', 'recibe', 'm1'],\n  ['C', 'algo'], ['B', 'envia', 'm2'], ['C', 'recibe', 'm2']]).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
