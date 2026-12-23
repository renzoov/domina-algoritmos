import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_rotaciones', plantilla: 'def cuenta_rotaciones(valores):\n    # Inserta los valores, sin repetidos, en un árbol AVL vacío. ¿Cuántas rotaciones hace en total? La de un zigzag cuenta como dos\n    return 0\n' },
    javascript: { funcion: 'cuentaRotaciones', plantilla: 'function cuentaRotaciones(valores) {\n  // Inserta los valores, sin repetidos, en un árbol AVL vacío. ¿Cuántas rotaciones hace en total? La de un zigzag cuenta como dos\n  return 0;\n}\n' },
    typescript: { funcion: 'cuentaRotaciones', plantilla: 'function cuentaRotaciones(valores: number[]): number {\n  // Inserta los valores, sin repetidos, en un árbol AVL vacío. ¿Cuántas rotaciones hace en total? La de un zigzag cuenta como dos\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Del 1 al 7", argumentos: [[1, 2, 3, 4, 5, 6, 7]], espera: 4 },
    { nombre: "Un zigzag", argumentos: [[3, 1, 2]], espera: 2 },
    { nombre: "Bien repartidos", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: 0 },
    { nombre: "De mayor a menor", argumentos: [[5, 4, 3, 2, 1]], espera: 2 },
    { nombre: "Mezclados", argumentos: [[10, 20, 15, 5, 7]], espera: 4 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function cuentaRotaciones(xs) { let c = 0; const h = (n) => n ? n.h : -1, m = (n) => { n.h = 1 + Math.max(h(n.i), h(n.d)); return n; }; const rd = (n) => { c++; const s = n.i; n.i = s.d; s.d = m(n); return m(s); }, ri = (n) => { c++; const s = n.d; n.d = s.i; s.i = m(n); return m(s); }; const ins = (n, x) => { if (!n) return { x, i: null, d: null, h: 0 }; if (x < n.x) n.i = ins(n.i, x); else n.d = ins(n.d, x); m(n); const r = h(n.i) - h(n.d); if (r > 1) { if (h(n.i.i) < h(n.i.d)) n.i = ri(n.i); return rd(n); } if (r < -1) { if (h(n.d.d) < h(n.d.i)) n.d = rd(n.d); return ri(n); } return n; }; let t = null; for (const x of xs) t = ins(t, x); return c; }`,
} satisfies Ejercicio;
