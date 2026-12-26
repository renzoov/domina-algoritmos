import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'esquinas', plantilla: 'def esquinas(arboles):\n    # La valla más corta que encierra todos los árboles. Devuelve las esquinas, ordenadas por x y después por y. Los que solo están en medio de un lado no son esquina\n    return None\n' },
    javascript: { funcion: 'esquinas', plantilla: 'function esquinas(arboles) {\n  // La valla más corta que encierra todos los árboles. Devuelve las esquinas, ordenadas por x y después por y. Los que solo están en medio de un lado no son esquina\n  return null;\n}\n' },
    typescript: { funcion: 'esquinas', plantilla: 'function esquinas(arboles: [number, number][]): [number, number][] {\n  // La valla más corta que encierra todos los árboles. Devuelve las esquinas, ordenadas por x y después por y. Los que solo están en medio de un lado no son esquina\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuadrado con centro", argumentos: [[[0, 0], [2, 0], [2, 2], [0, 2], [1, 1]]], espera: [[0, 0], [0, 2], [2, 0], [2, 2]] },
    { nombre: "En medio de un lado", argumentos: [[[0, 0], [2, 0], [4, 0], [2, 3]]], espera: [[0, 0], [2, 3], [4, 0]] },
    { nombre: "Todos en línea", argumentos: [[[1, 1], [2, 2], [5, 5]]], espera: [[1, 1], [5, 5]] },
    { nombre: "Uno solo", argumentos: [[[3, 4]]], espera: [[3, 4]] },
  ],
  solucion: `function esquinas(a) { const o = (p, q) => p[0] - q[0] || p[1] - q[1], ps = a.slice().sort(o); if (ps.length < 3) return ps; const z = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), m = (xs) => { const h = []; for (const p of xs) { while (h.length > 1 && z(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } return h.slice(0, -1); }; return [...m(ps), ...m(ps.slice().reverse())].sort(o); }`,
} satisfies Ejercicio;
