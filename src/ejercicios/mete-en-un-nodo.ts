import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mete', plantilla: 'def mete(valores, x):\n    # Una hoja de un árbol 2-3, en orden, con 1 o 2 valores. Mete x. Si cabe, devuelve [hoja]. Si no, divídela: [[menor], [el que sube], [mayor]]\n    return []\n' },
    javascript: { funcion: 'mete', plantilla: 'function mete(valores, x) {\n  // Una hoja de un árbol 2-3, en orden, con 1 o 2 valores. Mete x. Si cabe, devuelve [hoja]. Si no, divídela: [[menor], [el que sube], [mayor]]\n  return [];\n}\n' },
    typescript: { funcion: 'mete', plantilla: 'function mete(valores: number[], x: number): number[][] {\n  // Una hoja de un árbol 2-3, en orden, con 1 o 2 valores. Mete x. Si cabe, devuelve [hoja]. Si no, divídela: [[menor], [el que sube], [mayor]]\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cabe al final", argumentos: [[4], 7], espera: [[4, 7]] },
    { nombre: "Cabe delante", argumentos: [[4], 2], espera: [[2, 4]] },
    { nombre: "Sube el nuevo", argumentos: [[3, 9], 5], espera: [[3], [5], [9]] },
    { nombre: "Sube uno que ya estaba", argumentos: [[3, 9], 12], espera: [[3], [9], [12]] },
    { nombre: "Entra delante", argumentos: [[3, 9], 1], espera: [[1], [3], [9]] },
  ],
  solucion: `function mete(v, x) { const r = [...v, x].sort((a, b) => a - b); return r.length < 3 ? [r] : r.map((y) => [y]); }`,
} satisfies Ejercicio;
