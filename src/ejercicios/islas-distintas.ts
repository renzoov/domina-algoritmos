import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'islas_distintas', plantilla: 'def islas_distintas(mapa):\n    # ¿Cuántas formas de isla distintas hay? Dos islas son iguales si una se puede mover, sin girarla, hasta quedar encima de la otra\n    return -1\n' },
    javascript: { funcion: 'islasDistintas', plantilla: 'function islasDistintas(mapa) {\n  // ¿Cuántas formas de isla distintas hay? Dos islas son iguales si una se puede mover, sin girarla, hasta quedar encima de la otra\n  return -1;\n}\n' },
    typescript: { funcion: 'islasDistintas', plantilla: 'function islasDistintas(mapa: string[]): number {\n  // ¿Cuántas formas de isla distintas hay? Dos islas son iguales si una se puede mover, sin girarla, hasta quedar encima de la otra\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos iguales", argumentos: [["11000", "11000", "00011", "00011"]], espera: 1 },
    { nombre: "Girada no es igual", argumentos: [["11010", "00010", "00000"]], espera: 2 },
    { nombre: "Ninguna", argumentos: [["000"]], espera: 0 },
    { nombre: "Cuatro formas", argumentos: [["1011", "0000", "1101", "0101"]], espera: 4 },
  ],
  solucion: `function islasDistintas(m) { const v = m.map((f) => [...f]), s = new Set(); for (let i = 0; i < v.length; i++) for (let j = 0; j < v[0].length; j++) if (v[i][j] === '1') { const c = []; const h = (f, k) => { if (!v[f] || v[f][k] !== '1') return; v[f][k] = '0'; c.push((f - i) + ',' + (k - j)); h(f + 1, k); h(f - 1, k); h(f, k + 1); h(f, k - 1); }; h(i, j); s.add(c.sort().join(';')); } return s.size; }`,
} satisfies Ejercicio;
