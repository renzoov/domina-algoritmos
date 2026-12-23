import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'avisos', plantilla: 'def avisos(vecinos):\n    # Cada persona, cuando recibe una noticia, se la cuenta a las de su lista. ¿A cuántas personas hay que avisar, como mínimo, para que se enteren todas?\n    return 0\n' },
    javascript: { funcion: 'avisos', plantilla: 'function avisos(vecinos) {\n  // Cada persona, cuando recibe una noticia, se la cuenta a las de su lista. ¿A cuántas personas hay que avisar, como mínimo, para que se enteren todas?\n  return 0;\n}\n' },
    typescript: { funcion: 'avisos', plantilla: 'function avisos(vecinos: number[][]): number {\n  // Cada persona, cuando recibe una noticia, se la cuenta a las de su lista. ¿A cuántas personas hay que avisar, como mínimo, para que se enteren todas?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Basta una", argumentos: [[[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]], espera: 1 },
    { nombre: "Dos que nadie avisa", argumentos: [[[2], [2], [3], []]], espera: 2 },
    { nombre: "Dos círculos sueltos", argumentos: [[[1], [0], [3], [2]]], espera: 2 },
    { nombre: "Nadie cuenta nada", argumentos: [[[], [], []]], espera: 3 },
  ],
  solucion: `function avisos(r) { const n = r.length, d = (x) => { const s = new Set([x]); for (const a of s) for (const b of r[a]) s.add(b); return s; }, t = r.map((_, i) => d(i)), v = new Set(); let k = 0; for (let i = 0; i < n; i++) { if (v.has(i)) continue; const g = r.map((_, j) => j).filter((j) => t[i].has(j) && t[j].has(i)); g.forEach((j) => v.add(j)); if (!t.some((s, j) => s.has(i) && !t[i].has(j))) k++; } return k; }`,
} satisfies Ejercicio;
