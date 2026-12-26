import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'respuestas', plantilla: 'def respuestas(casillas, ordenes):\n    # Un filtro de Bloom con contadores en lugar de bits. Las órdenes traen las posiciones del elemento: ["mete", p] suma 1 en cada una, ["quita", p] resta 1 y ["mira", p] pregunta si puede estar. Responde a cada «mira»\n    return None\n' },
    javascript: { funcion: 'respuestas', plantilla: 'function respuestas(casillas, ordenes) {\n  // Un filtro de Bloom con contadores en lugar de bits. Las órdenes traen las posiciones del elemento: ["mete", p] suma 1 en cada una, ["quita", p] resta 1 y ["mira", p] pregunta si puede estar. Responde a cada «mira»\n  return null;\n}\n' },
    typescript: { funcion: 'respuestas', plantilla: 'function respuestas(casillas: number, ordenes: [string, number[]][]): boolean[] {\n  // Un filtro de Bloom con contadores en lugar de bits. Las órdenes traen las posiciones del elemento: ["mete", p] suma 1 en cada una, ["quita", p] resta 1 y ["mira", p] pregunta si puede estar. Responde a cada «mira»\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Meter y quitar", argumentos: [8, [["mete", [1, 4]], ["mira", [1, 4]], ["quita", [1, 4]], ["mira", [1, 4]]]], espera: [true, false] },
    { nombre: "Comparten casilla", argumentos: [8, [["mete", [1, 4]], ["mete", [4, 6]], ["quita", [1, 4]], ["mira", [4, 6]]]], espera: [true] },
    { nombre: "Falsa alarma", argumentos: [8, [["mete", [1, 4]], ["mete", [2, 6]], ["mira", [1, 6]]]], espera: [true] },
    { nombre: "Seguro que no", argumentos: [4, [["mete", [0, 1]], ["mira", [1, 2]]]], espera: [false] },
  ],
  solucion: `function respuestas(n, os) { const c = Array(n).fill(0), r = []; for (const [o, p] of os) { if (o === 'mira') r.push(p.every((i) => c[i] > 0)); else for (const i of p) c[i] += o === 'mete' ? 1 : -1; } return r; }`,
} satisfies Ejercicio;
