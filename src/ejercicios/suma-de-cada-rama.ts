import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sumas', plantilla: 'def sumas(arbol):\n    # El árbol viene por niveles. Cambia cada valor por la suma de su subárbol, contándolo a él. Los huecos siguen siendo null\n    return arbol\n' },
    javascript: { funcion: 'sumas', plantilla: 'function sumas(arbol) {\n  // El árbol viene por niveles. Cambia cada valor por la suma de su subárbol, contándolo a él. Los huecos siguen siendo null\n  return arbol;\n}\n' },
    typescript: { funcion: 'sumas', plantilla: 'function sumas(arbol: (number | null)[]): (number | null)[] {\n  // El árbol viene por niveles. Cambia cada valor por la suma de su subárbol, contándolo a él. Los huecos siguen siendo null\n  return arbol;\n}\n' },
  },
  pruebas: [
    { nombre: "Siete nodos", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: [28, 6, 18, 1, 3, 5, 7] },
    { nombre: "Con un hueco", argumentos: [[1, 2, 3, null, 5]], espera: [11, 7, 3, null, 5] },
    { nombre: "Negativos", argumentos: [[1, -1, 2]], espera: [2, -1, 2] },
    { nombre: "Solo la raíz", argumentos: [[9]], espera: [9] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function sumas(a) { const v = (i) => { if (i >= a.length || a[i] === null) return 0; a[i] += v(2 * i + 1) + v(2 * i + 2); return a[i]; }; v(0); return a; }`,
} satisfies Ejercicio;
