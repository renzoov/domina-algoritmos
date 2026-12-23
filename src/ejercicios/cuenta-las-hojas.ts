import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hojas', plantilla: 'def hojas(arbol):\n    # El árbol viene por niveles: los hijos de la posición i están en 2i+1 y 2i+2, y null es un hueco. ¿Cuántas hojas tiene?\n    return 0\n' },
    javascript: { funcion: 'hojas', plantilla: 'function hojas(arbol) {\n  // El árbol viene por niveles: los hijos de la posición i están en 2i+1 y 2i+2, y null es un hueco. ¿Cuántas hojas tiene?\n  return 0;\n}\n' },
    typescript: { funcion: 'hojas', plantilla: 'function hojas(arbol: (number | null)[]): number {\n  // El árbol viene por niveles: los hijos de la posición i están en 2i+1 y 2i+2, y null es un hueco. ¿Cuántas hojas tiene?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Perfecto", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: 4 },
    { nombre: "Con huecos", argumentos: [[8, 3, 10, 1, 6, null, 14]], espera: 3 },
    { nombre: "Un hijo", argumentos: [[1, 2]], espera: 1 },
    { nombre: "Solo la raíz", argumentos: [[9]], espera: 1 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function hojas(a) { const hay = (i) => i < a.length && a[i] !== null; let c = 0; for (let i = 0; i < a.length; i++) if (hay(i) && !hay(2 * i + 1) && !hay(2 * i + 2)) c++; return c; }`,
} satisfies Ejercicio;
