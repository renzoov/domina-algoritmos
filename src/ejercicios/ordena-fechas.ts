import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ordena_fechas', plantilla: 'def ordena_fechas(fechas):\n    # Cada fecha es [día, mes, año], con años de 2000 a 2099. Ordénalas de la más antigua a la más nueva sin comparar fechas entre sí\n    return fechas\n' },
    javascript: { funcion: 'ordenaFechas', plantilla: 'function ordenaFechas(fechas) {\n  // Cada fecha es [día, mes, año], con años de 2000 a 2099. Ordénalas de la más antigua a la más nueva sin comparar fechas entre sí\n  return fechas;\n}\n' },
    typescript: { funcion: 'ordenaFechas', plantilla: 'function ordenaFechas(fechas: number[][]): number[][] {\n  // Cada fecha es [día, mes, año], con años de 2000 a 2099. Ordénalas de la más antigua a la más nueva sin comparar fechas entre sí\n  return fechas;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres años", argumentos: [[[5, 3, 2024], [1, 12, 2023], [20, 1, 2025]]], espera: [[1, 12, 2023], [5, 3, 2024], [20, 1, 2025]] },
    { nombre: "Mismo año", argumentos: [[[9, 5, 2024], [30, 4, 2024], [1, 5, 2024]]], espera: [[30, 4, 2024], [1, 5, 2024], [9, 5, 2024]] },
    { nombre: "Mismo día y mes", argumentos: [[[1, 1, 2030], [1, 1, 2002]]], espera: [[1, 1, 2002], [1, 1, 2030]] },
    { nombre: "Repetidas", argumentos: [[[2, 2, 2022], [1, 2, 2022], [2, 2, 2022]]], espera: [[1, 2, 2022], [2, 2, 2022], [2, 2, 2022]] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function ordenaFechas(f) { const p = (l, k, n, r) => { const c = Array.from({ length: n }, () => []); for (const x of l) c[x[k] - r].push(x); return c.flat(); }; return p(p(p(f, 0, 32, 0), 1, 13, 0), 2, 100, 2000); }`,
} satisfies Ejercicio;
