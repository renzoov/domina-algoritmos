import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'dos_frutas', plantilla: 'def dos_frutas(arboles):\n    # Tienes dos cestas y en cada una cabe un solo tipo de fruta. Recoges de árboles seguidos, uno por árbol, y paras cuando no cabe. ¿Cuántas frutas, como mucho?\n    return -1\n' },
    javascript: { funcion: 'dosFrutas', plantilla: 'function dosFrutas(arboles) {\n  // Tienes dos cestas y en cada una cabe un solo tipo de fruta. Recoges de árboles seguidos, uno por árbol, y paras cuando no cabe. ¿Cuántas frutas, como mucho?\n  return -1;\n}\n' },
    typescript: { funcion: 'dosFrutas', plantilla: 'function dosFrutas(arboles: string[]): number {\n  // Tienes dos cestas y en cada una cabe un solo tipo de fruta. Recoges de árboles seguidos, uno por árbol, y paras cuando no cabe. ¿Cuántas frutas, como mucho?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres tipos", argumentos: [["pera", "higo", "pera", "kiwi", "kiwi", "pera", "higo"]], espera: 4 },
    { nombre: "Dos tipos", argumentos: [["pera", "higo", "pera"]], espera: 3 },
    { nombre: "Todos iguales", argumentos: [["kiwi", "kiwi", "kiwi"]], espera: 3 },
    { nombre: "Todos distintos", argumentos: [["a", "b", "c", "d"]], espera: 2 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
  ],
  solucion: `function dosFrutas(a) { let m = 0; for (let i = 0; i < a.length; i++) { const s = new Set(); for (let j = i; j < a.length; j++) { s.add(a[j]); if (s.size > 2) break; m = Math.max(m, j - i + 1); } } return m; }`,
} satisfies Ejercicio;
