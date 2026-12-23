import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ciudad', plantilla: 'def ciudad(n, aristas, limite):\n    # Carreteras de doble sentido [a, b, km]. ¿Qué ciudad tiene menos ciudades a una distancia de «limite» o menos? Si empatan, la de número mayor\n    return 0\n' },
    javascript: { funcion: 'ciudad', plantilla: 'function ciudad(n, aristas, limite) {\n  // Carreteras de doble sentido [a, b, km]. ¿Qué ciudad tiene menos ciudades a una distancia de «limite» o menos? Si empatan, la de número mayor\n  return 0;\n}\n' },
    typescript: { funcion: 'ciudad', plantilla: 'function ciudad(n: number, aristas: number[][], limite: number): number {\n  // Carreteras de doble sentido [a, b, km]. ¿Qué ciudad tiene menos ciudades a una distancia de «limite» o menos? Si empatan, la de número mayor\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro ciudades", argumentos: [4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4], espera: 3 },
    { nombre: "Una aislada", argumentos: [3, [[0, 1, 1]], 5], espera: 2 },
    { nombre: "Límite pequeño", argumentos: [5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2], espera: 0 },
  ],
  solucion: `function ciudad(n, as, L) { const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))); for (const [a, b, p] of as) d[a][b] = d[b][a] = Math.min(p, d[a][b]); for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]); let r = 0, m = Infinity; d.forEach((f, i) => { const c = f.filter((x) => x <= L).length; if (c <= m) { m = c; r = i; } }); return r; }`,
} satisfies Ejercicio;
