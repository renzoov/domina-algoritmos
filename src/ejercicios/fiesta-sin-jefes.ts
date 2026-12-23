import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'invitados', plantilla: 'def invitados(jefe, alegria):\n    # jefe[i] es el jefe directo de i, y el de la persona 0 es -1. Nadie va si va su jefe directo. ¿Quiénes forman la fiesta con más alegría? De menor a mayor. Hay una sola respuesta\n    return []\n' },
    javascript: { funcion: 'invitados', plantilla: 'function invitados(jefe, alegria) {\n  // jefe[i] es el jefe directo de i, y el de la persona 0 es -1. Nadie va si va su jefe directo. ¿Quiénes forman la fiesta con más alegría? De menor a mayor. Hay una sola respuesta\n  return [];\n}\n' },
    typescript: { funcion: 'invitados', plantilla: 'function invitados(jefe: number[], alegria: number[]): number[] {\n  // jefe[i] es el jefe directo de i, y el de la persona 0 es -1. Nadie va si va su jefe directo. ¿Quiénes forman la fiesta con más alegría? De menor a mayor. Hay una sola respuesta\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "La de la lección", argumentos: [[-1, 0, 0, 1, 1, 2], [3, 9, 4, 2, 3, 8]], espera: [1, 5] },
    { nombre: "Va la jefa", argumentos: [[-1, 0, 0], [10, 3, 4]], espera: [0] },
    { nombre: "En fila", argumentos: [[-1, 0, 1, 2], [5, 1, 1, 5]], espera: [0, 3] },
    { nombre: "Una persona", argumentos: [[-1], [4]], espera: [0] },
  ],
  solucion: `function invitados(j, a) { const h = j.map(() => []); j.forEach((p, i) => p >= 0 && h[p].push(i)); const c = [], s = []; const va = (i) => { c[i] = a[i]; s[i] = 0; for (const x of h[i]) { va(x); c[i] += s[x]; s[i] += Math.max(c[x], s[x]); } }; va(0); const r = []; const b = (i, p) => { const si = p && c[i] > s[i]; if (si) r.push(i); for (const x of h[i]) b(x, !si); }; b(0, true); return r.sort((x, y) => x - y); }`,
} satisfies Ejercicio;
