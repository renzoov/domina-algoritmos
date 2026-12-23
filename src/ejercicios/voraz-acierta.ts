import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'acierta', plantilla: 'def acierta(monedas, total):\n    # ¿Da el método voraz el menor número de monedas para ese total? Siempre hay moneda de 1. Las monedas pueden venir desordenadas\n    return False\n' },
    javascript: { funcion: 'acierta', plantilla: 'function acierta(monedas, total) {\n  // ¿Da el método voraz el menor número de monedas para ese total? Siempre hay moneda de 1. Las monedas pueden venir desordenadas\n  return false;\n}\n' },
    typescript: { funcion: 'acierta', plantilla: 'function acierta(monedas: number[], total: number): boolean {\n  // ¿Da el método voraz el menor número de monedas para ese total? Siempre hay moneda de 1. Las monedas pueden venir desordenadas\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Monedas normales", argumentos: [[1, 2, 5, 10, 20, 50], 88], espera: true },
    { nombre: "El caso de la lección", argumentos: [[1, 3, 4], 6], espera: false },
    { nombre: "Las mismas, otro total", argumentos: [[1, 3, 4], 7], espera: true },
    { nombre: "Con 25 y 10", argumentos: [[1, 10, 25], 30], espera: false },
  ],
  solucion: `function acierta(ms, t) { let v = 0, r = t; for (const m of [...ms].sort((a, b) => b - a)) { v += Math.floor(r / m); r %= m; } const d = [0]; for (let i = 1; i <= t; i++) d[i] = 1 + Math.min(...ms.filter((m) => m <= i).map((m) => d[i - m])); return v === d[t]; }`,
} satisfies Ejercicio;
