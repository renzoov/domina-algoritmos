import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'faltan', plantilla: 'def faltan(vecinos):\n    # ¿Cuántas flechas hay que añadir, como mínimo, para poder ir de cualquier nodo a cualquier otro?\n    return 0\n' },
    javascript: { funcion: 'faltan', plantilla: 'function faltan(vecinos) {\n  // ¿Cuántas flechas hay que añadir, como mínimo, para poder ir de cualquier nodo a cualquier otro?\n  return 0;\n}\n' },
    typescript: { funcion: 'faltan', plantilla: 'function faltan(vecinos: number[][]): number {\n  // ¿Cuántas flechas hay que añadir, como mínimo, para poder ir de cualquier nodo a cualquier otro?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una cadena", argumentos: [[[1], [2], []]], espera: 1 },
    { nombre: "Ya se puede", argumentos: [[[1], [2], [0]]], espera: 0 },
    { nombre: "Una estrella", argumentos: [[[1, 2, 3], [], [], []]], espera: 3 },
    { nombre: "Dos sueltos", argumentos: [[[], []]], espera: 2 },
    { nombre: "Con grupos", argumentos: [[[1], [0, 2], [3], [2], [2]]], espera: 2 },
  ],
  solucion: `function faltan(r) { const d = r.map((_, i) => { const s = new Set([i]); for (const a of s) for (const b of r[a]) s.add(b); return s; }), g = r.map((_, i) => r.findIndex((_, j) => d[i].has(j) && d[j].has(i))), t = [...new Set(g)]; if (t.length === 1) return 0; const e = new Set(), s = new Set(); r.forEach((v, a) => v.forEach((b) => { if (g[a] !== g[b]) { s.add(g[a]); e.add(g[b]); } })); return Math.max(t.length - e.size, t.length - s.size); }`,
} satisfies Ejercicio;
