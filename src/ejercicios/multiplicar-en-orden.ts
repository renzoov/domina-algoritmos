import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuentas', plantilla: 'def cuentas(lados):\n    # La matriz i mide lados[i] × lados[i + 1]. ¿Cuál es el menor número de multiplicaciones para multiplicarlas todas?\n    return -1\n' },
    javascript: { funcion: 'cuentas', plantilla: 'function cuentas(lados) {\n  // La matriz i mide lados[i] × lados[i + 1]. ¿Cuál es el menor número de multiplicaciones para multiplicarlas todas?\n  return -1;\n}\n' },
    typescript: { funcion: 'cuentas', plantilla: 'function cuentas(lados: number[]): number {\n  // La matriz i mide lados[i] × lados[i + 1]. ¿Cuál es el menor número de multiplicaciones para multiplicarlas todas?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Las del dibujo", argumentos: [[10, 20, 5, 30, 6]], espera: 2200 },
    { nombre: "Solo dos", argumentos: [[2, 3, 4]], espera: 24 },
    { nombre: "Una", argumentos: [[7, 9]], espera: 0 },
    { nombre: "Seis", argumentos: [[30, 35, 15, 5, 10, 20, 25]], espera: 15125 },
  ],
  solucion: `function cuentas(p) { const n = p.length - 1, d = Array.from({ length: n }, () => Array(n).fill(0)); for (let g = 1; g < n; g++) for (let i = 0; i + g < n; i++) { d[i][i + g] = Infinity; for (let k = i; k < i + g; k++) d[i][i + g] = Math.min(d[i][i + g], d[i][k] + d[k + 1][i + g] + p[i] * p[k + 1] * p[i + g + 1]); } return d[0][n - 1]; }`,
} satisfies Ejercicio;
