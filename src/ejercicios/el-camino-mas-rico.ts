import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camino_mas_rico', plantilla: 'def camino_mas_rico(arbol):\n    # El árbol viene por niveles. Un camino va de un nodo a otro por las ramas, sin repetir, y puede no pasar por la raíz. ¿Cuál es la mayor suma? Tiene al menos un nodo\n    return None\n' },
    javascript: { funcion: 'caminoMasRico', plantilla: 'function caminoMasRico(arbol) {\n  // El árbol viene por niveles. Un camino va de un nodo a otro por las ramas, sin repetir, y puede no pasar por la raíz. ¿Cuál es la mayor suma? Tiene al menos un nodo\n  return null;\n}\n' },
    typescript: { funcion: 'caminoMasRico', plantilla: 'function caminoMasRico(arbol: (number | null)[]): number {\n  // El árbol viene por niveles. Un camino va de un nodo a otro por las ramas, sin repetir, y puede no pasar por la raíz. ¿Cuál es la mayor suma? Tiene al menos un nodo\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Gira abajo", argumentos: [[-10, 9, 20, null, null, 15, 7]], espera: 42 },
    { nombre: "Pasa por la raíz", argumentos: [[1, 2, 3]], espera: 6 },
    { nombre: "Todos negativos", argumentos: [[-3, -1, -2]], espera: -1 },
    { nombre: "Un lado resta", argumentos: [[5, -4, 6]], espera: 11 },
    { nombre: "Uno", argumentos: [[-7]], espera: -7 },
  ],
  solucion: `function caminoMasRico(a) { let m = -Infinity; const f = (i) => { if (i >= a.length || a[i] === null) return 0; const x = Math.max(0, f(2 * i + 1)), y = Math.max(0, f(2 * i + 2)); m = Math.max(m, a[i] + x + y); return a[i] + Math.max(x, y); }; f(0); return m; }`,
} satisfies Ejercicio;
