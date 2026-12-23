import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'equilibrado', plantilla: 'def equilibrado(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Difieren en 1 como mucho las alturas de los dos lados, en todos los nodos?\n    return True\n' },
    javascript: { funcion: 'equilibrado', plantilla: 'function equilibrado(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Difieren en 1 como mucho las alturas de los dos lados, en todos los nodos?\n  return true;\n}\n' },
    typescript: { funcion: 'equilibrado', plantilla: 'function equilibrado(arbol: (number | null)[]): boolean {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Difieren en 1 como mucho las alturas de los dos lados, en todos los nodos?\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Perfecto", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: true },
    { nombre: "Un lado algo más alto", argumentos: [[8, 3, 10, 1, 6, null, 14]], espera: true },
    { nombre: "Demasiado alto", argumentos: [[3, 2, null, 1]], espera: false },
    { nombre: "El fallo está abajo", argumentos: [[5, 3, 8, 2, null, 7, 9, 1]], espera: false },
    { nombre: "Vacío", argumentos: [[]], espera: true },
  ],
  solucion: `function equilibrado(a) { const v = (i) => { if (i >= a.length || a[i] === null) return 0; const x = v(2 * i + 1), y = v(2 * i + 2); return x < 0 || y < 0 || Math.abs(x - y) > 1 ? -1 : 1 + Math.max(x, y); }; return v(0) >= 0; }`,
} satisfies Ejercicio;
