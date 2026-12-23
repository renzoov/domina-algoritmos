import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cruces', plantilla: 'def cruces(n, calles):\n    # Calles de doble sentido. ¿Qué cruces, si se cierran, dejan incomunicados a otros que antes sí lo estaban? De menor a mayor\n    return []\n' },
    javascript: { funcion: 'cruces', plantilla: 'function cruces(n, calles) {\n  // Calles de doble sentido. ¿Qué cruces, si se cierran, dejan incomunicados a otros que antes sí lo estaban? De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'cruces', plantilla: 'function cruces(n: number, calles: number[][]): number[] {\n  // Calles de doble sentido. ¿Qué cruces, si se cierran, dejan incomunicados a otros que antes sí lo estaban? De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres críticos", argumentos: [7, [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4], [3, 5], [4, 5], [5, 6]]], espera: [1, 3, 5] },
    { nombre: "Un círculo", argumentos: [4, [[0, 1], [1, 2], [2, 3], [3, 0]]], espera: [] },
    { nombre: "Una estrella", argumentos: [4, [[0, 1], [0, 2], [0, 3]]], espera: [0] },
    { nombre: "El primero no lo es", argumentos: [3, [[0, 1], [1, 2]]], espera: [1] },
  ],
  solucion: `function cruces(n, cs) { const r = Array.from({ length: n }, () => []); for (const [a, b] of cs) { r[a].push(b); r[b].push(a); } let t = 0; const e = Array(n).fill(0), b = Array(n).fill(0), s = new Set(), f = (x, p) => { e[x] = b[x] = ++t; let h = 0; for (const y of r[x]) { if (e[y]) { b[x] = Math.min(b[x], e[y]); continue; } h++; f(y, x); b[x] = Math.min(b[x], b[y]); if (p !== -1 && b[y] >= e[x]) s.add(x); } if (p === -1 && h > 1) s.add(x); }; for (let i = 0; i < n; i++) if (!e[i]) f(i, -1); return [...s].sort((p, q) => p - q); }`,
} satisfies Ejercicio;
