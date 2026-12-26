import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ramas_entre', plantilla: 'def ramas_entre(arbol, a, b):\n    # El árbol viene por niveles, sin valores repetidos, y a y b están en él. ¿Cuántas ramas hay que recorrer para ir de a hasta b?\n    return -1\n' },
    javascript: { funcion: 'ramasEntre', plantilla: 'function ramasEntre(arbol, a, b) {\n  // El árbol viene por niveles, sin valores repetidos, y a y b están en él. ¿Cuántas ramas hay que recorrer para ir de a hasta b?\n  return -1;\n}\n' },
    typescript: { funcion: 'ramasEntre', plantilla: 'function ramasEntre(arbol: (number | null)[], a: number, b: number): number {\n  // El árbol viene por niveles, sin valores repetidos, y a y b están en él. ¿Cuántas ramas hay que recorrer para ir de a hasta b?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cada uno por un lado", argumentos: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 7, 0], espera: 5 },
    { nombre: "Uno encima del otro", argumentos: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4], espera: 2 },
    { nombre: "Hermanos", argumentos: [[1, 2, 3], 2, 3], espera: 2 },
    { nombre: "El mismo", argumentos: [[1, 2, 3], 3, 3], espera: 0 },
  ],
  solucion: `function ramasEntre(t, a, b) { let i = t.indexOf(a), j = t.indexOf(b), n = 0; while (i !== j) { if (i > j) i = (i - 1) >> 1; else j = (j - 1) >> 1; n++; } return n; }`,
} satisfies Ejercicio;
