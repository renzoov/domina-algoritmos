import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'por_nota', plantilla: 'def por_nota(nombres, notas):\n    # Devuelve los nombres de mayor a menor nota. En un empate, en orden alfabético\n    return nombres\n' },
    javascript: { funcion: 'porNota', plantilla: 'function porNota(nombres, notas) {\n  // Devuelve los nombres de mayor a menor nota. En un empate, en orden alfabético\n  return nombres;\n}\n' },
    typescript: { funcion: 'porNota', plantilla: 'function porNota(nombres: string[], notas: number[]): string[] {\n  // Devuelve los nombres de mayor a menor nota. En un empate, en orden alfabético\n  return nombres;\n}\n' },
  },
  pruebas: [
    { nombre: "Un empate", argumentos: [["eva", "ana", "luis"], [8, 8, 9]], espera: ["luis", "ana", "eva"] },
    { nombre: "Notas de dos cifras", argumentos: [["ana", "luis"], [9, 10]], espera: ["luis", "ana"] },
    { nombre: "Uno solo", argumentos: [["ana"], [5]], espera: ["ana"] },
    { nombre: "Nadie", argumentos: [[], []], espera: [] },
  ],
  solucion: `function porNota(ns, xs) { return ns.map((n, i) => [n, xs[i]]).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map((x) => x[0]); }`,
} satisfies Ejercicio;
