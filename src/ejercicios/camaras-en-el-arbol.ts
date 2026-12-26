import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camaras', plantilla: 'def camaras(arbol):\n    # El árbol viene por niveles. Una cámara en un nodo vigila ese nodo, su padre y sus hijos. ¿Cuántas hacen falta, como mínimo, para vigilarlos todos?\n    return -1\n' },
    javascript: { funcion: 'camaras', plantilla: 'function camaras(arbol) {\n  // El árbol viene por niveles. Una cámara en un nodo vigila ese nodo, su padre y sus hijos. ¿Cuántas hacen falta, como mínimo, para vigilarlos todos?\n  return -1;\n}\n' },
    typescript: { funcion: 'camaras', plantilla: 'function camaras(arbol: (number | null)[]): number {\n  // El árbol viene por niveles. Una cámara en un nodo vigila ese nodo, su padre y sus hijos. ¿Cuántas hacen falta, como mínimo, para vigilarlos todos?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Una basta", argumentos: [[0, 0, null, 0, 0]], espera: 1 },
    { nombre: "Dos", argumentos: [[0, 0, null, 0, null, null, null, 0, null, null, null, null, null, null, null, null, 0]], espera: 2 },
    { nombre: "Solo la raíz", argumentos: [[0]], espera: 1 },
    { nombre: "Siete", argumentos: [[0, 0, 0, 0, 0, 0, 0]], espera: 2 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function camaras(a) { let n = 0; const f = (i) => { if (i >= a.length || a[i] === null) return 1; const x = f(2 * i + 1), y = f(2 * i + 2); if (x === 0 || y === 0) { n++; return 2; } return x === 2 || y === 2 ? 1 : 0; }; if (a.length && f(0) === 0) n++; return n; }`,
} satisfies Ejercicio;
