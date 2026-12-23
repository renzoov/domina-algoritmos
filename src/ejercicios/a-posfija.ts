import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'a_posfija', plantilla: 'def a_posfija(piezas):\n    # Recibe números, + - * / y paréntesis en el orden normal y devuelve la forma posfija\n    return piezas\n' },
    javascript: { funcion: 'aPosfija', plantilla: 'function aPosfija(piezas) {\n  // Recibe números, + - * / y paréntesis en el orden normal y devuelve la forma posfija\n  return piezas;\n}\n' },
    typescript: { funcion: 'aPosfija', plantilla: 'function aPosfija(piezas: string[]): string[] {\n  // Recibe números, + - * / y paréntesis en el orden normal y devuelve la forma posfija\n  return piezas;\n}\n' },
  },
  pruebas: [
    { nombre: "La multiplicación espera menos", argumentos: [["3", "+", "4", "*", "2"]], espera: ["3", "4", "2", "*", "+"] },
    { nombre: "De izquierda a derecha", argumentos: [["8", "-", "2", "-", "1"]], espera: ["8", "2", "-", "1", "-"] },
    { nombre: "Con paréntesis", argumentos: [["(", "3", "+", "4", ")", "*", "2"]], espera: ["3", "4", "+", "2", "*"] },
    { nombre: "Paréntesis dentro de otros", argumentos: [["2", "*", "(", "(", "1", "+", "3", ")", "/", "2", ")"]], espera: ["2", "1", "3", "+", "2", "/", "*"] },
    { nombre: "Un número", argumentos: [["7"]], espera: ["7"] },
  ],
  solucion: `function aPosfija(xs) { const n = { '+': 1, '-': 1, '*': 2, '/': 2 }, r = [], p = []; for (const x of xs) { if (x === '(') p.push(x); else if (x === ')') { while (p.at(-1) !== '(') r.push(p.pop()); p.pop(); } else if (n[x]) { while (p.length && p.at(-1) !== '(' && n[p.at(-1)] >= n[x]) r.push(p.pop()); p.push(x); } else r.push(x); } while (p.length) r.push(p.pop()); return r; }`,
} satisfies Ejercicio;
