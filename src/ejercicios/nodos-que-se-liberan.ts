import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'liberados', plantilla: 'def liberados(palabras, palabra):\n    # La palabra está en la lista, y no hay repetidas. ¿Cuántos nodos del trie sobran al borrarla?\n    return 0\n' },
    javascript: { funcion: 'liberados', plantilla: 'function liberados(palabras, palabra) {\n  // La palabra está en la lista, y no hay repetidas. ¿Cuántos nodos del trie sobran al borrarla?\n  return 0;\n}\n' },
    typescript: { funcion: 'liberados', plantilla: 'function liberados(palabras: string[], palabra: string): number {\n  // La palabra está en la lista, y no hay repetidas. ¿Cuántos nodos del trie sobran al borrarla?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los dos últimos", argumentos: [["casa", "caso", "cama"], "cama"], espera: 2 },
    { nombre: "Es prefijo de otra", argumentos: [["sol", "sola"], "sol"], espera: 0 },
    { nombre: "Otra es su prefijo", argumentos: [["sol", "soldado"], "soldado"], espera: 4 },
    { nombre: "Está sola", argumentos: [["pan", "sol"], "pan"], espera: 3 },
    { nombre: "Es la única", argumentos: [["a"], "a"], espera: 1 },
  ],
  solucion: `function liberados(ps, p) { const o = ps.filter((x) => x !== p); let c = 0; for (let i = p.length; i > 0 && !o.some((x) => x.startsWith(p.slice(0, i))); i--) c++; return c; }`,
} satisfies Ejercicio;
