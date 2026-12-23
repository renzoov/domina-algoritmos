import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hay_ciclo', plantilla: 'def hay_ciclo(siguiente, inicio):\n    # Devuelve si, siguiendo los enlaces, nunca se llega al final. Usa O(1) de memoria extra\n    return False\n' },
    javascript: { funcion: 'hayCiclo', plantilla: 'function hayCiclo(siguiente, inicio) {\n  // Devuelve si, siguiendo los enlaces, nunca se llega al final. Usa O(1) de memoria extra\n  return false;\n}\n' },
    typescript: { funcion: 'hayCiclo', plantilla: 'function hayCiclo(siguiente: number[], inicio: number): boolean {\n  // Devuelve si, siguiendo los enlaces, nunca se llega al final. Usa O(1) de memoria extra\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "El último vuelve al tercero", argumentos: [[1, 2, 3, 4, 2], 0], espera: true },
    { nombre: "Tiene final", argumentos: [[1, 2, 3, 4, -1], 0], espera: false },
    { nombre: "Un nodo que se señala a sí mismo", argumentos: [[0], 0], espera: true },
    { nombre: "Dos nodos", argumentos: [[1, 0], 0], espera: true },
    { nombre: "Un nodo", argumentos: [[-1], 0], espera: false },
    { nombre: "Lista vacía", argumentos: [[], -1], espera: false },
  ],
  solucion: `function hayCiclo(s, i) { let a = i, b = i; while (b !== -1 && s[b] !== -1) { a = s[a]; b = s[s[b]]; if (a === b) return true; } return false; }`,
} satisfies Ejercicio;
