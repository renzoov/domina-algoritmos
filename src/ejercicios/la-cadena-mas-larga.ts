import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_larga', plantilla: 'def mas_larga(hasta):\n    # Desde un número: si es par, se divide entre 2; si es impar, se multiplica por 3 y se suma 1. Así hasta llegar a 1. ¿Qué número, de 1 a «hasta», tarda más pasos? Si empatan, el menor\n    return 0\n' },
    javascript: { funcion: 'masLarga', plantilla: 'function masLarga(hasta) {\n  // Desde un número: si es par, se divide entre 2; si es impar, se multiplica por 3 y se suma 1. Así hasta llegar a 1. ¿Qué número, de 1 a «hasta», tarda más pasos? Si empatan, el menor\n  return 0;\n}\n' },
    typescript: { funcion: 'masLarga', plantilla: 'function masLarga(hasta: number): number {\n  // Desde un número: si es par, se divide entre 2; si es impar, se multiplica por 3 y se suma 1. Así hasta llegar a 1. ¿Qué número, de 1 a «hasta», tarda más pasos? Si empatan, el menor\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Hasta 10", argumentos: [10], espera: 9 },
    { nombre: "Hasta 1", argumentos: [1], espera: 1 },
    { nombre: "Hasta 30", argumentos: [30], espera: 27 },
    { nombre: "Hasta cien mil", argumentos: [100000], espera: 77031 },
  ],
  solucion: `function masLarga(h) { const m = new Map([[1, 0]]); const p = (n) => { if (m.has(n)) return m.get(n); const r = 1 + p(n % 2 ? 3 * n + 1 : n / 2); m.set(n, r); return r; }; let b = 1; for (let i = 2; i <= h; i++) if (p(i) > p(b)) b = i; return b; }`,
} satisfies Ejercicio;
