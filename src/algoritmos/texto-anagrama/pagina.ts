// Lección 51.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "roma y amor; masa y sama; casa y saca; casa y cosa",
  salida: "si\nsi\nsi\nno",
  enPagina: {
    python: { llamada: "for a, b in [(\"roma\", \"amor\"), (\"masa\", \"sama\"), (\"casa\", \"saca\"), (\"casa\", \"cosa\")]:\n    print(\"si\" if son_anagramas(a, b) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const [a, b] of [['roma', 'amor'], ['masa', 'sama'], ['casa', 'saca'], ['casa', 'cosa']]) {\n  console.log(sonAnagramas(a, b) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const [a, b] of [['roma', 'amor'], ['masa', 'sama'], ['casa', 'saca'], ['casa', 'cosa']]) {\n  console.log(sonAnagramas(a, b) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
