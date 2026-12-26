import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'unos_seguidos', plantilla: 'def unos_seguidos(bits, cambios):\n    # Puedes cambiar como mucho «cambios» ceros por unos. ¿Cuál es la fila más larga de unos seguidos que consigues?\n    return -1\n' },
    javascript: { funcion: 'unosSeguidos', plantilla: 'function unosSeguidos(bits, cambios) {\n  // Puedes cambiar como mucho «cambios» ceros por unos. ¿Cuál es la fila más larga de unos seguidos que consigues?\n  return -1;\n}\n' },
    typescript: { funcion: 'unosSeguidos', plantilla: 'function unosSeguidos(bits: number[], cambios: number): number {\n  // Puedes cambiar como mucho «cambios» ceros por unos. ¿Cuál es la fila más larga de unos seguidos que consigues?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Un cambio", argumentos: [[1, 1, 0, 1, 1, 1, 0, 1], 1], espera: 6 },
    { nombre: "Sin cambios", argumentos: [[0, 1, 1, 0], 0], espera: 2 },
    { nombre: "Sobran cambios", argumentos: [[0, 0, 1], 5], espera: 3 },
    { nombre: "Ninguno", argumentos: [[0, 0], 0], espera: 0 },
    { nombre: "Vacía", argumentos: [[], 2], espera: 0 },
  ],
  solucion: `function unosSeguidos(b, k) { let i = 0, c = 0, m = 0; b.forEach((x, j) => { if (!x) c++; while (c > k) if (!b[i++]) c--; m = Math.max(m, j - i + 1); }); return m; }`,
} satisfies Ejercicio;
