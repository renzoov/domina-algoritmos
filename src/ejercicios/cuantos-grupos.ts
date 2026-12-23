import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'grupos', plantilla: 'def grupos(n, aristas):\n    # Un grafo no dirigido con n nodos. ¿Cuántas componentes conexas tiene?\n    return 0\n' },
    javascript: { funcion: 'grupos', plantilla: 'function grupos(n, aristas) {\n  // Un grafo no dirigido con n nodos. ¿Cuántas componentes conexas tiene?\n  return 0;\n}\n' },
    typescript: { funcion: 'grupos', plantilla: 'function grupos(n: number, aristas: number[][]): number {\n  // Un grafo no dirigido con n nodos. ¿Cuántas componentes conexas tiene?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Nueve nodos", argumentos: [9, [[0, 1], [0, 2], [1, 2], [2, 3], [4, 5], [5, 6]]], espera: 4 },
    { nombre: "Todos unidos", argumentos: [3, [[0, 1], [2, 1]]], espera: 1 },
    { nombre: "Sin aristas", argumentos: [4, []], espera: 4 },
    { nombre: "Vacío", argumentos: [0, []], espera: 0 },
  ],
  solucion: `function grupos(n, as) { const r = Array.from({ length: n }, () => []); for (const [a, b] of as) { r[a].push(b); r[b].push(a); } const v = new Set(); let k = 0; for (let i = 0; i < n; i++) { if (v.has(i)) continue; k++; v.add(i); const p = [i]; while (p.length) for (const y of r[p.pop()]) if (!v.has(y)) { v.add(y); p.push(y); } } return k; }`,
} satisfies Ejercicio;
