import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aplana', plantilla: 'def aplana(siguiente, abajo, inicio):\n    # Cada nodo señala al siguiente y, quizá, a otra lista que cuelga debajo. ¿En qué orden se visitan si, antes de seguir, se recorre lo que cuelga? -1 es nadie\n    return None\n' },
    javascript: { funcion: 'aplana', plantilla: 'function aplana(siguiente, abajo, inicio) {\n  // Cada nodo señala al siguiente y, quizá, a otra lista que cuelga debajo. ¿En qué orden se visitan si, antes de seguir, se recorre lo que cuelga? -1 es nadie\n  return null;\n}\n' },
    typescript: { funcion: 'aplana', plantilla: 'function aplana(siguiente: number[], abajo: number[], inicio: number): number[] {\n  // Cada nodo señala al siguiente y, quizá, a otra lista que cuelga debajo. ¿En qué orden se visitan si, antes de seguir, se recorre lo que cuelga? -1 es nadie\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un piso", argumentos: [[1, 2, -1, 4, -1], [-1, 3, -1, -1, -1], 0], espera: [0, 1, 3, 4, 2] },
    { nombre: "Dos pisos", argumentos: [[1, -1, 3, -1, -1], [2, -1, 4, -1, -1], 0], espera: [0, 2, 4, 3, 1] },
    { nombre: "Nada cuelga", argumentos: [[1, 2, -1], [-1, -1, -1], 0], espera: [0, 1, 2] },
    { nombre: "Cuelga del último", argumentos: [[1, -1, -1], [-1, 2, -1], 0], espera: [0, 1, 2] },
    { nombre: "Vacía", argumentos: [[], [], -1], espera: [] },
  ],
  solucion: `function aplana(s, d, a) { const r = [], p = a === -1 ? [] : [a]; while (p.length) { const n = p.pop(); r.push(n); if (s[n] !== -1) p.push(s[n]); if (d[n] !== -1) p.push(d[n]); } return r; }`,
} satisfies Ejercicio;
