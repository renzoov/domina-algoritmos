import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'con_todas', plantilla: 'def con_todas(paginas, palabras):\n    # ¿Qué páginas (su posición) tienen TODAS las palabras? Construye antes un índice: de cada palabra, la lista de páginas donde sale. Las palabras van separadas por un espacio\n    return None\n' },
    javascript: { funcion: 'conTodas', plantilla: 'function conTodas(paginas, palabras) {\n  // ¿Qué páginas (su posición) tienen TODAS las palabras? Construye antes un índice: de cada palabra, la lista de páginas donde sale. Las palabras van separadas por un espacio\n  return null;\n}\n' },
    typescript: { funcion: 'conTodas', plantilla: 'function conTodas(paginas: string[], palabras: string[]): number[] {\n  // ¿Qué páginas (su posición) tienen TODAS las palabras? Construye antes un índice: de cada palabra, la lista de páginas donde sale. Las palabras van separadas por un espacio\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos palabras", argumentos: [["el gato negro", "el perro", "gato y perro negro"], ["gato", "negro"]], espera: [0, 2] },
    { nombre: "Una no existe", argumentos: [["el gato"], ["gato", "azul"]], espera: [] },
    { nombre: "Palabra entera", argumentos: [["gatos y mas gatos", "un gato"], ["gato"]], espera: [1] },
    { nombre: "Repetida en la página", argumentos: [["sol sol sol", "sol"], ["sol"]], espera: [0, 1] },
  ],
  solucion: `function conTodas(ps, ws) { const s = ps.map((p) => new Set(p.split(' '))); return ps.map((_, i) => i).filter((i) => ws.every((w) => s[i].has(w))); }`,
} satisfies Ejercicio;
