import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'pagar', plantilla: 'def pagar(monedas, total):\n    # ¿Con qué monedas se paga el total usando las menos posibles? De mayor a menor, y hay una sola respuesta. Si no se puede, una lista vacía\n    return [-1]\n' },
    javascript: { funcion: 'pagar', plantilla: 'function pagar(monedas, total) {\n  // ¿Con qué monedas se paga el total usando las menos posibles? De mayor a menor, y hay una sola respuesta. Si no se puede, una lista vacía\n  return [-1];\n}\n' },
    typescript: { funcion: 'pagar', plantilla: 'function pagar(monedas: number[], total: number): number[] {\n  // ¿Con qué monedas se paga el total usando las menos posibles? De mayor a menor, y hay una sola respuesta. Si no se puede, una lista vacía\n  return [-1];\n}\n' },
  },
  pruebas: [
    { nombre: "Lo voraz falla", argumentos: [[1, 3, 4], 6], espera: [3, 3] },
    { nombre: "Sin las de 5", argumentos: [[1, 10, 25], 30], espera: [10, 10, 10] },
    { nombre: "Imposible", argumentos: [[5, 10], 7], espera: [] },
    { nombre: "Una moneda", argumentos: [[1, 5, 10], 10], espera: [10] },
    { nombre: "Sin moneda de 1", argumentos: [[3, 5], 9], espera: [3, 3, 3] },
  ],
  solucion: `function pagar(ms, t) { const d = [0], u = [0]; for (let i = 1; i <= t; i++) { d[i] = Infinity; for (const m of ms) if (m <= i && d[i - m] + 1 < d[i]) { d[i] = d[i - m] + 1; u[i] = m; } } if (d[t] === Infinity) return []; const r = []; for (let i = t; i > 0; i -= u[i]) r.push(u[i]); return r.sort((a, b) => b - a); }`,
} satisfies Ejercicio;
