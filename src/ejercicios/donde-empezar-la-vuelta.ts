import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'donde_empezar', plantilla: 'def donde_empezar(gasolina, gasto):\n    # Gasolineras en círculo. En la i cargas gasolina[i], y llegar a la siguiente gasta gasto[i]. Sales con el tanque vacío. ¿Desde cuál se puede dar la vuelta entera? Si hay varias, la primera; si ninguna, -1\n    return -2\n' },
    javascript: { funcion: 'dondeEmpezar', plantilla: 'function dondeEmpezar(gasolina, gasto) {\n  // Gasolineras en círculo. En la i cargas gasolina[i], y llegar a la siguiente gasta gasto[i]. Sales con el tanque vacío. ¿Desde cuál se puede dar la vuelta entera? Si hay varias, la primera; si ninguna, -1\n  return -2;\n}\n' },
    typescript: { funcion: 'dondeEmpezar', plantilla: 'function dondeEmpezar(gasolina: number[], gasto: number[]): number {\n  // Gasolineras en círculo. En la i cargas gasolina[i], y llegar a la siguiente gasta gasto[i]. Sales con el tanque vacío. ¿Desde cuál se puede dar la vuelta entera? Si hay varias, la primera; si ninguna, -1\n  return -2;\n}\n' },
  },
  pruebas: [
    { nombre: "Desde la tercera", argumentos: [[2, 3, 6, 1, 4], [4, 4, 2, 3, 3]], espera: 2 },
    { nombre: "No alcanza", argumentos: [[2, 3, 4], [3, 4, 3]], espera: -1 },
    { nombre: "Justo", argumentos: [[3, 1], [2, 2]], espera: 0 },
    { nombre: "Una sola", argumentos: [[5], [5]], espera: 0 },
    { nombre: "Empieza en la última", argumentos: [[1, 1, 4], [2, 2, 1]], espera: 2 },
  ],
  solucion: `function dondeEmpezar(g, c) { const n = g.length; for (let s = 0; s < n; s++) { let t = 0, i = 0; for (; i < n; i++) { t += g[(s + i) % n] - c[(s + i) % n]; if (t < 0) break; } if (i === n) return s; } return -1; }`,
} satisfies Ejercicio;
