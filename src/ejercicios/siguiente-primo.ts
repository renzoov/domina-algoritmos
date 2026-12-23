import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'siguiente', plantilla: 'def siguiente(n):\n    # ¿Cuál es el primer primo mayor que n?\n    return 0\n' },
    javascript: { funcion: 'siguiente', plantilla: 'function siguiente(n) {\n  // ¿Cuál es el primer primo mayor que n?\n  return 0;\n}\n' },
    typescript: { funcion: 'siguiente', plantilla: 'function siguiente(n: number): number {\n  // ¿Cuál es el primer primo mayor que n?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Después de 13", argumentos: [13], espera: 17 },
    { nombre: "Desde cero", argumentos: [0], espera: 2 },
    { nombre: "Después de 90", argumentos: [90], espera: 97 },
    { nombre: "Mil millones", argumentos: [1000000000], espera: 1000000007 },
  ],
  solucion: `function siguiente(n) { const p = (x) => { if (x < 4) return x > 1; if (x % 2 === 0) return false; for (let d = 3; d * d <= x; d += 2) if (x % d === 0) return false; return true; }; do n++; while (!p(n)); return n; }`,
} satisfies Ejercicio;
