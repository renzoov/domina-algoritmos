import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tapa_el_hueco', plantilla: 'def tapa_el_hueco(ordenes):\n    # Cada orden es ["mete", x] o ["saca", x]. Los repetidos no entran. Al sacar, el último de la lista pasa a ocupar el hueco. ¿Cómo queda la lista?\n    return None\n' },
    javascript: { funcion: 'tapaElHueco', plantilla: 'function tapaElHueco(ordenes) {\n  // Cada orden es ["mete", x] o ["saca", x]. Los repetidos no entran. Al sacar, el último de la lista pasa a ocupar el hueco. ¿Cómo queda la lista?\n  return null;\n}\n' },
    typescript: { funcion: 'tapaElHueco', plantilla: 'function tapaElHueco(ordenes: [string, number][]): number[] {\n  // Cada orden es ["mete", x] o ["saca", x]. Los repetidos no entran. Al sacar, el último de la lista pasa a ocupar el hueco. ¿Cómo queda la lista?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tapa el primero", argumentos: [[["mete", 5], ["mete", 7], ["mete", 9], ["saca", 5]]], espera: [9, 7] },
    { nombre: "Saca el último", argumentos: [[["mete", 5], ["mete", 7], ["saca", 7]]], espera: [5] },
    { nombre: "Dos seguidas", argumentos: [[["mete", 1], ["mete", 2], ["mete", 3], ["mete", 4], ["saca", 1], ["saca", 4]]], espera: [3, 2] },
    { nombre: "No está", argumentos: [[["mete", 1], ["mete", 1], ["saca", 8]]], espera: [1] },
    { nombre: "Nada", argumentos: [[]], espera: [] },
  ],
  solucion: `function tapaElHueco(os) { const xs = []; for (const [o, x] of os) { const i = xs.indexOf(x); if (o === 'mete') { if (i < 0) xs.push(x); } else if (i >= 0) { const u = xs.pop(); if (i < xs.length) xs[i] = u; } } return xs; }`,
} satisfies Ejercicio;
