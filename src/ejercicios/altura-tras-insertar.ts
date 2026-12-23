import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'altura', plantilla: 'def altura(valores):\n    # Inserta los valores en un árbol de búsqueda, sin repetidos. Devuelve su altura en ramas: con un nodo es 0, y vacío, -1\n    return -1\n' },
    javascript: { funcion: 'altura', plantilla: 'function altura(valores) {\n  // Inserta los valores en un árbol de búsqueda, sin repetidos. Devuelve su altura en ramas: con un nodo es 0, y vacío, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'altura', plantilla: 'function altura(valores: number[]): number {\n  // Inserta los valores en un árbol de búsqueda, sin repetidos. Devuelve su altura en ramas: con un nodo es 0, y vacío, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "En orden", argumentos: [[1, 2, 3, 4, 5]], espera: 4 },
    { nombre: "Bien mezclados", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: 2 },
    { nombre: "Alternando", argumentos: [[1, 5, 2, 4, 3]], espera: 4 },
    { nombre: "Repetidos", argumentos: [[3, 3, 3]], espera: 0 },
    { nombre: "Vacío", argumentos: [[]], espera: -1 },
  ],
  solucion: `function altura(xs) { if (!xs.length) return -1; const r = xs[0]; return 1 + Math.max(altura(xs.filter((x) => x < r)), altura(xs.filter((x) => x > r))); }`,
} satisfies Ejercicio;
