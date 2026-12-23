import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'soluciones', plantilla: 'def soluciones(n):\n    # ¿De cuántas maneras se colocan n reinas en un tablero de n × n sin que se ataquen?\n    return 0\n' },
    javascript: { funcion: 'soluciones', plantilla: 'function soluciones(n) {\n  // ¿De cuántas maneras se colocan n reinas en un tablero de n × n sin que se ataquen?\n  return 0;\n}\n' },
    typescript: { funcion: 'soluciones', plantilla: 'function soluciones(n: number): number {\n  // ¿De cuántas maneras se colocan n reinas en un tablero de n × n sin que se ataquen?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una", argumentos: [1], espera: 1 },
    { nombre: "Tres, imposible", argumentos: [3], espera: 0 },
    { nombre: "Cuatro", argumentos: [4], espera: 2 },
    { nombre: "Seis", argumentos: [6], espera: 4 },
    { nombre: "Ocho", argumentos: [8], espera: 92 },
  ],
  solucion: `function soluciones(n) { const c = []; const va = () => { if (c.length === n) return 1; let t = 0; for (let k = 0; k < n; k++) if (c.every((q, g) => q !== k && Math.abs(q - k) !== c.length - g)) { c.push(k); t += va(); c.pop(); } return t; }; return va(); }`,
} satisfies Ejercicio;
