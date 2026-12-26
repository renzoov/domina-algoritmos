import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ultima_columna', plantilla: 'def ultima_columna(texto):\n    # Escribe todas las rotaciones del texto, ordénalas y junta la última letra de cada una. El texto acaba en $, que va antes que las letras\n    return "?"\n' },
    javascript: { funcion: 'ultimaColumna', plantilla: 'function ultimaColumna(texto) {\n  // Escribe todas las rotaciones del texto, ordénalas y junta la última letra de cada una. El texto acaba en $, que va antes que las letras\n  return "?";\n}\n' },
    typescript: { funcion: 'ultimaColumna', plantilla: 'function ultimaColumna(texto: string): string {\n  // Escribe todas las rotaciones del texto, ordénalas y junta la última letra de cada una. El texto acaba en $, que va antes que las letras\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "banana", argumentos: ["banana$"], espera: "annb$aa" },
    { nombre: "Una letra", argumentos: ["a$"], espera: "a$" },
    { nombre: "Todas iguales", argumentos: ["aaa$"], espera: "aaa$" },
    { nombre: "Con repeticiones", argumentos: ["casacasa$"], espera: "asscca$aa" },
  ],
  solucion: `function ultimaColumna(t) { return [...t].map((_, i) => t.slice(i) + t.slice(0, i)).sort().map((s) => s.at(-1)).join(''); }`,
} satisfies Ejercicio;
