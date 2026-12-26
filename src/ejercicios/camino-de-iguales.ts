import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camino_de_iguales', plantilla: 'def camino_de_iguales(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2, null es un hueco). ¿Cuántas ramas tiene el camino más largo en el que todos los nodos valen lo mismo?\n    return -1\n' },
    javascript: { funcion: 'caminoDeIguales', plantilla: 'function caminoDeIguales(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2, null es un hueco). ¿Cuántas ramas tiene el camino más largo en el que todos los nodos valen lo mismo?\n  return -1;\n}\n' },
    typescript: { funcion: 'caminoDeIguales', plantilla: 'function caminoDeIguales(arbol: (number | null)[]): number {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2, null es un hueco). ¿Cuántas ramas tiene el camino más largo en el que todos los nodos valen lo mismo?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Baja por un lado", argumentos: [[5, 4, 5, 1, 1, null, 5]], espera: 2 },
    { nombre: "Gira en un hijo", argumentos: [[1, 4, 5, 4, 4, null, 5]], espera: 2 },
    { nombre: "Todos iguales", argumentos: [[7, 7, 7, 7, 7]], espera: 3 },
    { nombre: "Ninguno", argumentos: [[1, 2, 3]], espera: 0 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function caminoDeIguales(a) { let m = 0; const f = (i, v) => { if (i >= a.length || a[i] === null) return 0; const x = f(2 * i + 1, a[i]), y = f(2 * i + 2, a[i]); m = Math.max(m, x + y); return a[i] === v ? 1 + Math.max(x, y) : 0; }; f(0, null); return m; }`,
} satisfies Ejercicio;
