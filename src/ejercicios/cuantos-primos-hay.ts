import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos', plantilla: 'def cuantos(desde, hasta):\n    # ¿Cuántos primos hay de desde a hasta, los dos incluidos?\n    return -1\n' },
    javascript: { funcion: 'cuantos', plantilla: 'function cuantos(desde, hasta) {\n  // ¿Cuántos primos hay de desde a hasta, los dos incluidos?\n  return -1;\n}\n' },
    typescript: { funcion: 'cuantos', plantilla: 'function cuantos(desde: number, hasta: number): number {\n  // ¿Cuántos primos hay de desde a hasta, los dos incluidos?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Hasta 50", argumentos: [1, 50], espera: 15 },
    { nombre: "Un tramo", argumentos: [10, 20], espera: 4 },
    { nombre: "Tramo sin primos", argumentos: [24, 28], espera: 0 },
    { nombre: "Hasta un millón", argumentos: [0, 1000000], espera: 78498 },
  ],
  solucion: `function cuantos(a, b) { const t = new Uint8Array(b + 1); let c = 0; for (let p = 2; p <= b; p++) { if (t[p]) continue; if (p >= a) c++; for (let m = p * p; m <= b; m += p) t[m] = 1; } return c; }`,
} satisfies Ejercicio;
