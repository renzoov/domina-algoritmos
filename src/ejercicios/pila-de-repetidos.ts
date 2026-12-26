import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'salen', plantilla: 'def salen(operaciones):\n    # Un número positivo entra en la pila. Un 0 saca el que más veces está dentro; si empatan, el que entró más tarde. ¿Qué va saliendo? Nunca se saca de una pila vacía\n    return None\n' },
    javascript: { funcion: 'salen', plantilla: 'function salen(operaciones) {\n  // Un número positivo entra en la pila. Un 0 saca el que más veces está dentro; si empatan, el que entró más tarde. ¿Qué va saliendo? Nunca se saca de una pila vacía\n  return null;\n}\n' },
    typescript: { funcion: 'salen', plantilla: 'function salen(operaciones: number[]): number[] {\n  // Un número positivo entra en la pila. Un 0 saca el que más veces está dentro; si empatan, el que entró más tarde. ¿Qué va saliendo? Nunca se saca de una pila vacía\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Varios", argumentos: [[5, 7, 5, 7, 4, 5, 0, 0, 0, 0]], espera: [5, 7, 5, 4] },
    { nombre: "Todos distintos", argumentos: [[1, 2, 3, 0, 0]], espera: [3, 2] },
    { nombre: "Entran y salen", argumentos: [[2, 2, 9, 0, 9, 0, 0]], espera: [2, 9, 9] },
    { nombre: "Ninguno sale", argumentos: [[8, 8]], espera: [] },
  ],
  solucion: `function salen(os) { const v = {}, g = [], s = []; for (const x of os) { if (x) { v[x] = (v[x] || 0) + 1; (g[v[x]] = g[v[x]] || []).push(x); } else { while (!g[g.length - 1] || !g[g.length - 1].length) g.pop(); const y = g[g.length - 1].pop(); v[y]--; s.push(y); } } return s; }`,
} satisfies Ejercicio;
