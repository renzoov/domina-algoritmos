import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'parentesis', plantilla: 'def parentesis(n):\n    # Todas las maneras de escribir n parejas de paréntesis bien cerradas. En cada sitio, prueba primero "(" y después ")"\n    return []\n' },
    javascript: { funcion: 'parentesis', plantilla: 'function parentesis(n) {\n  // Todas las maneras de escribir n parejas de paréntesis bien cerradas. En cada sitio, prueba primero "(" y después ")"\n  return [];\n}\n' },
    typescript: { funcion: 'parentesis', plantilla: 'function parentesis(n: number): string[] {\n  // Todas las maneras de escribir n parejas de paréntesis bien cerradas. En cada sitio, prueba primero "(" y después ")"\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una pareja", argumentos: [1], espera: ["()"] },
    { nombre: "Dos", argumentos: [2], espera: ["(())", "()()"] },
    { nombre: "Tres", argumentos: [3], espera: ["((()))", "(()())", "(())()", "()(())", "()()()"] },
  ],
  solucion: `function parentesis(n) { const r = []; const va = (t, a, c) => { if (t.length === 2 * n) { r.push(t); return; } if (a < n) va(t + '(', a + 1, c); if (c < a) va(t + ')', a, c + 1); }; va('', 0, 0); return r; }`,
} satisfies Ejercicio;
