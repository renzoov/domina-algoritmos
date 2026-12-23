import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sugiere', plantilla: 'def sugiere(palabras, escrito):\n    # Después de cada letra escrita, devuelve hasta 3 palabras que empiecen por lo escrito hasta ahí, en orden alfabético\n    return []\n' },
    javascript: { funcion: 'sugiere', plantilla: 'function sugiere(palabras, escrito) {\n  // Después de cada letra escrita, devuelve hasta 3 palabras que empiecen por lo escrito hasta ahí, en orden alfabético\n  return [];\n}\n' },
    typescript: { funcion: 'sugiere', plantilla: 'function sugiere(palabras: string[], escrito: string): string[][] {\n  // Después de cada letra escrita, devuelve hasta 3 palabras que empiecen por lo escrito hasta ahí, en orden alfabético\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres letras", argumentos: [["casa", "caso", "cama", "cara", "sol"], "cas"], espera: [["cama", "cara", "casa"], ["cama", "cara", "casa"], ["casa", "caso"]] },
    { nombre: "Se acaba el camino", argumentos: [["sol", "sal"], "sox"], espera: [["sal", "sol"], ["sol"], []] },
    { nombre: "Nada desde el principio", argumentos: [["pan"], "xy"], espera: [[], []] },
    { nombre: "La palabra entera", argumentos: [["pan", "panal"], "pan"], espera: [["pan", "panal"], ["pan", "panal"], ["pan", "panal"]] },
  ],
  solucion: `function sugiere(ps, e) { const o = [...ps].sort(); return [...e].map((_, i) => o.filter((p) => p.startsWith(e.slice(0, i + 1))).slice(0, 3)); }`,
} satisfies Ejercicio;
