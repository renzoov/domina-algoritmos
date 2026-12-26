import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ganancia_con_k', plantilla: 'def ganancia_con_k(precios, k):\n    # Puedes comprar y vender como mucho k veces, y solo tener una acción a la vez. ¿Cuál es la mayor ganancia?\n    return -1\n' },
    javascript: { funcion: 'gananciaConK', plantilla: 'function gananciaConK(precios, k) {\n  // Puedes comprar y vender como mucho k veces, y solo tener una acción a la vez. ¿Cuál es la mayor ganancia?\n  return -1;\n}\n' },
    typescript: { funcion: 'gananciaConK', plantilla: 'function gananciaConK(precios: number[], k: number): number {\n  // Puedes comprar y vender como mucho k veces, y solo tener una acción a la vez. ¿Cuál es la mayor ganancia?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos ventas", argumentos: [[3, 2, 6, 5, 0, 3], 2], espera: 7 },
    { nombre: "Una sola", argumentos: [[3, 2, 6, 5, 0, 3], 1], espera: 4 },
    { nombre: "Siempre baja", argumentos: [[5, 4, 1], 3], espera: 0 },
    { nombre: "Ninguna venta", argumentos: [[1, 9], 0], espera: 0 },
    { nombre: "k de sobra", argumentos: [[1, 3, 2, 5], 10], espera: 5 },
  ],
  solucion: `function gananciaConK(ps, k) { const t = Array(k + 1).fill(-Infinity), l = Array(k + 1).fill(0); for (const p of ps) for (let i = 1; i <= k; i++) { t[i] = Math.max(t[i], l[i - 1] - p); l[i] = Math.max(l[i], t[i] + p); } return l[k]; }`,
} satisfies Ejercicio;
