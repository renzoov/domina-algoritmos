import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'unos', plantilla: 'def unos(n):\n    # ¿Cuántos unos tiene en binario cada número de 0 a n? Intenta no contar ninguno desde cero\n    return []\n' },
    javascript: { funcion: 'unos', plantilla: 'function unos(n) {\n  // ¿Cuántos unos tiene en binario cada número de 0 a n? Intenta no contar ninguno desde cero\n  return [];\n}\n' },
    typescript: { funcion: 'unos', plantilla: 'function unos(n: number): number[] {\n  // ¿Cuántos unos tiene en binario cada número de 0 a n? Intenta no contar ninguno desde cero\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Hasta 5", argumentos: [5], espera: [0, 1, 1, 2, 1, 2] },
    { nombre: "Solo el cero", argumentos: [0], espera: [0] },
    { nombre: "Hasta 8", argumentos: [8], espera: [0, 1, 1, 2, 1, 2, 2, 3, 1] },
  ],
  solucion: `function unos(n) { const d = [0]; for (let i = 1; i <= n; i++) d[i] = d[i >> 1] + (i & 1); return d; }`,
} satisfies Ejercicio;
