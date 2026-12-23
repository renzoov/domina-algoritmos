import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'nodos', plantilla: 'def nodos(palabras):\n    # ¿Cuántos nodos tiene un trie con estas palabras, sin contar la raíz?\n    return 0\n' },
    javascript: { funcion: 'nodos', plantilla: 'function nodos(palabras) {\n  // ¿Cuántos nodos tiene un trie con estas palabras, sin contar la raíz?\n  return 0;\n}\n' },
    typescript: { funcion: 'nodos', plantilla: 'function nodos(palabras: string[]): number {\n  // ¿Cuántos nodos tiene un trie con estas palabras, sin contar la raíz?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Comparten el principio", argumentos: [["casa", "caso", "cama"]], espera: 7 },
    { nombre: "Una dentro de otra", argumentos: [["sol", "sola"]], espera: 4 },
    { nombre: "No comparten nada", argumentos: [["ab", "cd"]], espera: 4 },
    { nombre: "Repetida", argumentos: [["pan", "pan"]], espera: 3 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function nodos(ps) { const s = new Set(); for (const p of ps) for (let i = 1; i <= p.length; i++) s.add(p.slice(0, i)); return s.size; }`,
} satisfies Ejercicio;
