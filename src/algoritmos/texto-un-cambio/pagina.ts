// Lección 51.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "casa y caza; sol y sola; gato y pata; luz y luz",
  salida: "si\nsi\nno\nsi",
  enPagina: {
    python: { llamada: "for a, b in [(\"casa\", \"caza\"), (\"sol\", \"sola\"), (\"gato\", \"pata\"), (\"luz\", \"luz\")]:\n    print(\"si\" if un_cambio(a, b) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const [a, b] of [['casa', 'caza'], ['sol', 'sola'], ['gato', 'pata'], ['luz', 'luz']]) {\n  console.log(unCambio(a, b) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const [a, b] of [['casa', 'caza'], ['sol', 'sola'], ['gato', 'pata'], ['luz', 'luz']]) {\n  console.log(unCambio(a, b) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
