import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'torre', plantilla: 'def torre(cajas):\n    # cajas[i] es [ancho, alto]. Una cabe dentro de otra si es más pequeña en las dos medidas. ¿Cuántas se pueden meter una dentro de otra, como mucho?\n    return 0\n' },
    javascript: { funcion: 'torre', plantilla: 'function torre(cajas) {\n  // cajas[i] es [ancho, alto]. Una cabe dentro de otra si es más pequeña en las dos medidas. ¿Cuántas se pueden meter una dentro de otra, como mucho?\n  return 0;\n}\n' },
    typescript: { funcion: 'torre', plantilla: 'function torre(cajas: number[][]): number {\n  // cajas[i] es [ancho, alto]. Una cabe dentro de otra si es más pequeña en las dos medidas. ¿Cuántas se pueden meter una dentro de otra, como mucho?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[[5, 4], [6, 4], [6, 7], [2, 3]]], espera: 3 },
    { nombre: "Todas iguales", argumentos: [[[1, 1], [1, 1], [1, 1]]], espera: 1 },
    { nombre: "Mismo ancho", argumentos: [[[4, 5], [4, 6], [6, 7], [2, 3], [1, 1]]], espera: 4 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function torre(x) { const s = [...x].sort((a, b) => a[0] - b[0] || b[1] - a[1]), f = []; for (const [, h] of s) { let k = f.findIndex((y) => y >= h); if (k < 0) k = f.length; f[k] = h; } return f.length; }`,
} satisfies Ejercicio;
