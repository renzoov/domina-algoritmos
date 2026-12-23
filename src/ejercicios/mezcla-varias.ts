import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mezcla_varias', plantilla: 'def mezcla_varias(listas):\n    # Todas las listas están en orden. Júntalas en una sola, también en orden, sin usar el ordenamiento de tu lenguaje\n    return []\n' },
    javascript: { funcion: 'mezclaVarias', plantilla: 'function mezclaVarias(listas) {\n  // Todas las listas están en orden. Júntalas en una sola, también en orden, sin usar el ordenamiento de tu lenguaje\n  return [];\n}\n' },
    typescript: { funcion: 'mezclaVarias', plantilla: 'function mezclaVarias(listas: number[][]): number[] {\n  // Todas las listas están en orden. Júntalas en una sola, también en orden, sin usar el ordenamiento de tu lenguaje\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres listas", argumentos: [[[1, 4, 7], [2, 5], [3, 6, 8, 9]]], espera: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { nombre: "Una vacía", argumentos: [[[2, 3], [], [1]]], espera: [1, 2, 3] },
    { nombre: "Una sola", argumentos: [[[4, 5]]], espera: [4, 5] },
    { nombre: "Repetidos", argumentos: [[[1, 1], [1], [1, 2]]], espera: [1, 1, 1, 1, 2] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function mezclaVarias(ls) { if (!ls.length) return []; const M = (a, b) => { const r = []; let i = 0, j = 0; while (i < a.length || j < b.length) r.push(j === b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++]); return r; }; while (ls.length > 1) { const q = []; for (let i = 0; i < ls.length; i += 2) q.push(i + 1 < ls.length ? M(ls[i], ls[i + 1]) : ls[i]); ls = q; } return ls[0]; }`,
} satisfies Ejercicio;
