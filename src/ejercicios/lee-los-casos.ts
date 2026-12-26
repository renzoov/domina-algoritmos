import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lee', plantilla: 'def lee(texto):\n    # Primero, cuántos casos. Cada caso: cuántos números, y los números. Devuelve la suma de cada uno.\n    return []\n' },
    javascript: { funcion: 'lee', plantilla: 'function lee(texto) {\n  // Primero, cuántos casos. Cada caso: cuántos números, y los números. Devuelve la suma de cada uno.\n  return [];\n}\n' },
    typescript: { funcion: 'lee', plantilla: 'function lee(texto: string): number[] {\n  // Primero, cuántos casos. Cada caso: cuántos números, y los números. Devuelve la suma de cada uno.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "dos casos", argumentos: ["2\n3\n1 2 3\n2\n10 20\n"], espera: [6,30] },
    { nombre: "saltos y espacios de más", argumentos: ["2\n\n3\n1 2\n3\n2   10  20"], espera: [6,30] },
    { nombre: "un caso vacío", argumentos: ["3\n0\n1\n5\n0\n"], espera: [0,5,0] },
    { nombre: "con negativos", argumentos: ["1\n4\n-1 -2 3 10"], espera: [10] },
  ],
  solucion: `function lee(texto) { const d = texto.trim().split(/\\s+/).map(Number), r = []; let p = 1; for (let c = 0; c < d[0]; c++) { const n = d[p++]; let s = 0; for (let i = 0; i < n; i++) s += d[p++]; r.push(s); } return r; }`,
} satisfies Ejercicio;
