import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'nodos_por_nivel', plantilla: 'def nodos_por_nivel(valores, maximo):\n    # Inserta los valores, sin repetidos, en un árbol B con «maximo» claves por nodo. Al dividir sube la de la posición largo ÷ 2. ¿Cuántos nodos hay en cada nivel, desde la raíz?\n    return []\n' },
    javascript: { funcion: 'nodosPorNivel', plantilla: 'function nodosPorNivel(valores, maximo) {\n  // Inserta los valores, sin repetidos, en un árbol B con «maximo» claves por nodo. Al dividir sube la de la posición largo ÷ 2. ¿Cuántos nodos hay en cada nivel, desde la raíz?\n  return [];\n}\n' },
    typescript: { funcion: 'nodosPorNivel', plantilla: 'function nodosPorNivel(valores: number[], maximo: number): number[] {\n  // Inserta los valores, sin repetidos, en un árbol B con «maximo» claves por nodo. Al dividir sube la de la posición largo ÷ 2. ¿Cuántos nodos hay en cada nivel, desde la raíz?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una división", argumentos: [[10, 20, 30, 40], 3], espera: [1, 2] },
    { nombre: "Del 1 al 10", argumentos: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3], espera: [1, 4] },
    { nombre: "Tres niveles", argumentos: [[1, 2, 3, 4, 5, 6, 7], 2], espera: [1, 2, 4] },
    { nombre: "Caben en uno", argumentos: [[5, 1, 3], 3], espera: [1] },
    { nombre: "Mezclados", argumentos: [[50, 20, 80, 10, 30, 60, 90, 40, 25], 3], espera: [1, 3] },
  ],
  solucion: `function nodosPorNivel(xs, k) { let r = { c: [], h: [] }; const mete = (n, x) => { let i = 0; while (i < n.c.length && n.c[i] < x) i++; if (!n.h.length) n.c.splice(i, 0, x); else { const s = mete(n.h[i], x); if (s) { n.c.splice(i, 0, s[0]); n.h.splice(i + 1, 0, s[1]); } } if (n.c.length <= k) return null; const m = n.c.length >> 1, u = n.c[m], d = { c: n.c.slice(m + 1), h: n.h.slice(m + 1) }; n.c = n.c.slice(0, m); n.h = n.h.slice(0, m + 1); return [u, d]; }; for (const x of xs) { const s = mete(r, x); if (s) r = { c: [s[0]], h: [r, s[1]] }; } const o = []; let q = [r]; while (q.length) { o.push(q.length); q = q.flatMap((n) => n.h); } return o; }`,
} satisfies Ejercicio;
