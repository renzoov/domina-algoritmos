import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'colisiones', plantilla: 'def colisiones(llaves, casillas):\n    # La casilla es llave mod casillas. Cuenta las llaves que llegan a una casilla ya usada. No hay llaves repetidas\n    return 0\n' },
    javascript: { funcion: 'colisiones', plantilla: 'function colisiones(llaves, casillas) {\n  // La casilla es llave mod casillas. Cuenta las llaves que llegan a una casilla ya usada. No hay llaves repetidas\n  return 0;\n}\n' },
    typescript: { funcion: 'colisiones', plantilla: 'function colisiones(llaves: number[], casillas: number): number {\n  // La casilla es llave mod casillas. Cuenta las llaves que llegan a una casilla ya usada. No hay llaves repetidas\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una colisión", argumentos: [[23, 47, 12, 58, 87], 10], espera: 1 },
    { nombre: "Todas a la misma", argumentos: [[8, 16, 24, 32], 8], espera: 3 },
    { nombre: "Ninguna", argumentos: [[1, 2, 3], 5], espera: 0 },
    { nombre: "Más llaves que casillas", argumentos: [[1, 2, 3, 4, 5], 2], espera: 3 },
    { nombre: "Sin llaves", argumentos: [[], 4], espera: 0 },
  ],
  solucion: `function colisiones(ls, m) { const u = Array(m).fill(false); let n = 0; for (const x of ls) { if (u[x % m]) n++; u[x % m] = true; } return n; }`,
} satisfies Ejercicio;
