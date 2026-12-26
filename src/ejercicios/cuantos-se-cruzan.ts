import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos_cruces', plantilla: 'def cuantos_cruces(segmentos):\n    # Cada segmento es [x1, y1, x2, y2]. ¿Cuántas parejas se tocan o se cruzan? Tocarse en una punta cuenta\n    return -1\n' },
    javascript: { funcion: 'cuantosCruces', plantilla: 'function cuantosCruces(segmentos) {\n  // Cada segmento es [x1, y1, x2, y2]. ¿Cuántas parejas se tocan o se cruzan? Tocarse en una punta cuenta\n  return -1;\n}\n' },
    typescript: { funcion: 'cuantosCruces', plantilla: 'function cuantosCruces(segmentos: [number, number, number, number][]): number {\n  // Cada segmento es [x1, y1, x2, y2]. ¿Cuántas parejas se tocan o se cruzan? Tocarse en una punta cuenta\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Una equis", argumentos: [[[0, 0, 4, 4], [0, 4, 4, 0]]], espera: 1 },
    { nombre: "En la misma recta", argumentos: [[[0, 0, 4, 0], [2, 0, 6, 0], [7, 0, 9, 0]]], espera: 1 },
    { nombre: "En una punta", argumentos: [[[0, 0, 2, 2], [2, 2, 5, 0], [2, 2, 2, 9]]], espera: 3 },
    { nombre: "Paralelos", argumentos: [[[0, 0, 4, 1], [0, 1, 4, 2]]], espera: 0 },
    { nombre: "Una te", argumentos: [[[0, 0, 6, 0], [3, 0, 3, 5]]], espera: 1 },
  ],
  solucion: `function cuantosCruces(ss) { const l = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), e = (a, b, p) => Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]); let n = 0; for (let i = 0; i < ss.length; i++) for (let j = 0; j < i; j++) { const [x, y, z, w] = ss[i], a = [x, y], b = [z, w], c = ss[j].slice(0, 2), d = ss[j].slice(2), p = l(a, b, c), q = l(a, b, d), r = l(c, d, a), s = l(c, d, b); if ((p !== q && r !== s) || (!p && e(a, b, c)) || (!q && e(a, b, d)) || (!r && e(c, d, a)) || (!s && e(c, d, b))) n++; } return n; }`,
} satisfies Ejercicio;
