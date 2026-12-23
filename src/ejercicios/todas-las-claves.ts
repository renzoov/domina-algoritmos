import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'claves', plantilla: 'def claves(letras, largo):\n    # Todas las claves de ese largo con esas letras, en orden\n    return []\n' },
    javascript: { funcion: 'claves', plantilla: 'function claves(letras, largo) {\n  // Todas las claves de ese largo con esas letras, en orden\n  return [];\n}\n' },
    typescript: { funcion: 'claves', plantilla: 'function claves(letras: string[], largo: number): string[] {\n  // Todas las claves de ese largo con esas letras, en orden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Dos letras, largo 2", argumentos: [["a", "b"], 2], espera: ["aa", "ab", "ba", "bb"] },
    { nombre: "Una letra", argumentos: [["x"], 3], espera: ["xxx"] },
    { nombre: "Largo 1", argumentos: [["a", "b", "c"], 1], espera: ["a", "b", "c"] },
    { nombre: "Dos letras, largo 3", argumentos: [["0", "1"], 3], espera: ["000", "001", "010", "011", "100", "101", "110", "111"] },
  ],
  solucion: `function claves(l, k) { let r = ['']; for (let i = 0; i < k; i++) r = r.flatMap((c) => l.map((x) => c + x)); return r; }`,
} satisfies Ejercicio;
