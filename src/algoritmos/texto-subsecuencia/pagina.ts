// Lección 51.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Son subsecuencias de «murcielago» las palabras «mulo» y «lomo»?",
  salida: "si\nno",
  enPagina: {
    python: { llamada: "print(\"si\" if es_subsecuencia(\"mulo\", \"murcielago\") else \"no\")\nprint(\"si\" if es_subsecuencia(\"lomo\", \"murcielago\") else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(esSubsecuencia('mulo', 'murcielago') ? 'si' : 'no');\nconsole.log(esSubsecuencia('lomo', 'murcielago') ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(esSubsecuencia('mulo', 'murcielago') ? 'si' : 'no');\nconsole.log(esSubsecuencia('lomo', 'murcielago') ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
