import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'invierte_tramo', plantilla: 'def invierte_tramo(siguiente, inicio, desde, hasta):\n    # Invierte solo los nodos que van del número desde al número hasta, contando desde 1. Devuelve [nuevo inicio, siguiente]\n    return None\n' },
    javascript: { funcion: 'invierteTramo', plantilla: 'function invierteTramo(siguiente, inicio, desde, hasta) {\n  // Invierte solo los nodos que van del número desde al número hasta, contando desde 1. Devuelve [nuevo inicio, siguiente]\n  return null;\n}\n' },
    typescript: { funcion: 'invierteTramo', plantilla: 'function invierteTramo(siguiente: number[], inicio: number, desde: number, hasta: number): [number, number[]] {\n  // Invierte solo los nodos que van del número desde al número hasta, contando desde 1. Devuelve [nuevo inicio, siguiente]\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[1, 2, 3, 4, -1], 0, 2, 4], espera: [0, [3, 4, 1, 2, -1]] },
    { nombre: "Desde el primero", argumentos: [[1, 2, -1], 0, 1, 2], espera: [1, [2, 0, -1]] },
    { nombre: "Toda", argumentos: [[1, 2, -1], 0, 1, 3], espera: [2, [-1, 0, 1]] },
    { nombre: "Un solo nodo", argumentos: [[1, 2, -1], 0, 2, 2], espera: [0, [1, 2, -1]] },
  ],
  solucion: `function invierteTramo(s, a, d, h) { const r = s.slice(), o = []; for (let n = a; n !== -1; n = s[n]) o.push(n); const x = [...o.slice(0, d - 1), ...o.slice(d - 1, h).reverse(), ...o.slice(h)]; x.forEach((n, i) => { r[n] = i + 1 < x.length ? x[i + 1] : -1; }); return [x[0], r]; }`,
} satisfies Ejercicio;
