import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor_ganancia', plantilla: 'def mejor_ganancia(precios):\n    # Compra un día y vende otro día posterior.\n    # Devuelve la mayor ganancia posible, o 0 si no hay ninguna\n    return -1\n' },
    javascript: { funcion: 'mejorGanancia', plantilla: 'function mejorGanancia(precios) {\n  // Compra un día y vende otro día posterior.\n  // Devuelve la mayor ganancia posible, o 0 si no hay ninguna\n  return -1;\n}\n' },
    typescript: { funcion: 'mejorGanancia', plantilla: 'function mejorGanancia(precios: number[]): number {\n  // Compra un día y vende otro día posterior.\n  // Devuelve la mayor ganancia posible, o 0 si no hay ninguna\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [[7, 1, 5, 3, 6, 4]], espera: 5 },
    { nombre: 'El más caro va antes del más barato', argumentos: [[9, 2, 4, 1, 2]], espera: 2 },
    { nombre: 'Siempre baja', argumentos: [[7, 6, 4, 3]], espera: 0 },
    { nombre: 'Siempre sube', argumentos: [[1, 2, 3, 8]], espera: 7 },
    { nombre: 'Un solo día', argumentos: [[5]], espera: 0 },
    { nombre: 'Lista vacía', argumentos: [[]], espera: 0 },
  ],
  solucion: 'function mejorGanancia(precios) { let minimo = Infinity, mejor = 0; for (const p of precios) { minimo = Math.min(minimo, p); mejor = Math.max(mejor, p - minimo); } return mejor; }',
} satisfies Ejercicio;
