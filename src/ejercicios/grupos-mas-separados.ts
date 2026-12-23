import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'separacion', plantilla: 'def separacion(puntos, k):\n    # Puntos sobre una recta. Repártelos en k grupos, lo más separados que puedas. La separación es la distancia entre los dos puntos más cercanos que estén en grupos distintos. ¿Cuánto vale, como mucho?\n    return 0\n' },
    javascript: { funcion: 'separacion', plantilla: 'function separacion(puntos, k) {\n  // Puntos sobre una recta. Repártelos en k grupos, lo más separados que puedas. La separación es la distancia entre los dos puntos más cercanos que estén en grupos distintos. ¿Cuánto vale, como mucho?\n  return 0;\n}\n' },
    typescript: { funcion: 'separacion', plantilla: 'function separacion(puntos: number[], k: number): number {\n  // Puntos sobre una recta. Repártelos en k grupos, lo más separados que puedas. La separación es la distancia entre los dos puntos más cercanos que estén en grupos distintos. ¿Cuánto vale, como mucho?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres grupos claros", argumentos: [[1, 2, 3, 20, 21, 50], 3], espera: 17 },
    { nombre: "Dos grupos", argumentos: [[1, 2, 3, 20, 21, 50], 2], espera: 29 },
    { nombre: "Desordenados", argumentos: [[9, 1, 5, 2], 2], espera: 4 },
    { nombre: "Cada uno el suyo", argumentos: [[1, 4, 9], 3], espera: 3 },
  ],
  solucion: `function separacion(p, k) { const as = []; p.forEach((x, i) => p.forEach((y, q) => { if (i < q) as.push([i, q, Math.abs(x - y)]); })); const j = p.map((_, q) => q), b = (x) => (j[x] === x ? x : (j[x] = b(j[x]))); let g = p.length; for (const [x, y, d] of as.sort((a, c) => a[2] - c[2])) { if (b(x) === b(y)) continue; if (g === k) return d; j[b(x)] = b(y); g--; } return 0; }`,
} satisfies Ejercicio;
